import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ALL_TOPICS,
  buildQuizQuestions,
  findQuestionById,
  getRecommendedDurationSeconds,
  getTopicById,
} from './data/topics';
import type {
  ActiveQuizConfig,
  DifficultyLevel,
  DifficultySelection,
  EvaluatedBadge,
  MistakePracticeMode,
  MistakePracticeOutcome,
  Question,
  TestAttemptRecord,
  Topic,
  UserProfile,
  WrongQuestionRecord,
} from './types/quiz';
import type {
  LiveRoomCredentials,
  LiveRoomPublicState,
} from './types/liveQuiz';
import {
  applyMistakePracticeResults,
  clearAllProgress,
  loadAttempts,
  loadMasteredWrongCount,
  loadUserProfile,
  loadWrongQuestions,
  removeWrongQuestion,
  saveAttempt,
  saveUserProfile,
  sortWrongQuestionsByPriority,
  updateWrongQuestions,
} from './utils/storage';
import { getNewlyUnlockedBadges } from './utils/badges';
import {
  finishLiveRoom,
  reportLiveProgress,
  startLiveRoom,
  submitLiveAnswers,
  subscribeToLiveRoom,
} from './utils/liveQuizApi';
import { Header, type ActiveView, type CatalogFilter } from './components/Header';
import { HomeView } from './components/HomeView';
import { TopicCatalog } from './components/TopicCatalog';
import { MistakesView } from './components/MistakesView';
import { TestSetupModal } from './components/TestSetupModal';
import { QuizRunner } from './components/QuizRunner';
import { QuizResults } from './components/QuizResults';
import { UserProfileView } from './components/UserProfileView';
import { LiveClassroomEntryView } from './components/LiveClassroomEntryView';
import { LiveRoomWorkspace } from './components/LiveRoomWorkspace';
import {
  OfflineIndicator,
  PWAInstallButton,
} from './components/PWAInstallControls';
import { InstallLandingView } from './components/InstallLandingView';

interface ActiveSession {
  topic: Topic;
  config: ActiveQuizConfig;
  questions: Question[];
  mistakeContext?: {
    mode: MistakePracticeMode;
    recordsByQuestionId: Record<string, WrongQuestionRecord>;
  };
  result?: {
    answers: Record<string, number>;
    record: TestAttemptRecord;
    newlyUnlockedBadges: EvaluatedBadge[];
    mistakeOutcome?: MistakePracticeOutcome;
  };
}

function isInstallRouteRequested(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return (
    params.get('yukle') === '1' ||
    params.get('install') === '1' ||
    window.location.hash === '#yukle'
  );
}

function getRequestedLiveRoomCode(): string {
  if (typeof window === 'undefined') return '';
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('oda') || '';
  return raw.trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
}

