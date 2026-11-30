import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import express from 'express';
import { WebSocket, WebSocketServer } from 'ws';

type ExamCategory = 'TYT' | 'AYT';
type DifficultySelection = 'kolay' | 'orta' | 'zor' | 'karma';
type LiveAvatarId = 'book' | 'feather' | 'star' | 'owl' | 'trophy' | 'rocket';
type LiveRoomStatus = 'lobby' | 'active' | 'finished';

interface StoredParticipant {
  id: string;
  token: string;
  name: string;
  avatarId: LiveAvatarId;
  isHost: boolean;
  draftAnswers: Record<string, number>;
  answeredCount: number;
  finished: boolean;
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  netScore: number;
  accuracyPct: number;
  elapsedSeconds: number;
  joinedAt: string;
  finishedAt: string | null;
}

interface StoredRoom {
  code: string;
  hostToken: string;
  hostName: string;
  hostParticipates: boolean;
  status: LiveRoomStatus;
  topicId: string;
  topicTitle: string;
  exam: ExamCategory;
  difficulty: DifficultySelection;
  questionIds: string[];
  correctIndices: Record<string, number>;
  totalDurationSeconds: number;
  createdAt: string;
  startedAt: string | null;
  endsAt: string | null;
  finishedAt: string | null;
  participants: StoredParticipant[];
}

interface PublicParticipant {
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

interface PublicRoomState {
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
  participants: PublicParticipant[];
}

const PORT = Number(process.env.PORT) || 3000;
const ROOM_TTL_MS = 24 * 60 * 60 * 1000;
const STORE_PATH = path.resolve(process.cwd(), '.live-rooms-store.json');
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const ALLOWED_AVATARS = new Set<LiveAvatarId>([
  'book',
  'feather',
  'star',
  'owl',
  'trophy',
  'rocket',
]);
const ALLOWED_DIFFICULTIES = new Set<DifficultySelection>([
  'kolay',
  'orta',
  'zor',
  'karma',
]);

const rooms = new Map<string, StoredRoom>();
const roomTimers = new Map<string, ReturnType<typeof setTimeout>>();
const roomSockets = new Map<string, Set<WebSocket>>();

let persistTimeout: ReturnType<typeof setTimeout> | null = null;

function loadStoreFromDisk(): void {
  try {
    if (!fs.existsSync(STORE_PATH)) return;
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as StoredRoom[];
    if (!Array.isArray(parsed)) return;
    const now = Date.now();
    for (const room of parsed) {
      if (!room || typeof room.code !== 'string') continue;
      const createdMs = new Date(room.createdAt).getTime();
      if (Number.isFinite(createdMs) && now - createdMs > ROOM_TTL_MS) {
        continue;
      }
      rooms.set(room.code, room);
      if (room.status === 'active' && room.endsAt) {
        scheduleAutoFinish(room);
      }
    }
  } catch {
    // ignore corrupt disk store
  }
}

function schedulePersist(): void {
  if (persistTimeout) clearTimeout(persistTimeout);
  persistTimeout = setTimeout(() => {
    try {
      const now = Date.now();
      const activeList: StoredRoom[] = [];
      for (const [code, room] of rooms.entries()) {
        const createdMs = new Date(room.createdAt).getTime();
        if (Number.isFinite(createdMs) && now - createdMs > ROOM_TTL_MS) {
          rooms.delete(code);
          continue;
        }
        activeList.push(room);
      }
      fs.writeFileSync(STORE_PATH, JSON.stringify(activeList), 'utf8');
    } catch {
      // ignore disk write failures
    }
  }, 250);
}

function generateRoomCode(): string {
  for (let attempt = 0; attempt < 25; attempt += 1) {
    let code = '';
    for (let i = 0; i < 6; i += 1) {
      code += CODE_CHARS[crypto.randomInt(0, CODE_CHARS.length)];
    }
    if (!rooms.has(code)) return code;
  }
  return crypto.randomBytes(3).toString('hex').toUpperCase();
}

function sanitizeText(value: unknown, maxLength: number, fallback: string): string {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.replace(/\s+/g, ' ').trim().slice(0, maxLength);
  return trimmed || fallback;
}

function sanitizeAvatar(value: unknown): LiveAvatarId {
  if (typeof value === 'string' && ALLOWED_AVATARS.has(value as LiveAvatarId)) {
    return value as LiveAvatarId;
  }
  return 'book';
}

function sanitizeAnswers(
  raw: unknown,
  questionIds: string[]
): Record<string, number> {
  const allowedIds = new Set(questionIds);
  const clean: Record<string, number> = {};
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return clean;
  }
  for (const [qId, val] of Object.entries(raw as Record<string, unknown>)) {
    if (!allowedIds.has(qId)) continue;
    if (typeof val === 'number' && Number.isInteger(val) && val >= 0 && val <= 4) {
      clean[qId] = val;
    }
  }
  return clean;
}

