import type { DifficultySelection, ExamCategory } from '../types/quiz';
import type { LiveAvatarId, LiveRoomPublicState } from '../types/liveQuiz';

export interface CreateRoomPayload {
  exam: ExamCategory;
  topicId: string;
  topicTitle: string;
  difficulty: DifficultySelection;
  questionIds: string[];
  correctIndices: Record<string, number>;
  totalDurationSeconds: number;
  hostName: string;
  hostParticipates: boolean;
  avatarId: LiveAvatarId;
}

export interface CreateRoomResponse {
  code: string;
  hostToken: string;
  participantId: string | null;
  room: LiveRoomPublicState;
}

export interface JoinRoomResponse {
  participantId: string;
  token: string;
  room: LiveRoomPublicState;
}

async function parseJsonOrThrow<T>(res: Response): Promise<T> {
  const data = (await res.json().catch(() => ({}))) as { error?: string } & T;
  if (!res.ok) {
    throw new Error(data.error || 'Sunucu isteği tamamlanamadı.');
  }
  return data;
}

export async function createLiveRoom(
  payload: CreateRoomPayload
): Promise<CreateRoomResponse> {
  const res = await fetch('/api/rooms', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return parseJsonOrThrow<CreateRoomResponse>(res);
}

export async function fetchLiveRoom(
  code: string
): Promise<{ room: LiveRoomPublicState }> {
  const cleanCode = code.trim().toUpperCase();
  const res = await fetch(`/api/rooms/${encodeURIComponent(cleanCode)}`);
  return parseJsonOrThrow<{ room: LiveRoomPublicState }>(res);
}

export async function joinLiveRoom(
  code: string,
  name: string,
  avatarId: LiveAvatarId
): Promise<JoinRoomResponse> {
  const cleanCode = code.trim().toUpperCase();
  const res = await fetch(`/api/rooms/${encodeURIComponent(cleanCode)}/join`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, avatarId }),
  });
  return parseJsonOrThrow<JoinRoomResponse>(res);
}

export async function startLiveRoom(
  code: string,
  hostToken: string
): Promise<{ room: LiveRoomPublicState }> {
  const cleanCode = code.trim().toUpperCase();
  const res = await fetch(`/api/rooms/${encodeURIComponent(cleanCode)}/start`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${hostToken}`,
    },
  });
  return parseJsonOrThrow<{ room: LiveRoomPublicState }>(res);
}

export async function reportLiveProgress(
  code: string,
  token: string,
  participantId: string,
  answers: Record<string, number>
): Promise<void> {
  const cleanCode = code.trim().toUpperCase();
  await fetch(`/api/rooms/${encodeURIComponent(cleanCode)}/progress`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ participantId, answers }),
  }).catch(() => {
    // non-fatal progress sync error
  });
}

export async function submitLiveAnswers(
  code: string,
  token: string,
  participantId: string,
  answers: Record<string, number>,
  elapsedSeconds: number
): Promise<{ room: LiveRoomPublicState }> {
  const cleanCode = code.trim().toUpperCase();
  const res = await fetch(`/api/rooms/${encodeURIComponent(cleanCode)}/submit`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ participantId, answers, elapsedSeconds }),
  });
  return parseJsonOrThrow<{ room: LiveRoomPublicState }>(res);
}

export async function finishLiveRoom(
  code: string,
  hostToken: string
): Promise<{ room: LiveRoomPublicState }> {
  const cleanCode = code.trim().toUpperCase();
  const res = await fetch(`/api/rooms/${encodeURIComponent(cleanCode)}/finish`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${hostToken}`,
    },
  });
  return parseJsonOrThrow<{ room: LiveRoomPublicState }>(res);
}

export function subscribeToLiveRoom(
  code: string,
  onState: (room: LiveRoomPublicState) => void,
  onNotFound?: () => void
): () => void {
  const cleanCode = code.trim().toUpperCase();
  let closed = false;
  let ws: WebSocket | null = null;
  let reconnectTimer: number | null = null;
  let fallbackPollTimer: number | null = null;

  const stopPolling = () => {
    if (fallbackPollTimer !== null) {
      window.clearInterval(fallbackPollTimer);
      fallbackPollTimer = null;
    }
  };

  const startPollingFallback = () => {
    if (fallbackPollTimer !== null || closed) return;
    fallbackPollTimer = window.setInterval(async () => {
      if (closed) return;
      try {
        const { room } = await fetchLiveRoom(cleanCode);
        if (!closed) onState(room);
      } catch {
        // ignore transient poll errors
      }
    }, 3000);
  };

  const connect = () => {
    if (closed) return;
    try {
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const wsUrl = `${protocol}//${window.location.host}/ws?code=${encodeURIComponent(cleanCode)}`;
      ws = new WebSocket(wsUrl);

      ws.onopen = () => {
        stopPolling();
      };

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data as string) as {
            type?: string;
            room?: LiveRoomPublicState;
          };
          if (msg.type === 'room:state' && msg.room) {
            onState(msg.room);
          } else if (msg.type === 'room:not-found' && onNotFound) {
            onNotFound();
          }
        } catch {
          // ignore malformed frames
        }
      };

      ws.onerror = () => {
        startPollingFallback();
      };

      ws.onclose = () => {
        ws = null;
        if (closed) return;
        startPollingFallback();
        reconnectTimer = window.setTimeout(connect, 2500);
      };
    } catch {
      startPollingFallback();
    }
  };

  connect();

  return () => {
    closed = true;
    stopPolling();
    if (reconnectTimer !== null) {
      window.clearTimeout(reconnectTimer);
    }
    if (ws) {
      ws.close();
      ws = null;
    }
  };
}
