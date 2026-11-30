import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  KeyRound,
  PlusCircle,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import type {
  DifficultySelection,
  ExamCategory,
  Topic,
  UserProfile,
} from '../types/quiz';
import { DIFFICULTY_LABELS } from '../types/quiz';
import type {
  LiveAvatarId,
  LiveRoomCredentials,
  LiveRoomPublicState,
} from '../types/liveQuiz';
import {
  DIFFICULTY_LEVELS,
  QUESTION_COUNT_OPTIONS,
  buildQuizQuestions,
  getRecommendedDurationSeconds,
  getTopicQuestionsPool,
} from '../data/topics';
import {
  createLiveRoom,
  fetchLiveRoom,
  joinLiveRoom,
} from '../utils/liveQuizApi';
import { LIVE_AVATAR_OPTIONS, LiveAvatarBadge } from './LiveAvatarBadge';

interface LiveClassroomEntryViewProps {
  topics: Topic[];
  profile: UserProfile;
  initialRoomCode?: string;
  onEnterRoom: (
    room: LiveRoomPublicState,
    credentials: LiveRoomCredentials | null
  ) => void;
  onBackHome: () => void;
}

export const LiveClassroomEntryView: React.FC<LiveClassroomEntryViewProps> = ({
  topics,
  profile,
  initialRoomCode = '',
  onEnterRoom,
  onBackHome,
}) => {
  // Join state
  const [joinCode, setJoinCode] = useState(initialRoomCode.toUpperCase());
  const [joinName, setJoinName] = useState(
    profile.fullName !== 'Öğrenci' ? profile.fullName : ''
  );
  const [joinAvatar, setJoinAvatar] = useState<LiveAvatarId>('book');
  const [joinLoading, setJoinLoading] = useState(false);
  const [joinError, setJoinError] = useState<string | null>(null);

  // Create room state
  const [exam, setExam] = useState<ExamCategory>('TYT');
  const examTopics = useMemo(
    () => topics.filter((t) => t.exam === exam),
    [topics, exam]
  );
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    () => topics.find((t) => t.exam === 'TYT')?.id || topics[0]?.id || ''
  );
  const [selectedSubTopicId, setSelectedSubTopicId] = useState<string>('');
  const [difficulty, setDifficulty] = useState<DifficultySelection>('orta');
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [durationMinutes, setDurationMinutes] = useState<number>(15);
  const [hostName, setHostName] = useState(
    profile.fullName !== 'Öğrenci' ? profile.fullName : 'Mustafa Şahin'
  );
  const [hostParticipates, setHostParticipates] = useState<boolean>(false);
  const [hostAvatar, setHostAvatar] = useState<LiveAvatarId>('owl');
  const [createLoading, setCreateLoading] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);

  const activeTopic =
    topics.find((t) => t.id === selectedTopicId) ?? examTopics[0] ?? topics[0];
  const activeSubTopics = activeTopic?.subTopics ?? [];
  const activeSubTopic = activeSubTopics.find((s) => s.id === selectedSubTopicId);
  const activePoolSize = activeTopic
    ? getTopicQuestionsPool(activeTopic, selectedSubTopicId || undefined).length
    : 45;
  const availableQuestionCounts = QUESTION_COUNT_OPTIONS.filter(
    (cnt) => cnt <= activePoolSize
  );

  const handleExamChange = (nextExam: ExamCategory) => {
    setExam(nextExam);
    const first = topics.find((t) => t.exam === nextExam);
    if (first) setSelectedTopicId(first.id);
    setSelectedSubTopicId('');
  };

  const handleTopicChange = (nextTopicId: string) => {
    setSelectedTopicId(nextTopicId);
    setSelectedSubTopicId('');
  };

  const handleQuestionCountChange = (count: number) => {
    setQuestionCount(count);
    setDurationMinutes(Math.round(getRecommendedDurationSeconds(count) / 60));
  };

  const handleJoinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setJoinError(null);
    const cleanCode = joinCode.trim().toUpperCase();
    if (!/^[A-Z0-9]{4,8}$/.test(cleanCode)) {
      setJoinError('Lütfen 6 haneli geçerli oda kodunu girin.');
      return;
    }

    setJoinLoading(true);
    try {
      const check = await fetchLiveRoom(cleanCode);
      if (check.room.status === 'finished') {
        onEnterRoom(check.room, null);
        return;
      }

      const cleanName = joinName.trim();
      if (cleanName.length < 2) {
        setJoinError('Katılmak için en az 2 harfli adınızı yazın.');
        return;
      }

      const joined = await joinLiveRoom(cleanCode, cleanName, joinAvatar);
      onEnterRoom(joined.room, {
        code: joined.room.code,
        role: 'participant',
        token: joined.token,
        participantId: joined.participantId,
      });
    } catch (err) {
      setJoinError(
        err instanceof Error ? err.message : 'Odaya katılınırken hata oluştu.'
      );
    } finally {
      setJoinLoading(false);
    }
  };

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreateError(null);
    if (!activeTopic) return;

    const effectiveCount = Math.min(questionCount, activePoolSize);
    const cleanHost = hostName.trim() || 'Öğretmen';
    const selectedQuestions = buildQuizQuestions(
      activeTopic,
      difficulty,
      effectiveCount,
      selectedSubTopicId || undefined
    );
    const correctIndices: Record<string, number> = {};
    for (const q of selectedQuestions) {
      correctIndices[q.id] = q.correctIndex;
    }

    const displayTopicTitle = activeSubTopic
      ? `${activeTopic.title} · ${activeSubTopic.title}`
      : activeTopic.title;

    setCreateLoading(true);
    try {
      const created = await createLiveRoom({
        exam: activeTopic.exam,
        topicId: activeTopic.id,
        topicTitle: displayTopicTitle,
        difficulty,
        questionIds: selectedQuestions.map((q) => q.id),
        correctIndices,
        totalDurationSeconds: Math.max(60, durationMinutes * 60),
        hostName: cleanHost,
        hostParticipates,
        avatarId: hostAvatar,
      });

      onEnterRoom(created.room, {
        code: created.code,
        role: 'host',
        token: created.hostToken,
        participantId: created.participantId,
      });
    } catch (err) {
      setCreateError(
        err instanceof Error ? err.message : 'Test odası kurulamadı.'
      );
    } finally {
      setCreateLoading(false);
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-[#2C4A70]">
            Eşzamanlı Sınıf Yarışı · Canlı Sıralama · 1-2-3. Sıra Ödülleri
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            Birlikte Test Çöz
          </h1>
        </div>
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors self-start sm:self-auto whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          Ana Sayfaya Dön
        </button>
      </div>

      {/* Feature Highlights */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#EEF4FA] border border-[#D4E2F0] rounded-xl p-4 flex items-start gap-3">
          <span className="w-10 h-10 rounded-xl bg-[#2C4A70] text-white flex items-center justify-center shrink-0">
            <KeyRound className="w-5 h-5" />
          </span>
          <div>
            <h2 className="text-sm font-bold text-slate-900">1. Kodla Anında Katıl</h2>
            <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
              Öğretmenin paylaştığı 6 haneli oda kodunu girerek aynı test sorularına bağlanın.
            </p>
          </div>
        </div>
        <div className="bg-[#F4EEF9] border border-[#E2D4EF] rounded-xl p-4 flex items-start gap-3">
          <span className="w-10 h-10 rounded-xl bg-[#4B2E6B] text-white flex items-center justify-center shrink-0">
            <Users className="w-5 h-5" />
          </span>
          <div>
            <h2 className="text-sm font-bold text-slate-900">2. Aynı Anda Çözün</h2>
            <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
              Test başlatıldığında tüm sınıf aynı sürede, aynı sorularla yarışmaya başlar.
            </p>
          </div>
        </div>
        <div className="bg-[#FDF5E9] border border-[#EED9B7] rounded-xl p-4 flex items-start gap-3">
          <span className="w-10 h-10 rounded-xl bg-[#B8571E] text-white flex items-center justify-center shrink-0">
            <Trophy className="w-5 h-5" />
          </span>
          <div>
            <h2 className="text-sm font-bold text-slate-900">3. Kürsü ve Ödüller</h2>
            <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
              Net puan ve süreye göre tam sıralama oluşur; ilk 3’e kupa ve madalya ödülleri verilir.
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Join with Code */}
        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <span className="w-11 h-11 rounded-xl bg-[#4B2E6B] text-white flex items-center justify-center shrink-0">
                <KeyRound className="w-5 h-5" />
              </span>
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Odaya Katıl
                </h2>
                <p className="text-xs text-slate-500">
                  Öğrenciler için · Oda kodunu yaz ve sınava gir
                </p>
              </div>
            </div>

            <form id="join-room-form" onSubmit={handleJoinSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="join-room-code"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Oda Kodu
                </label>
                <input
                  id="join-room-code"
                  type="text"
                  value={joinCode}
                  onChange={(e) => setJoinCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
                  placeholder="Örn: K7M4P2"
                  maxLength={8}
                  className="w-full px-4 py-3 text-lg font-mono font-bold tracking-[0.25em] uppercase text-center border border-slate-300 rounded-xl bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4B2E6B]"
                />
              </div>

              <div>
                <label
                  htmlFor="join-player-name"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Adın / Takma Adın
                </label>
                <input
                  id="join-player-name"
                  type="text"
                  value={joinName}
                  onChange={(e) => setJoinName(e.target.value)}
                  placeholder="Örn: Zeynep Yılmaz"
                  maxLength={40}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4B2E6B]"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-700 mb-2">
                  Simgeni Seç
                </span>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {LIVE_AVATAR_OPTIONS.map((opt) => {
                    const selected = joinAvatar === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setJoinAvatar(opt.id)}
                        className={`p-2 rounded-xl border flex flex-col items-center gap-1 transition-colors ${
                          selected
                            ? 'border-[#4B2E6B] bg-[#F4EEF9] ring-1 ring-[#4B2E6B]'
                            : 'border-slate-200 bg-white hover:bg-slate-50'
                        }`}
                      >
                        <LiveAvatarBadge avatarId={opt.id} size="sm" />
                        <span className="text-[11px] font-medium text-slate-700">
                          {opt.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {joinError && (
                <p
                  role="alert"
                  className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2"
                >
                  {joinError}
                </p>
              )}

              <button
                type="submit"
                disabled={joinLoading}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#4B2E6B] hover:bg-[#3A2254] disabled:opacity-60 rounded-xl transition-colors"
              >
                {joinLoading ? 'Bağlanılıyor...' : 'Odaya Katıl'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          <p className="text-xs text-slate-500 pt-3 border-t border-slate-100">
            İpucu: Test tamamlanmışsa bile kodu girerek güncel sınıf sıralamasını görüntüleyebilirsiniz.
          </p>
        </section>

        {/* Right: Host Create Room */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
            <span className="w-11 h-11 rounded-xl bg-[#2C4A70] text-white flex items-center justify-center shrink-0">
              <PlusCircle className="w-5 h-5" />
            </span>
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900">
                Sınıf Testi Aç (Öğretmen / Kurucu)
              </h2>
              <p className="text-xs text-slate-500">
                Konu seç, oda kodu oluştur ve sınıfınla aynı anda testi başlat
              </p>
            </div>
          </div>

          <form onSubmit={handleCreateSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Sınav Alanı
                </span>
                <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
                  <button
                    type="button"
                    onClick={() => handleExamChange('TYT')}
                    className={`py-2 text-xs font-semibold rounded-lg transition-colors ${
                      exam === 'TYT'
                        ? 'bg-white text-[#4B2E6B] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    TYT Türkçe
                  </button>
                  <button
                    type="button"
                    onClick={() => handleExamChange('AYT')}
                    className={`py-2 text-xs font-semibold rounded-lg transition-colors ${
                      exam === 'AYT'
                        ? 'bg-white text-[#C2591D] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    AYT Edebiyat
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="create-topic-select"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Test Konusu
                </label>
                <select
                  id="create-topic-select"
                  value={activeTopic?.id || ''}
                  onChange={(e) => handleTopicChange(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#2C4A70]"
                >
                  {examTopics.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title} ({t.questions.length} soru)
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {activeSubTopics.length > 0 && (
              <div>
                <label
                  htmlFor="create-subtopic-select"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Alt Başlık (İç Menü)
                </label>
                <select
                  id="create-subtopic-select"
                  value={selectedSubTopicId}
                  onChange={(e) => {
                    const nextId = e.target.value;
                    setSelectedSubTopicId(nextId);
                    const nextSize = getTopicQuestionsPool(
                      activeTopic,
                      nextId || undefined
                    ).length;
                    if (questionCount > nextSize) {
                      const fallback =
                        QUESTION_COUNT_OPTIONS.filter((c) => c <= nextSize).pop() ?? 10;
                      handleQuestionCountChange(fallback);
                    }
                  }}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#2C4A70]"
                >
                  <option value="">
                    Tüm {activeTopic.title} (Karma — {activeTopic.questions.length} soru)
                  </option>
                  {activeSubTopics.map((sub) => {
                    const cnt = getTopicQuestionsPool(activeTopic, sub.id).length;
                    return (
                      <option key={sub.id} value={sub.id}>
                        {sub.title} ({cnt} soru)
                      </option>
                    );
                  })}
                </select>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="create-difficulty-select"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Zorluk Seviyesi
                </label>
                <select
                  id="create-difficulty-select"
                  value={difficulty}
                  onChange={(e) =>
                    setDifficulty(e.target.value as DifficultySelection)
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#2C4A70]"
                >
                  {DIFFICULTY_LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {DIFFICULTY_LABELS[lvl]}
                    </option>
                  ))}
                  <option value="karma">Karma (Tüm Seviyeler)</option>
                </select>
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Soru Sayısı
                </span>
                <div
                  className={`grid gap-1 p-1 bg-slate-100 rounded-xl ${
                    availableQuestionCounts.length <= 3 ? 'grid-cols-3' : 'grid-cols-4'
                  }`}
                >
                  {availableQuestionCounts.map((cnt) => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => handleQuestionCountChange(cnt)}
                      className={`py-1.5 text-xs font-mono font-semibold rounded-lg transition-colors tabular-nums ${
                        questionCount === cnt
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {cnt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="create-duration-select"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Süre (Dakika)
                </label>
                <select
                  id="create-duration-select"
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#2C4A70]"
                >
                  {[5, 8, 10, 15, 20, 25, 30, 40].map((m) => (
                    <option key={m} value={m}>
                      {m} dakika
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
              <div>
                <label
                  htmlFor="create-host-name"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Öğretmen / Kurucu Adı
                </label>
                <input
                  id="create-host-name"
                  type="text"
                  value={hostName}
                  onChange={(e) => setHostName(e.target.value)}
                  maxLength={40}
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2C4A70]"
                />
              </div>

              <label className="flex items-center gap-2.5 p-2.5 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer">
                <input
                  type="checkbox"
                  checked={hostParticipates}
                  onChange={(e) => setHostParticipates(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-[#2C4A70] focus:ring-[#2C4A70]"
                />
                <span className="text-xs font-medium text-slate-700">
                  Ben de katılımcı olarak testi çözeyim
                </span>
              </label>
            </div>

            {hostParticipates && (
              <div>
                <span className="block text-xs font-semibold text-slate-700 mb-2">
                  Simgen
                </span>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {LIVE_AVATAR_OPTIONS.map((opt) => {
                    const selected = hostAvatar === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setHostAvatar(opt.id)}
                        className={`p-2 rounded-xl border flex flex-col items-center gap-1 transition-colors ${
                          selected
                            ? 'border-[#2C4A70] bg-[#EEF4FA] ring-1 ring-[#2C4A70]'
                            : 'border-slate-200 bg-white hover:bg-slate-50'
                        }`}
                      >
                        <LiveAvatarBadge avatarId={opt.id} size="sm" />
                        <span className="text-[11px] font-medium text-slate-700">
                          {opt.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {createError && (
              <p
                role="alert"
                className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2"
              >
                {createError}
              </p>
            )}

            <button
              type="submit"
              disabled={createLoading}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#2C4A70] hover:bg-[#223B5B] disabled:opacity-60 rounded-xl transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              {createLoading ? 'Oda Oluşturuluyor...' : 'Test Odası Oluştur ve Kod Al'}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
};
