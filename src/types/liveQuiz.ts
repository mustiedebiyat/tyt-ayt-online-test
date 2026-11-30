import type { DifficultySelection, ExamCategory } from './quiz';

export type LiveAvatarId = 'book' | 'feather' | 'star' | 'owl' | 'trophy' | 'rocket';

export type LiveRoomStatus = 'lobby' | 'active' | 'finished';

export interface LiveParticipantView {
  id: string;
  name: string;
  avatarId: LiveAvatarId;
  isHost: boolean;
  answeredCount: number;
  finished: boolean;
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  netScore: number;
  accuracyPct: number;
  elapsedSeconds: number;
  rank: number | null;
  awardTitle: string | null;
  specialHonor: string | null;
  joinedAt: string;
  finishedAt: string | null;
}

export interface LiveRoomPublicState {
  code: string;
  status: LiveRoomStatus;
  hostName: string;
  hostParticipates: boolean;
  topicId: string;
  topicTitle: string;
  exam: ExamCategory;
  difficulty: DifficultySelection;
  questionIds: string[];
  questionCount: number;
  totalDurationSeconds: number;
  createdAt: string;
  startedAt: string | null;
  endsAt: string | null;
  finishedAt: string | null;
  participants: LiveParticipantView[];
}

export interface LiveRoomCredentials {
  code: string;
  role: 'host' | 'participant';
  token: string;
  participantId: string | null;
}
