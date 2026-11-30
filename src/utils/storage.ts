import type {
  DifficultyLevel,
  ExamCategory,
  MistakePracticeOutcome,
  Question,
  TestAttemptRecord,
  Topic,
  UserProfile,
  WrongQuestionRecord,
} from '../types/quiz';
import { DIFFICULTY_LEVELS } from '../data/topics';

const PROFILE_KEY = 'edebiyatdersi_user_profile_v1';
const ATTEMPTS_KEY = 'edebiyatdersi_test_attempts_v1';
const WRONG_QUESTIONS_KEY = 'edebiyatdersi_wrong_questions_v1';
const MASTERED_WRONG_COUNT_KEY = 'edebiyatdersi_mastered_wrong_count_v1';

const DEFAULT_PROFILE: UserProfile = {
  fullName: 'Öğrenci',
  targetGoal: 'YKS — TYT Türkçe & AYT Edebiyat',
  createdAt: new Date().toISOString(),
};

export function loadUserProfile(): UserProfile {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<UserProfile>;
    return {
      fullName: parsed.fullName?.trim() || DEFAULT_PROFILE.fullName,
      targetGoal: parsed.targetGoal?.trim() || DEFAULT_PROFILE.targetGoal,
      createdAt: parsed.createdAt || DEFAULT_PROFILE.createdAt,
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveUserProfile(profile: UserProfile): void {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // ignore storage quota issues
  }
}

export function loadAttempts(): TestAttemptRecord[] {
  try {
    const raw = localStorage.getItem(ATTEMPTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as TestAttemptRecord[]) : [];
  } catch {
    return [];
  }
}

export function saveAttempt(record: TestAttemptRecord): TestAttemptRecord[] {
  const existing = loadAttempts();
  const updated = [record, ...existing].slice(0, 200);
  try {
    localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(updated));
  } catch {
    // ignore storage quota issues
  }
  return updated;
}

export function clearAllProgress(): void {
  try {
    localStorage.removeItem(ATTEMPTS_KEY);
    localStorage.removeItem(WRONG_QUESTIONS_KEY);
    localStorage.removeItem(MASTERED_WRONG_COUNT_KEY);
  } catch {
    // ignore
  }
}

export function loadWrongQuestions(): WrongQuestionRecord[] {
  try {
    const raw = localStorage.getItem(WRONG_QUESTIONS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as WrongQuestionRecord[]) : [];
  } catch {
    return [];
  }
}

export function updateWrongQuestions(
  topic: Topic,
  questions: Question[],
  answers: Record<string, number>
): WrongQuestionRecord[] {
  const existing = loadWrongQuestions();
  const map = new Map<string, WrongQuestionRecord>();
  for (const item of existing) {
    map.set(item.questionId, item);
  }

  const now = new Date().toISOString();
  for (const q of questions) {
    const userAns = answers[q.id];
    if (userAns !== undefined && userAns !== q.correctIndex) {
      const prev = map.get(q.id);
      map.set(q.id, {
        questionId: q.id,
        topicId: topic.id,
        topicTitle: topic.title,
        exam: topic.exam,
        lastSelectedIndex: userAns,
        wrongCount: prev ? prev.wrongCount + 1 : 1,
        lastWrongAt: now,
      });
    }
  }

  const updated = Array.from(map.values()).sort(
    (a, b) => new Date(b.lastWrongAt).getTime() - new Date(a.lastWrongAt).getTime()
  );

  try {
    localStorage.setItem(WRONG_QUESTIONS_KEY, JSON.stringify(updated));
  } catch {
    // ignore storage quota issues
  }

  return updated;
}

export function loadMasteredWrongCount(): number {
  try {
    const raw = localStorage.getItem(MASTERED_WRONG_COUNT_KEY);
    if (!raw) return 0;
    const n = Number(raw);
    return Number.isFinite(n) && n >= 0 ? n : 0;
  } catch {
    return 0;
  }
}

function saveMasteredWrongCount(count: number): void {
  try {
    localStorage.setItem(MASTERED_WRONG_COUNT_KEY, String(Math.max(0, count)));
  } catch {
    // ignore
  }
}