function scoreAnswers(
  room: StoredRoom,
  answers: Record<string, number>,
  elapsedSeconds: number
): {
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  netScore: number;
  accuracyPct: number;
  elapsedSeconds: number;
} {
  let correctCount = 0;
  let wrongCount = 0;
  let blankCount = 0;

  for (const qId of room.questionIds) {
    const selected = answers[qId];
    const correct = room.correctIndices[qId];
    if (selected === undefined) {
      blankCount += 1;
    } else if (selected === correct) {
      correctCount += 1;
    } else {
      wrongCount += 1;
    }
  }

  const netScore = Number((correctCount - wrongCount / 4).toFixed(2));
  const total = room.questionIds.length;
  const accuracyPct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  const safeElapsed = Math.max(
    1,
    Math.min(room.totalDurationSeconds, Math.round(elapsedSeconds))
  );

  return {
    correctCount,
    wrongCount,
    blankCount,
    netScore,
    accuracyPct,
    elapsedSeconds: safeElapsed,
  };
}

function getAwardTitle(rank: number): string | null {
  if (rank === 1) return '1.lik Ödülü: Altın Kalem Kupası';
  if (rank === 2) return '2.lik Ödülü: Gümüş Divit Madalyası';
  if (rank === 3) return '3.lik Ödülü: Bronz Mürekkep Rozeti';
  return null;
}

function toPublicRoom(room: StoredRoom): PublicRoomState {
  const finishedSorted = room.participants
    .filter((p) => p.finished)
    .sort((a, b) => {
      if (b.netScore !== a.netScore) return b.netScore - a.netScore;
      if (b.correctCount !== a.correctCount) return b.correctCount - a.correctCount;
      if (a.elapsedSeconds !== b.elapsedSeconds) return a.elapsedSeconds - b.elapsedSeconds;
      return new Date(a.finishedAt || a.joinedAt).getTime() - new Date(b.finishedAt || b.joinedAt).getTime();
    });

  // Fastest finisher among those with >= 50% accuracy
  let fastestId: string | null = null;
  let fastestSeconds = Number.POSITIVE_INFINITY;
  for (const p of finishedSorted) {
    if (p.accuracyPct >= 50 && p.elapsedSeconds < fastestSeconds) {
      fastestSeconds = p.elapsedSeconds;
      fastestId = p.id;
    }
  }

  const rankById = new Map<string, number>();
  finishedSorted.forEach((p, idx) => {
    rankById.set(p.id, idx + 1);
  });

  const activeSorted = room.participants
    .filter((p) => !p.finished)
    .sort((a, b) => {
      if (b.answeredCount !== a.answeredCount) return b.answeredCount - a.answeredCount;
      return new Date(a.joinedAt).getTime() - new Date(b.joinedAt).getTime();
    });

  const publicParticipants: PublicParticipant[] = [...finishedSorted, ...activeSorted].map((p) => {
    const rank = rankById.get(p.id) ?? null;
    let specialHonor: string | null = null;
    if (p.finished) {
      if (p.correctCount === room.questionIds.length && room.questionIds.length > 0) {
        specialHonor = 'Sıfır Hata Yıldızı';
      } else if (p.id === fastestId && finishedSorted.length >= 2) {
        specialHonor = 'En Hızlı Çözüm';
      } else if (p.accuracyPct >= 80 && rank !== null && rank > 3) {
        specialHonor = 'Yüksek Başarı';
      }
    }

    return {
      id: p.id,
      name: p.name,
      avatarId: p.avatarId,
      isHost: p.isHost,
      answeredCount: p.answeredCount,
      finished: p.finished,
      correctCount: p.correctCount,
      wrongCount: p.wrongCount,
      blankCount: p.blankCount,
      netScore: p.netScore,
      accuracyPct: p.accuracyPct,
      elapsedSeconds: p.elapsedSeconds,
      rank,
      awardTitle: rank !== null ? getAwardTitle(rank) : null,
      specialHonor,
      joinedAt: p.joinedAt,
      finishedAt: p.finishedAt,
    };
  });

  return {
    code: room.code,
    status: room.status,
    hostName: room.hostName,
    hostParticipates: room.hostParticipates,
    topicId: room.topicId,
    topicTitle: room.topicTitle,
    exam: room.exam,
    difficulty: room.difficulty,
    questionIds: room.questionIds,
    questionCount: room.questionIds.length,
    totalDurationSeconds: room.totalDurationSeconds,
    createdAt: room.createdAt,
    startedAt: room.startedAt,
    endsAt: room.endsAt,
    finishedAt: room.finishedAt,
    participants: publicParticipants,
  };
}

