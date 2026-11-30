import type { DifficultyLevel, DifficultySelection, Question, Topic } from '../types/quiz';
import { TYT_TOPICS_1_2 } from './tytTopic1_2';
import { TYT_TOPICS_3_4 } from './tytTopic3_4';
import { TYT_TOPICS_5_6 } from './tytTopic5_6';
import { TYT_TOPIC_7_SOZCUK_TURLERI } from './tytTopic7_sozcukTurleri';
import { TYT_TOPIC_8_CUMLENIN_OGELERI } from './tytTopic8_cumleninOgeleri';
import { AYT_TOPICS_1_2 } from './aytTopic1_2';
import { AYT_TOPICS_3_4 } from './aytTopic3_4';
import { AYT_TOPICS_5_6 } from './aytTopic5_6';
import { AYT_TOPIC_7_HALK } from './aytTopic7_halk';
import { AYT_TOPIC_9_AKIMLAR } from './aytTopic9_akimlar';

const AYT_TOPICS_ORDERED: Topic[] = [
  ...AYT_TOPICS_1_2,
  ...AYT_TOPICS_3_4,
  ...AYT_TOPICS_5_6,
  ...AYT_TOPIC_7_HALK,
  AYT_TOPIC_9_AKIMLAR,
].sort((a, b) => a.order - b.order);

export const ALL_TOPICS: Topic[] = [
  ...[
    ...TYT_TOPICS_1_2,
    ...TYT_TOPICS_3_4,
    ...TYT_TOPICS_5_6,
    TYT_TOPIC_7_SOZCUK_TURLERI,
    TYT_TOPIC_8_CUMLENIN_OGELERI,
  ].sort((a, b) => a.order - b.order),
  ...AYT_TOPICS_ORDERED,
];

export const DIFFICULTY_LEVELS: DifficultyLevel[] = ['kolay', 'orta', 'zor'];

export const QUESTION_COUNT_OPTIONS = [5, 10, 15, 20] as const;

export function getTopicById(topicId: string): Topic | undefined {
  return ALL_TOPICS.find((t) => t.id === topicId);
}

export function getTopicQuestionsPool(
  topic: Topic,
  subTopicId?: string
): Question[] {
  if (!subTopicId) return topic.questions;
  const filtered = topic.questions.filter((q) => q.subTopicId === subTopicId);
  return filtered.length > 0 ? filtered : topic.questions;
}

export function findQuestionById(
  questionId: string
): { topic: Topic; question: Question } | undefined {
  for (const topic of ALL_TOPICS) {
    const question = topic.questions.find((q) => q.id === questionId);
    if (question) {
      return { topic, question };
    }
  }
  return undefined;
}

/**
 * 10 soru için 15 dakika (soru başı 90 saniye).
 */
export function getRecommendedDurationSeconds(questionCount: number): number {
  return Math.round(questionCount * 90);
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Seçilen konu (ve varsa alt konu), zorluk seviyesi ve soru sayısına göre test sorularını hazırlar.
 */
export function buildQuizQuestions(
  topic: Topic,
  difficulty: DifficultySelection,
  count: number,
  subTopicId?: string
): Question[] {
  const pool = getTopicQuestionsPool(topic, subTopicId);
  const safeCount = Math.max(1, Math.min(count, pool.length));

  if (difficulty === 'karma') {
    const kolay = shuffleArray(pool.filter((q) => q.difficulty === 'kolay'));
    const orta = shuffleArray(pool.filter((q) => q.difficulty === 'orta'));
    const zor = shuffleArray(pool.filter((q) => q.difficulty === 'zor'));
    const interleaved: Question[] = [];
    const maxLen = Math.max(kolay.length, orta.length, zor.length);
    for (let i = 0; i < maxLen; i += 1) {
      if (kolay[i]) interleaved.push(kolay[i]);
      if (orta[i]) interleaved.push(orta[i]);
      if (zor[i]) interleaved.push(zor[i]);
    }
    return interleaved.slice(0, safeCount);
  }

  const primary = shuffleArray(pool.filter((q) => q.difficulty === difficulty));
  if (primary.length >= safeCount) {
    return primary.slice(0, safeCount);
  }

  const fallbackOrder: Record<DifficultyLevel, DifficultyLevel[]> = {
    kolay: ['orta', 'zor'],
    orta: ['kolay', 'zor'],
    zor: ['orta', 'kolay'],
  };

  const secondary: Question[] = [];
  for (const level of fallbackOrder[difficulty]) {
    secondary.push(...shuffleArray(pool.filter((q) => q.difficulty === level)));
  }

  return [...primary, ...secondary].slice(0, safeCount);
}