export function removeWrongQuestion(
  questionId: string,
  countAsMastered = true
): { updated: WrongQuestionRecord[]; masteredCount: number } {
  const existing = loadWrongQuestions();
  const existed = existing.some((item) => item.questionId === questionId);
  const updated = existing.filter((item) => item.questionId !== questionId);
  try {
    localStorage.setItem(WRONG_QUESTIONS_KEY, JSON.stringify(updated));
  } catch {
    // ignore
  }
  let masteredCount = loadMasteredWrongCount();
  if (countAsMastered && existed) {
    masteredCount += 1;
    saveMasteredWrongCount(masteredCount);
  }
  return { updated, masteredCount };
}

export function applyMistakePracticeResults(
  questions: Question[],
  answers: Record<string, number>
): {
  updated: WrongQuestionRecord[];
  masteredCount: number;
  outcome: MistakePracticeOutcome;
} {
  const existing = loadWrongQuestions();
  const map = new Map<string, WrongQuestionRecord>();
  for (const item of existing) {
    map.set(item.questionId, item);
  }

  const now = new Date().toISOString();
  const masteredIds: string[] = [];
  const stillWrongIds: string[] = [];
  const blankIds: string[] = [];

  for (const q of questions) {
    const userAns = answers[q.id];
    const prev = map.get(q.id);
    if (userAns === undefined) {
      blankIds.push(q.id);
      if (prev) {
        map.set(q.id, { ...prev, lastReviewedAt: now });
      }
    } else if (userAns === q.correctIndex) {
      masteredIds.push(q.id);
      map.delete(q.id);
    } else {
      stillWrongIds.push(q.id);
      if (prev) {
        map.set(q.id, {
          ...prev,
          lastSelectedIndex: userAns,
          wrongCount: prev.wrongCount + 1,
          lastWrongAt: now,
          lastReviewedAt: now,
        });
      }
    }
  }

  const updated = Array.from(map.values()).sort(
    (a, b) => new Date(b.lastWrongAt).getTime() - new Date(a.lastWrongAt).getTime()
  );

  try {
    localStorage.setItem(WRONG_QUESTIONS_KEY, JSON.stringify(updated));
  } catch {
    // ignore
  }

  const masteredCount = loadMasteredWrongCount() + masteredIds.length;
  if (masteredIds.length > 0) {
    saveMasteredWrongCount(masteredCount);
  }

  return {
    updated,
    masteredCount,
    outcome: {
      masteredIds,
      stillWrongIds,
      blankIds,
    },
  };
}

export interface MistakePriorityInfo {
  isCritical: boolean;
  isDueForReview: boolean;
  daysSinceLastWrong: number;
  priorityScore: number;
  statusLabel: string;
}

export function getMistakePriorityInfo(
  record: WrongQuestionRecord,
  nowMs = Date.now()
): MistakePriorityInfo {
  const wrongMs = new Date(record.lastWrongAt).getTime();
  const diffMs = Math.max(0, nowMs - (Number.isFinite(wrongMs) ? wrongMs : nowMs));
  const daysSinceLastWrong = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const isCritical = record.wrongCount >= 2;
  const isDueForReview = isCritical || daysSinceLastWrong >= 1;

  // Higher score = higher priority in reminder & study queue
  const priorityScore =
    record.wrongCount * 100 +
    (daysSinceLastWrong >= 1 ? Math.min(daysSinceLastWrong, 30) * 5 + 40 : 0);

  let statusLabel = 'Yeni Hata';
  if (isCritical) {
    statusLabel = `Kritik (${record.wrongCount} kez yanlış)`;
  } else if (daysSinceLastWrong >= 1) {
    statusLabel = `Tekrar Zamanı (${daysSinceLastWrong} gün önce)`;
  }

  return {
    isCritical,
    isDueForReview,
    daysSinceLastWrong,
    priorityScore,
    statusLabel,
  };
}