function broadcastRoom(room: StoredRoom): void {
  const clients = roomSockets.get(room.code);
  if (!clients || clients.size === 0) return;
  const payload = JSON.stringify({
    type: 'room:state',
    room: toPublicRoom(room),
  });
  for (const ws of clients) {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(payload);
    }
  }
}

function finalizeRoom(room: StoredRoom): void {
  if (room.status === 'finished') return;

  const existingTimer = roomTimers.get(room.code);
  if (existingTimer) {
    clearTimeout(existingTimer);
    roomTimers.delete(room.code);
  }

  const nowIso = new Date().toISOString();
  const startedMs = room.startedAt ? new Date(room.startedAt).getTime() : Date.now();
  const elapsedFromClock = Math.max(
    1,
    Math.min(room.totalDurationSeconds, Math.round((Date.now() - startedMs) / 1000))
  );

  for (const p of room.participants) {
    if (!p.finished) {
      const scored = scoreAnswers(room, p.draftAnswers, elapsedFromClock);
      p.correctCount = scored.correctCount;
      p.wrongCount = scored.wrongCount;
      p.blankCount = scored.blankCount;
      p.netScore = scored.netScore;
      p.accuracyPct = scored.accuracyPct;
      p.elapsedSeconds = scored.elapsedSeconds;
      p.finished = true;
      p.finishedAt = nowIso;
    }
  }

  room.status = 'finished';
  room.finishedAt = nowIso;
  schedulePersist();
  broadcastRoom(room);
}

function checkAutoExpiry(room: StoredRoom): void {
  if (room.status !== 'active' || !room.endsAt) return;
  const endsMs = new Date(room.endsAt).getTime();
  if (Number.isFinite(endsMs) && Date.now() >= endsMs) {
    finalizeRoom(room);
  }
}

function scheduleAutoFinish(room: StoredRoom): void {
  const existing = roomTimers.get(room.code);
  if (existing) clearTimeout(existing);
  if (!room.endsAt) return;

  const delay = Math.max(500, new Date(room.endsAt).getTime() - Date.now() + 1500);
  const timer = setTimeout(() => {
    const current = rooms.get(room.code);
    if (current) finalizeRoom(current);
  }, delay);
  roomTimers.set(room.code, timer);
}

function readBearerToken(req: express.Request): string {
  const header = req.headers.authorization;
  if (typeof header === 'string' && header.startsWith('Bearer ')) {
    return header.slice(7).trim();
  }
  return '';
}