export default function App() {
  const [initialLiveCode] = useState<string>(() => getRequestedLiveRoomCode());
  const [activeView, setActiveView] = useState<ActiveView>(() => {
    if (isInstallRouteRequested()) return 'install';
    if (getRequestedLiveRoomCode()) return 'live-entry';
    return 'home';
  });
  const [catalogFilter, setCatalogFilter] = useState<CatalogFilter>('TYT');
  const [profile, setProfile] = useState<UserProfile>(() => loadUserProfile());
  const [attempts, setAttempts] = useState<TestAttemptRecord[]>(() =>
    loadAttempts()
  );
  const [wrongQuestions, setWrongQuestions] = useState<WrongQuestionRecord[]>(() =>
    loadWrongQuestions()
  );
  const [masteredWrongCount, setMasteredWrongCount] = useState<number>(() =>
    loadMasteredWrongCount()
  );

  const [catalogResetSignal, setCatalogResetSignal] = useState<number>(0);

  const [setupTarget, setSetupTarget] = useState<{
    topic: Topic;
    subTopicId?: string;
    difficulty: DifficultySelection;
  } | null>(null);

  const [session, setSession] = useState<ActiveSession | null>(null);

  // Live Multi-User Classroom State (tokens kept strictly in memory)
  const [liveRoom, setLiveRoom] = useState<LiveRoomPublicState | null>(null);
  const [liveCredentials, setLiveCredentials] =
    useState<LiveRoomCredentials | null>(null);
  const [liveMyAnswers, setLiveMyAnswers] = useState<Record<string, number>>({});
  const [liveQuizOpen, setLiveQuizOpen] = useState<boolean>(false);
  const prevLiveStatusRef = useRef<string | null>(null);
  const lastProgressSentRef = useRef<number>(0);

  const activeLiveCode = liveRoom?.code ?? null;

  useEffect(() => {
    if (!activeLiveCode) return;
    const unsubscribe = subscribeToLiveRoom(activeLiveCode, (updatedRoom) => {
      setLiveRoom(updatedRoom);
    });
    return unsubscribe;
  }, [activeLiveCode]);

  const myLiveParticipant = useMemo(() => {
    if (!liveRoom || !liveCredentials?.participantId) return null;
    return (
      liveRoom.participants.find((p) => p.id === liveCredentials.participantId) ??
      null
    );
  }, [liveRoom, liveCredentials?.participantId]);

  // Automatically open or close synchronized quiz when room transitions
  useEffect(() => {
    if (!liveRoom) {
      prevLiveStatusRef.current = null;
      return;
    }
    const prevStatus = prevLiveStatusRef.current;
    prevLiveStatusRef.current = liveRoom.status;

    if (
      liveRoom.status === 'active' &&
      prevStatus !== 'active' &&
      myLiveParticipant &&
      !myLiveParticipant.finished
    ) {
      setLiveQuizOpen(true);
      setActiveView('live-room');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (liveRoom.status === 'finished') {
      setLiveQuizOpen(false);
    }
  }, [liveRoom, myLiveParticipant]);

  const liveQuizPayload = useMemo(() => {
    if (!liveRoom) return null;
    const baseTopic = getTopicById(liveRoom.topicId);
    const questions = liveRoom.questionIds
      .map((id) => findQuestionById(id)?.question)
      .filter((q): q is Question => Boolean(q));
    if (questions.length === 0) return null;

    const topic: Topic = baseTopic ?? {
      id: liveRoom.topicId,
      exam: liveRoom.exam,
      order: 0,
      title: liveRoom.topicTitle,
      description: 'Canlı sınıf testi',
      questions,
    };

    const config: ActiveQuizConfig = {
      topicId: topic.id,
      difficulty: liveRoom.difficulty,
      questionCount: questions.length,
      timerEnabled: true,
      totalDurationSeconds: liveRoom.totalDurationSeconds,
      instantFeedback: false,
    };

    const remainingSeconds = liveRoom.endsAt
      ? Math.max(
          1,
          Math.floor(
            (new Date(liveRoom.endsAt).getTime() - Date.now()) / 1000
          )
        )
      : liveRoom.totalDurationSeconds;

    return { topic, questions, config, remainingSeconds };
  }, [liveRoom]);

  const startQuizWithConfig = (config: ActiveQuizConfig) => {
    const baseTopic = getTopicById(config.topicId);
    if (!baseTopic) return;
    const subTopic = config.subTopicId
      ? baseTopic.subTopics?.find((s) => s.id === config.subTopicId)
      : undefined;
    const sessionTopic: Topic = subTopic
      ? { ...baseTopic, title: `${baseTopic.title} · ${subTopic.title}` }
      : baseTopic;
    const questions = buildQuizQuestions(
      baseTopic,
      config.difficulty,
      config.questionCount,
      config.subTopicId
    );
    setSession({
      topic: sessionTopic,
      config,
      questions,
    });
    setSetupTarget(null);
    setActiveView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startMistakeSession = (
    questions: Question[],
    mode: MistakePracticeMode,
    recordsByQuestionId: Record<string, WrongQuestionRecord>,
    sessionTitle: string
  ) => {
    if (questions.length === 0) return;

    const syntheticTopic: Topic = {
      id: 'hatalarim-tekrar',
      exam: 'TYT',
      order: 0,
      title: sessionTitle,
      description: 'Hatalarım akıllı tekrar çalışma oturumu',
      questions,
    };

    const isExam = mode === 'exam';
    const config: ActiveQuizConfig = {
      topicId: syntheticTopic.id,
      difficulty: 'karma',
      questionCount: questions.length,
      timerEnabled: isExam,
      totalDurationSeconds: isExam
        ? getRecommendedDurationSeconds(questions.length)
        : 0,
      instantFeedback: !isExam,
      mistakeMode: mode,
    };

    setSession({
      topic: syntheticTopic,
      config,
      questions,
      mistakeContext: {
        mode,
        recordsByQuestionId,
      },
    });
    setSetupTarget(null);
    setActiveView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickStartMistakes = (
    recordsSource: WrongQuestionRecord[] = wrongQuestions,
    mode: MistakePracticeMode = 'learn'
  ) => {
    const prioritized = sortWrongQuestionsByPriority(recordsSource);
    const chosenQuestions: Question[] = [];
    const recordsByQuestionId: Record<string, WrongQuestionRecord> = {};

    for (const rec of prioritized) {
      if (chosenQuestions.length >= 10) break;
      const resolved = findQuestionById(rec.questionId);
      if (resolved) {
        chosenQuestions.push(resolved.question);
        recordsByQuestionId[resolved.question.id] = rec;
      }
    }

    if (chosenQuestions.length === 0) {
      setActiveView('mistakes');
      return;
    }

    startMistakeSession(
      chosenQuestions,
      mode,
      recordsByQuestionId,
      'Öncelikli Hatalarım'
    );
  };

  const handleFinishQuiz = (
    answers: Record<string, number>,
    elapsedSeconds: number,
    timedOut: boolean,
    timerStillEnabled: boolean
  ) => {
    if (!session) return;

    let correctCount = 0;
    let wrongCount = 0;
    let blankCount = 0;

    for (const q of session.questions) {
      const userAns = answers[q.id];
      if (userAns === undefined) {
        blankCount += 1;
      } else if (userAns === q.correctIndex) {
        correctCount += 1;
      } else {
        wrongCount += 1;
      }
    }

    const netScore = Number((correctCount - wrongCount / 4).toFixed(2));

    const record: TestAttemptRecord = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      topicId: session.topic.id,
      subTopicId: session.config.subTopicId,
      topicTitle: session.topic.title,
      exam: session.topic.exam,
      difficulty: session.config.difficulty,
      questionCount: session.questions.length,
      correctCount,
      wrongCount,
      blankCount,
      netScore,
      elapsedSeconds,
      timedOut,
      timerEnabled: timerStillEnabled,
      completedAt: new Date().toISOString(),
    };

    if (session.config.mistakeMode) {
      const outcomeResult = applyMistakePracticeResults(
        session.questions,
        answers
      );
      setWrongQuestions(outcomeResult.updated);
      setMasteredWrongCount(outcomeResult.masteredCount);
      setSession((prev) =>
        prev
          ? {
              ...prev,
              result: {
                answers,
                record,
                newlyUnlockedBadges: [],
                mistakeOutcome: outcomeResult.outcome,
              },
            }
          : null
      );
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const updatedAttempts = saveAttempt(record);
    const updatedWrongQuestions = updateWrongQuestions(
      session.topic,
      session.questions,
      answers
    );
    const newlyUnlockedBadges = getNewlyUnlockedBadges(
      ALL_TOPICS,
      attempts,
      updatedAttempts
    );
    setAttempts(updatedAttempts);
    setWrongQuestions(updatedWrongQuestions);
    setSession((prev) =>
      prev
        ? {
            ...prev,
            result: {
              answers,
              record,
              newlyUnlockedBadges,
            },
          }
        : null
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrimaryHeaderAction = () => {
    if (session && !session.result && activeView !== 'quiz') {
      setActiveView('quiz');
      return;
    }

    const pool =
      activeView === 'topics' && catalogFilter !== 'ALL'
        ? ALL_TOPICS.filter((t) => t.exam === catalogFilter)
        : ALL_TOPICS;
    const chosenTopic = pool[Math.floor(Math.random() * pool.length)] || ALL_TOPICS[0];

    startQuizWithConfig({
      topicId: chosenTopic.id,
      difficulty: 'orta',
      questionCount: 10,
      timerEnabled: true,
      totalDurationSeconds: getRecommendedDurationSeconds(10),
      instantFeedback: false,
    });
  };

  const handleSaveProfile = (updated: UserProfile) => {
    saveUserProfile(updated);
    setProfile(updated);
  };

  const handleClearProgress = () => {
    clearAllProgress();
    setAttempts([]);
    setWrongQuestions([]);
    setMasteredWrongCount(0);
  };

  const handleRemoveWrongQuestion = (questionId: string) => {
    const res = removeWrongQuestion(questionId, true);
    setWrongQuestions(res.updated);
    setMasteredWrongCount(res.masteredCount);
  };

  const hasOngoingQuiz = Boolean(session && !session.result);

  const clearInstallQueryParam = () => {
    if (typeof window !== 'undefined' && (isInstallRouteRequested() || getRequestedLiveRoomCode())) {
      window.history.replaceState({}, '', window.location.pathname);
    }
  };

  const handleEnterLiveRoom = (
    room: LiveRoomPublicState,
    credentials: LiveRoomCredentials | null
  ) => {
    clearInstallQueryParam();
    setLiveRoom(room);
    setLiveCredentials(credentials);
    setLiveMyAnswers({});
    prevLiveStatusRef.current = room.status;
    const isJoiningActive =
      room.status === 'active' &&
      Boolean(credentials?.participantId) &&
      !room.participants.find((p) => p.id === credentials?.participantId)?.finished;
    setLiveQuizOpen(isJoiningActive);
    setActiveView('live-room');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLiveAnswersChange = (nextAnswers: Record<string, number>) => {
    setLiveMyAnswers(nextAnswers);
    if (!liveRoom || !liveCredentials?.participantId) return;
    const now = Date.now();
    if (now - lastProgressSentRef.current < 450) return;
    lastProgressSentRef.current = now;
    void reportLiveProgress(
      liveRoom.code,
      liveCredentials.token,
      liveCredentials.participantId,
      nextAnswers
    );
  };

  const handleFinishLiveQuiz = async (
    answers: Record<string, number>,
    elapsedSeconds: number,
    timedOut: boolean
  ) => {
    setLiveMyAnswers(answers);
    setLiveQuizOpen(false);
    if (!liveRoom || !liveCredentials?.participantId || !liveQuizPayload) return;

    try {
      const res = await submitLiveAnswers(
        liveRoom.code,
        liveCredentials.token,
        liveCredentials.participantId,
        answers,
        elapsedSeconds
      );
      setLiveRoom(res.room);
    } catch {
      // WebSocket subscription will still sync authoritative state if needed
    }

    // Record to personal local history & Hatalarım archive as well
    let correctCount = 0;
    let wrongCount = 0;
    let blankCount = 0;
    for (const q of liveQuizPayload.questions) {
      const userAns = answers[q.id];
      if (userAns === undefined) {
        blankCount += 1;
      } else if (userAns === q.correctIndex) {
        correctCount += 1;
      } else {
        wrongCount += 1;
      }
    }
    const netScore = Number((correctCount - wrongCount / 4).toFixed(2));
    const localRecord: TestAttemptRecord = {
      id: `${Date.now()}-live-${Math.random().toString(36).slice(2, 6)}`,
      topicId: liveQuizPayload.topic.id,
      topicTitle: liveQuizPayload.topic.title,
      exam: liveQuizPayload.topic.exam,
      difficulty: liveQuizPayload.config.difficulty,
      questionCount: liveQuizPayload.questions.length,
      correctCount,
      wrongCount,
      blankCount,
      netScore,
      elapsedSeconds,
      timedOut,
      timerEnabled: true,
      completedAt: new Date().toISOString(),
    };
    const updatedAttempts = saveAttempt(localRecord);
    const updatedWrong = updateWrongQuestions(
      liveQuizPayload.topic,
      liveQuizPayload.questions,
      answers
    );
    setAttempts(updatedAttempts);
    setWrongQuestions(updatedWrong);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-slate-900">
      <Header
        activeView={activeView}
        catalogFilter={catalogFilter}
        hasActiveQuiz={hasOngoingQuiz}
        wrongCount={wrongQuestions.length}
        onNavigateHome={() => {
          clearInstallQueryParam();
          setActiveView('home');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onNavigateTopics={(filter) => {
          clearInstallQueryParam();
          setCatalogFilter(filter);
          setCatalogResetSignal((prev) => prev + 1);
          setActiveView('topics');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onNavigateMistakes={() => {
          clearInstallQueryParam();
          setActiveView('mistakes');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onNavigateProfile={() => {
          clearInstallQueryParam();
          setActiveView('profile');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onPrimaryAction={() => {
          clearInstallQueryParam();
          handlePrimaryHeaderAction();
        }}
      />

      <div className="flex-1">
        {activeView === 'home' && (
          <HomeView
            topics={ALL_TOPICS}
            profile={profile}
            attempts={attempts}
            wrongQuestions={wrongQuestions}
            onSelectExam={(exam) => {
              setCatalogFilter(exam);
              setActiveView('topics');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenProfile={() => {
              setActiveView('profile');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenMistakes={() => {
              setActiveView('mistakes');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onQuickStartMistakes={() => quickStartMistakes(wrongQuestions, 'learn')}
            onOpenLiveClassroom={() => {
              setActiveView(liveRoom ? 'live-room' : 'live-entry');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeView === 'live-entry' && (
          <LiveClassroomEntryView
            topics={ALL_TOPICS}
            profile={profile}
            initialRoomCode={initialLiveCode}
            onEnterRoom={handleEnterLiveRoom}
            onBackHome={() => {
              clearInstallQueryParam();
              setActiveView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeView === 'live-room' && liveRoom && (
          liveQuizOpen &&
          liveRoom.status === 'active' &&
          myLiveParticipant &&
          !myLiveParticipant.finished &&
          liveQuizPayload ? (
            <QuizRunner
              key={`live-${liveRoom.code}-${liveRoom.startedAt}`}
              topic={liveQuizPayload.topic}
              config={liveQuizPayload.config}
              questions={liveQuizPayload.questions}
              liveRoomContext={{
                code: liveRoom.code,
                participantCount: liveRoom.participants.length,
                finishedCount: liveRoom.participants.filter((p) => p.finished).length,
                initialRemainingSeconds: liveQuizPayload.remainingSeconds,
                onAnswersChange: handleLiveAnswersChange,
              }}
              onFinish={(ans, elapsed, timedOut) => {
                void handleFinishLiveQuiz(ans, elapsed, timedOut);
              }}
              onExit={() => setLiveQuizOpen(false)}
            />
          ) : (
            <LiveRoomWorkspace
              room={liveRoom}
              credentials={liveCredentials}
              myAnswers={liveMyAnswers}
              onStartRoom={async () => {
                if (!liveCredentials || liveCredentials.role !== 'host') return;
                const res = await startLiveRoom(liveRoom.code, liveCredentials.token);
                setLiveRoom(res.room);
              }}
              onFinishRoom={async () => {
                if (!liveCredentials || liveCredentials.role !== 'host') return;
                const res = await finishLiveRoom(liveRoom.code, liveCredentials.token);
                setLiveRoom(res.room);
              }}
              onLeaveRoom={() => {
                setLiveRoom(null);
                setLiveCredentials(null);
                setLiveMyAnswers({});
                setLiveQuizOpen(false);
                setActiveView('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onEnterActiveQuiz={() => {
                setLiveQuizOpen(true);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )
        )}

        {activeView === 'topics' && (
          <TopicCatalog
            topics={ALL_TOPICS}
            filter={catalogFilter}
            attempts={attempts}
            resetSignal={catalogResetSignal}
            onFilterChange={setCatalogFilter}
            onSelectTopicTest={(topic, initialDifficulty = 'orta', subTopicId) =>
              setSetupTarget({ topic, difficulty: initialDifficulty, subTopicId })
            }
            onBackHome={() => {
              setActiveView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeView === 'mistakes' && (
          <MistakesView
            wrongQuestions={wrongQuestions}
            masteredCount={masteredWrongCount}
            onStartMistakeSession={startMistakeSession}
            onRemoveWrongQuestion={handleRemoveWrongQuestion}
            onBackHome={() => {
              setActiveView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onBrowseTopics={() => {
              setCatalogFilter('ALL');
              setActiveView('topics');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeView === 'profile' && (
          <UserProfileView
            profile={profile}
            topics={ALL_TOPICS}
            attempts={attempts}
            onSaveProfile={handleSaveProfile}
            onClearProgress={handleClearProgress}
            onStartTopicTest={(topic, difficulty) =>
              setSetupTarget({ topic, difficulty })
            }
          />
        )}

        {activeView === 'quiz' && session && !session.result && (
          <QuizRunner
            key={`${session.topic.id}-${session.config.difficulty}-${session.config.mistakeMode ?? 'std'}-${session.questions[0]?.id}`}
            topic={session.topic}
            config={session.config}
            questions={session.questions}
            mistakeContext={session.mistakeContext}
            onFinish={handleFinishQuiz}
            onExit={() => {
              const wasMistakes = Boolean(session.mistakeContext);
              setSession(null);
              setActiveView(wasMistakes ? 'mistakes' : 'topics');
            }}
          />
        )}

        {activeView === 'quiz' && session && session.result && (
          <QuizResults
            topic={session.topic}
            config={session.config}
            questions={session.questions}
            answers={session.result.answers}
            record={session.result.record}
            newlyUnlockedBadges={session.result.newlyUnlockedBadges}
            wrongQuestionsHistory={wrongQuestions}
            mistakeOutcome={session.result.mistakeOutcome}
            onRemoveWrongQuestion={handleRemoveWrongQuestion}
            onRetrySame={() => startQuizWithConfig(session.config)}
            onSwitchDifficulty={(level: DifficultyLevel) =>
              startQuizWithConfig({
                ...session.config,
                difficulty: level,
              })
            }
            onBackToCatalog={() => {
              setSession(null);
              setActiveView('topics');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenProfile={() => {
              setSession(null);
              setActiveView('profile');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenMistakes={() => {
              setSession(null);
              setActiveView('mistakes');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onRetryRemainingMistakes={() =>
              quickStartMistakes(
                wrongQuestions,
                session.config.mistakeMode ?? 'learn'
              )
            }
          />
        )}
        {activeView === 'install' && (
          <InstallLandingView
            onContinueToTests={() => {
              clearInstallQueryParam();
              setActiveView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
      </div>

      <footer className="mt-12 bg-[#FAFBFD] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-3">
            <p>TYT Türkçe, AYT Edebiyat Testi</p>
            <PWAInstallButton
              onOpenInstallPage={() => {
                setActiveView('install');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </div>
          <div className="flex flex-wrap items-center gap-4 font-medium text-slate-600">
            <span>Hazırlayan: Mustafa Şahin</span>
            <span aria-hidden="true">·</span>
            <span>Kaynak: edebiyatdersi.com</span>
          </div>
        </div>
      </footer>

      <OfflineIndicator />

      {setupTarget && (
        <TestSetupModal
          topic={setupTarget.topic}
          initialDifficulty={setupTarget.difficulty}
          initialSubTopicId={setupTarget.subTopicId}
          onClose={() => setSetupTarget(null)}
          onStart={startQuizWithConfig}
        />
      )}
    </div>
  );
}