export function sortWrongQuestionsByPriority(
  records: WrongQuestionRecord[]
): WrongQuestionRecord[] {
  const nowMs = Date.now();
  return [...records].sort((a, b) => {
    const pa = getMistakePriorityInfo(a, nowMs).priorityScore;
    const pb = getMistakePriorityInfo(b, nowMs).priorityScore;
    if (pb !== pa) return pb - pa;
    return new Date(b.lastWrongAt).getTime() - new Date(a.lastWrongAt).getTime();
  });
}

export interface TopicProgressSummary {
  completedLevels: Record<DifficultyLevel, boolean>;
  bestAttemptByLevel: Partial<Record<DifficultyLevel, TestAttemptRecord>>;
  completedCount: number;
  totalLevels: number;
  percentage: number;
}

export function getTopicProgress(
  topicId: string,
  attempts: TestAttemptRecord[],
  subTopicId?: string
): TopicProgressSummary {
  const completedLevels: Record<DifficultyLevel, boolean> = {
    kolay: false,
    orta: false,
    zor: false,
  };
  const bestAttemptByLevel: Partial<Record<DifficultyLevel, TestAttemptRecord>> = {};

  for (const attempt of attempts) {
    if (attempt.topicId !== topicId) continue;
    if (subTopicId && attempt.subTopicId !== subTopicId) continue;
    if (attempt.difficulty === 'kolay' || attempt.difficulty === 'orta' || attempt.difficulty === 'zor') {
      const lvl = attempt.difficulty;
      completedLevels[lvl] = true;
      const prev = bestAttemptByLevel[lvl];
      if (!prev || attempt.netScore > prev.netScore) {
        bestAttemptByLevel[lvl] = attempt;
      }
    }
  }

  const completedCount = DIFFICULTY_LEVELS.filter((lvl) => completedLevels[lvl]).length;
  const totalLevels = DIFFICULTY_LEVELS.length;

  return {
    completedLevels,
    bestAttemptByLevel,
    completedCount,
    totalLevels,
    percentage: Math.round((completedCount / totalLevels) * 100),
  };
}

export interface OverallProgressStats {
  totalModules: number;
  completedModules: number;
  overallPercentage: number;
  tytModulesTotal: number;
  tytModulesCompleted: number;
  tytPercentage: number;
  aytModulesTotal: number;
  aytModulesCompleted: number;
  aytPercentage: number;
  totalTestsSolved: number;
  totalQuestionsSolved: number;
  totalCorrect: number;
  totalWrong: number;
  averageNet: number;
}

export function computeOverallStats(
  topics: Topic[],
  attempts: TestAttemptRecord[]
): OverallProgressStats {
  const computeExam = (exam?: ExamCategory) => {
    const filtered = exam ? topics.filter((t) => t.exam === exam) : topics;
    let completed = 0;
    const total = filtered.length * DIFFICULTY_LEVELS.length;
    for (const topic of filtered) {
      completed += getTopicProgress(topic.id, attempts).completedCount;
    }
    return {
      completed,
      total,
      pct: total > 0 ? Math.round((completed / total) * 100) : 0,
    };
  };

  const all = computeExam();
  const tyt = computeExam('TYT');
  const ayt = computeExam('AYT');

  const totalTestsSolved = attempts.length;
  const totalQuestionsSolved = attempts.reduce((sum, a) => sum + a.questionCount, 0);
  const totalCorrect = attempts.reduce((sum, a) => sum + a.correctCount, 0);
  const totalWrong = attempts.reduce((sum, a) => sum + a.wrongCount, 0);
  const averageNet =
    totalTestsSolved > 0
      ? Number(
          (attempts.reduce((sum, a) => sum + a.netScore, 0) / totalTestsSolved).toFixed(2)
        )
      : 0;

  return {
    totalModules: all.total,
    completedModules: all.completed,
    overallPercentage: all.pct,
    tytModulesTotal: tyt.total,
    tytModulesCompleted: tyt.completed,
    tytPercentage: tyt.pct,
    aytModulesTotal: ayt.total,
    aytModulesCompleted: ayt.completed,
    aytPercentage: ayt.pct,
    totalTestsSolved,
    totalQuestionsSolved,
    totalCorrect,
    totalWrong,
    averageNet,
  };
}

export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