function normalizeCode(raw: string): string | null {
  const upper = raw.trim().toUpperCase();
  return /^[A-Z0-9]{4,8}$/.test(upper) ? upper : null;
}

async function startServer(): Promise<void> {
  loadStoreFromDisk();

  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/rooms', (req, res) => {
    const body = req.body as Record<string, unknown>;
    const exam: ExamCategory = body.exam === 'AYT' ? 'AYT' : 'TYT';
    const difficulty: DifficultySelection = ALLOWED_DIFFICULTIES.has(
      body.difficulty as DifficultySelection
    )
      ? (body.difficulty as DifficultySelection)
      : 'orta';

    const topicId = sanitizeText(body.topicId, 80, '');
    const topicTitle = sanitizeText(body.topicTitle, 100, 'Canlı Test');
    const hostName = sanitizeText(body.hostName, 40, 'Öğretmen');
    const hostParticipates = Boolean(body.hostParticipates);
    const avatarId = sanitizeAvatar(body.avatarId);

    const rawIds = Array.isArray(body.questionIds) ? body.questionIds : [];
    const questionIds = rawIds
      .filter((id): id is string => typeof id === 'string' && id.trim().length > 0 && id.length <= 80)
      .slice(0, 40);

    if (!topicId || questionIds.length === 0) {
      res.status(400).json({ error: 'Geçerli bir konu ve soru listesi gereklidir.' });
      return;
    }

    const rawCorrect =
      body.correctIndices && typeof body.correctIndices === 'object' && !Array.isArray(body.correctIndices)
        ? (body.correctIndices as Record<string, unknown>)
        : {};
    const correctIndices: Record<string, number> = {};
    for (const qId of questionIds) {
      const idx = rawCorrect[qId];
      if (typeof idx !== 'number' || !Number.isInteger(idx) || idx < 0 || idx > 4) {
        res.status(400).json({ error: 'Soru cevap anahtarı geçersiz.' });
        return;
      }
      correctIndices[qId] = idx;
    }

    const rawDuration = Number(body.totalDurationSeconds);
    const totalDurationSeconds = Number.isFinite(rawDuration)
      ? Math.max(60, Math.min(7200, Math.round(rawDuration)))
      : questionIds.length * 90;

    const code = generateRoomCode();
    const hostToken = crypto.randomUUID();
    const nowIso = new Date().toISOString();

    const participants: StoredParticipant[] = [];
    let hostParticipantId: string | null = null;
    if (hostParticipates) {
      hostParticipantId = crypto.randomUUID();
      participants.push({
        id: hostParticipantId,
        token: hostToken,
        name: hostName,
        avatarId,
        isHost: true,
        draftAnswers: {},
        answeredCount: 0,
        finished: false,
        correctCount: 0,
        wrongCount: 0,
        blankCount: questionIds.length,
        netScore: 0,
        accuracyPct: 0,
        elapsedSeconds: 0,
        joinedAt: nowIso,
        finishedAt: null,
      });
    }

    const room: StoredRoom = {
      code,
      hostToken,
      hostName,
      hostParticipates,
      status: 'lobby',
      topicId,
      topicTitle,
      exam,
      difficulty,
      questionIds,
      correctIndices,
      totalDurationSeconds,
      createdAt: nowIso,
      startedAt: null,
      endsAt: null,
      finishedAt: null,
      participants,
    };

    rooms.set(code, room);
    schedulePersist();

    res.status(201).json({
      code,
      hostToken,
      participantId: hostParticipantId,
      room: toPublicRoom(room),
    });
  });

  app.get('/api/rooms/:code', (req, res) => {
    const code = normalizeCode(req.params.code);
    if (!code) {
      res.status(400).json({ error: 'Geçersiz oda kodu.' });
      return;
    }
    const room = rooms.get(code);
    if (!room) {
      res.status(404).json({ error: 'Bu koda sahip aktif bir test odası bulunamadı.' });
      return;
    }
    checkAutoExpiry(room);
    res.json({ room: toPublicRoom(room) });
  });

  app.post('/api/rooms/:code/join', (req, res) => {
    const code = normalizeCode(req.params.code);
    if (!code) {
      res.status(400).json({ error: 'Geçersiz oda kodu.' });
      return;
    }
    const room = rooms.get(code);
    if (!room) {
      res.status(404).json({ error: 'Oda bulunamadı. Kodu kontrol edip tekrar deneyin.' });
      return;
    }
    checkAutoExpiry(room);
    if (room.status === 'finished') {
      res.status(409).json({ error: 'Bu test odası tamamlanmış. Sonuçları görüntüleyebilirsiniz.' });
      return;
    }
    if (room.participants.length >= 120) {
      res.status(409).json({ error: 'Oda maksimum katılımcı sınırına ulaştı.' });
      return;
    }

    const body = req.body as Record<string, unknown>;
    const name = sanitizeText(body.name, 40, '');
    if (name.length < 2) {
      res.status(400).json({ error: 'Lütfen en az 2 karakterlik adınızı girin.' });
      return;
    }
    const avatarId = sanitizeAvatar(body.avatarId);

    const participantId = crypto.randomUUID();
    const token = crypto.randomUUID();
    const participant: StoredParticipant = {
      id: participantId,
      token,
      name,
      avatarId,
      isHost: false,
      draftAnswers: {},
      answeredCount: 0,
      finished: false,
      correctCount: 0,
      wrongCount: 0,
      blankCount: room.questionIds.length,
      netScore: 0,
      accuracyPct: 0,
      elapsedSeconds: 0,
      joinedAt: new Date().toISOString(),
      finishedAt: null,
    };

    room.participants.push(participant);
    schedulePersist();
    broadcastRoom(room);

    res.status(201).json({
      participantId,
      token,
      room: toPublicRoom(room),
    });
  });

  app.post('/api/rooms/:code/start', (req, res) => {
    const code = normalizeCode(req.params.code);
    if (!code) {
      res.status(400).json({ error: 'Geçersiz oda kodu.' });
      return;
    }
    const room = rooms.get(code);
    if (!room) {
      res.status(404).json({ error: 'Oda bulunamadı.' });
      return;
    }
    const token = readBearerToken(req);
    if (!token || token !== room.hostToken) {
      res.status(403).json({ error: 'Sadece odayı kuran öğretmen testi başlatabilir.' });
      return;
    }
    if (room.status !== 'lobby') {
      res.json({ room: toPublicRoom(room) });
      return;
    }

    const nowMs = Date.now();
    room.status = 'active';
    room.startedAt = new Date(nowMs).toISOString();
    room.endsAt = new Date(nowMs + room.totalDurationSeconds * 1000).toISOString();

    scheduleAutoFinish(room);
    schedulePersist();
    broadcastRoom(room);

    res.json({ room: toPublicRoom(room) });
  });

  app.post('/api/rooms/:code/progress', (req, res) => {
    const code = normalizeCode(req.params.code);
    if (!code) {
      res.status(400).json({ error: 'Geçersiz oda kodu.' });
      return;
    }
    const room = rooms.get(code);
    if (!room) {
      res.status(404).json({ error: 'Oda bulunamadı.' });
      return;
    }
    checkAutoExpiry(room);
    if (room.status !== 'active') {
      res.json({ room: toPublicRoom(room) });
      return;
    }

    const token = readBearerToken(req);
    const body = req.body as Record<string, unknown>;
    const participantId = typeof body.participantId === 'string' ? body.participantId : '';
    const participant = room.participants.find(
      (p) => p.id === participantId && p.token === token
    );
    if (!participant) {
      res.status(403).json({ error: 'Katılımcı doğrulaması başarısız.' });
      return;
    }
    if (!participant.finished) {
      const cleanAnswers = sanitizeAnswers(body.answers, room.questionIds);
      participant.draftAnswers = cleanAnswers;
      participant.answeredCount = Object.keys(cleanAnswers).length;
      schedulePersist();
      broadcastRoom(room);
    }

    res.json({ ok: true });
  });

  app.post('/api/rooms/:code/submit', (req, res) => {
    const code = normalizeCode(req.params.code);
    if (!code) {
      res.status(400).json({ error: 'Geçersiz oda kodu.' });
      return;
    }
    const room = rooms.get(code);
    if (!room) {
      res.status(404).json({ error: 'Oda bulunamadı.' });
      return;
    }
    checkAutoExpiry(room);

    const token = readBearerToken(req);
    const body = req.body as Record<string, unknown>;
    const participantId = typeof body.participantId === 'string' ? body.participantId : '';
    const participant = room.participants.find(
      (p) => p.id === participantId && p.token === token
    );
    if (!participant) {
      res.status(403).json({ error: 'Katılımcı doğrulaması başarısız.' });
      return;
    }

    if (!participant.finished && room.status === 'active') {
      const cleanAnswers = sanitizeAnswers(body.answers, room.questionIds);
      const startedMs = room.startedAt ? new Date(room.startedAt).getTime() : Date.now();
      const serverElapsed = Math.max(1, Math.round((Date.now() - startedMs) / 1000));
      const clientElapsed = Number(body.elapsedSeconds);
      const elapsedSeconds =
        Number.isFinite(clientElapsed) && clientElapsed > 0
          ? Math.min(serverElapsed + 3, clientElapsed)
          : serverElapsed;

      const scored = scoreAnswers(room, cleanAnswers, elapsedSeconds);
      participant.draftAnswers = cleanAnswers;
      participant.answeredCount = Object.keys(cleanAnswers).length;
      participant.correctCount = scored.correctCount;
      participant.wrongCount = scored.wrongCount;
      participant.blankCount = scored.blankCount;
      participant.netScore = scored.netScore;
      participant.accuracyPct = scored.accuracyPct;
      participant.elapsedSeconds = scored.elapsedSeconds;
      participant.finished = true;
      participant.finishedAt = new Date().toISOString();

      schedulePersist();
      broadcastRoom(room);
    }

    res.json({ room: toPublicRoom(room) });
  });

  app.post('/api/rooms/:code/finish', (req, res) => {
    const code = normalizeCode(req.params.code);
    if (!code) {
      res.status(400).json({ error: 'Geçersiz oda kodu.' });
      return;
    }
    const room = rooms.get(code);
    if (!room) {
      res.status(404).json({ error: 'Oda bulunamadı.' });
      return;
    }
    const token = readBearerToken(req);
    if (!token || token !== room.hostToken) {
      res.status(403).json({ error: 'Sadece odayı kuran öğretmen testi bitirebilir.' });
      return;
    }

    finalizeRoom(room);
    res.json({ room: toPublicRoom(room) });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir, { dotfiles: 'allow' }));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/') || req.path.startsWith('/ws')) {
        next();
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const server = http.createServer(app);
  const wss = new WebSocketServer({ server, path: '/ws' });

  wss.on('connection', (ws, req) => {
    let subscribedCode: string | null = null;
    try {
      const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
      const codeParam = url.searchParams.get('code') || '';
      subscribedCode = normalizeCode(codeParam);
    } catch {
      subscribedCode = null;
    }

    if (!subscribedCode) {
      ws.close(1008, 'Missing room code');
      return;
    }

    let set = roomSockets.get(subscribedCode);
    if (!set) {
      set = new Set<WebSocket>();
      roomSockets.set(subscribedCode, set);
    }
    set.add(ws);

    const room = rooms.get(subscribedCode);
    if (room) {
      checkAutoExpiry(room);
      ws.send(JSON.stringify({ type: 'room:state', room: toPublicRoom(room) }));
    } else {
      ws.send(JSON.stringify({ type: 'room:not-found', code: subscribedCode }));
    }

    ws.on('close', () => {
      if (!subscribedCode) return;
      const roomSet = roomSockets.get(subscribedCode);
      if (roomSet) {
        roomSet.delete(ws);
        if (roomSet.size === 0) {
          roomSockets.delete(subscribedCode);
        }
      }
    });
  });

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
