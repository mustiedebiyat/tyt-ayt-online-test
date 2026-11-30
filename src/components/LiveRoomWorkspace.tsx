import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpenCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  Crown,
  Link2,
  Medal,
  Play,
  Sparkles,
  StopCircle,
  Trophy,
  Users,
} from 'lucide-react';
import type { Question } from '../types/quiz';
import { DIFFICULTY_LABELS, OPTION_LETTERS } from '../types/quiz';
import type {
  LiveParticipantView,
  LiveRoomCredentials,
  LiveRoomPublicState,
} from '../types/liveQuiz';
import { findQuestionById } from '../data/topics';
import { formatDuration } from '../utils/storage';
import { LiveAvatarBadge } from './LiveAvatarBadge';

interface LiveRoomWorkspaceProps {
  room: LiveRoomPublicState;
  credentials: LiveRoomCredentials | null;
  myAnswers?: Record<string, number>;
  onStartRoom: () => Promise<void>;
  onFinishRoom: () => Promise<void>;
  onLeaveRoom: () => void;
  onEnterActiveQuiz: () => void;
}

export const LiveRoomWorkspace: React.FC<LiveRoomWorkspaceProps> = ({
  room,
  credentials,
  myAnswers,
  onStartRoom,
  onFinishRoom,
  onLeaveRoom,
  onEnterActiveQuiz,
}) => {
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    if (room.status !== 'active') return;
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [room.status]);

  const isHost = credentials?.role === 'host';
  const myParticipant = useMemo(
    () =>
      credentials?.participantId
        ? room.participants.find((p) => p.id === credentials.participantId) ?? null
        : null,
    [room.participants, credentials?.participantId]
  );

  const remainingSeconds = useMemo(() => {
    if (room.status !== 'active' || !room.endsAt) {
      return room.totalDurationSeconds;
    }
    const diff = Math.floor((new Date(room.endsAt).getTime() - nowMs) / 1000);
    return Math.max(0, diff);
  }, [room.status, room.endsAt, room.totalDurationSeconds, nowMs]);

  const finishedParticipants = useMemo(
    () => room.participants.filter((p) => p.finished),
    [room.participants]
  );

  const activeParticipants = useMemo(
    () => room.participants.filter((p) => !p.finished),
    [room.participants]
  );

  const podiumFirst = finishedParticipants.find((p) => p.rank === 1) ?? null;
  const podiumSecond = finishedParticipants.find((p) => p.rank === 2) ?? null;
  const podiumThird = finishedParticipants.find((p) => p.rank === 3) ?? null;

  const specialHonorsList = useMemo(
    () => finishedParticipants.filter((p) => Boolean(p.specialHonor)),
    [finishedParticipants]
  );

  const resolvedQuestions = useMemo(() => {
    return room.questionIds
      .map((id) => findQuestionById(id)?.question)
      .filter((q): q is Question => Boolean(q));
  }, [room.questionIds]);

  const copyRoomCode = async () => {
    try {
      await navigator.clipboard.writeText(room.code);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const copyShareLink = async () => {
    try {
      const url = `${window.location.origin}/?oda=${encodeURIComponent(room.code)}`;
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleHostStart = async () => {
    setActionError(null);
    setActionLoading(true);
    try {
      await onStartRoom();
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : 'Test başlatılamadı.'
      );
    } finally {
      setActionLoading(false);
    }
  };

  const handleHostFinish = async () => {
    setActionError(null);
    setActionLoading(true);
    try {
      await onFinishRoom();
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : 'Test sonlandırılamadı.'
      );
    } finally {
      setActionLoading(false);
    }
  };

  const renderPodiumCard = (
    participant: LiveParticipantView | null,
    place: 1 | 2 | 3
  ) => {
    const styles =
      place === 1
        ? {
            box: 'bg-gradient-to-b from-[#FFF9E6] to-[#FEF3C7] border-[#E8C563]',
            badgeBg: 'bg-[#B45309] text-white',
            titleColor: 'text-[#78350F]',
            awardName: '1.lik Ödülü: Altın Kalem Kupası',
            placeLabel: '1. Sıra · Sınıf Şampiyonu',
            icon: <Crown className="w-6 h-6" />,
            orderClass: 'order-1 sm:order-2 sm:-translate-y-2',
          }
        : place === 2
          ? {
              box: 'bg-gradient-to-b from-[#F8FAFC] to-[#EEF2F6] border-[#CBD5E1]',
              badgeBg: 'bg-[#475569] text-white',
              titleColor: 'text-slate-900',
              awardName: '2.lik Ödülü: Gümüş Divit Madalyası',
              placeLabel: '2. Sıra · Usta Okur',
              icon: <Medal className="w-6 h-6" />,
              orderClass: 'order-2 sm:order-1',
            }
          : {
              box: 'bg-gradient-to-b from-[#FFF7ED] to-[#FFEDD5] border-[#F3BA83]',
              badgeBg: 'bg-[#C2591D] text-white',
              titleColor: 'text-[#7C2D12]',
              awardName: '3.lük Ödülü: Bronz Mürekkep Rozeti',
              placeLabel: '3. Sıra · Azimli Kalem',
              icon: <Award className="w-6 h-6" />,
              orderClass: 'order-3',
            };

    if (!participant) {
      return (
        <div
          className={`rounded-2xl border p-5 flex flex-col items-center justify-center text-center min-h-[210px] ${styles.box} opacity-75 ${styles.orderClass}`}
        >
          <span
            className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 ${styles.badgeBg}`}
          >
            {styles.icon}
          </span>
          <p className="text-xs font-semibold text-slate-600">{styles.placeLabel}</p>
          <p className="text-xs text-slate-500 mt-1">Katılımcı bekleniyor</p>
        </div>
      );
    }

    const isMe = participant.id === credentials?.participantId;

    return (
      <article
        className={`rounded-2xl border p-5 flex flex-col items-center text-center justify-between gap-3 ${styles.box} ${styles.orderClass}`}
      >
        <div className="flex flex-col items-center gap-2">
          <span
            className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-xs ${styles.badgeBg}`}
          >
            {styles.icon}
          </span>
          <p className={`text-xs font-bold ${styles.titleColor}`}>
            {styles.placeLabel}
          </p>
        </div>

        <div className="flex flex-col items-center gap-2">
          <LiveAvatarBadge avatarId={participant.avatarId} size="lg" />
          <div>
            <h3 className="font-display text-lg font-bold text-slate-900">
              {participant.name}
              {isMe ? ' (Sen)' : ''}
            </h3>
            <p className={`text-xs font-semibold mt-0.5 ${styles.titleColor}`}>
              {styles.awardName}
            </p>
          </div>
        </div>

        <div className="w-full pt-3 border-t border-black/10 grid grid-cols-3 gap-2 text-xs tabular-nums">
          <div>
            <p className="text-slate-600">Net</p>
            <p className="font-mono font-bold text-base text-slate-900">
              {participant.netScore}
            </p>
          </div>
          <div>
            <p className="text-slate-600">Doğru</p>
            <p className="font-mono font-bold text-base text-emerald-800">
              {participant.correctCount}/{room.questionCount}
            </p>
          </div>
          <div>
            <p className="text-slate-600">Süre</p>
            <p className="font-mono font-bold text-base text-slate-900">
              {formatDuration(participant.elapsedSeconds)}
            </p>
          </div>
        </div>
      </article>
    );
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Top Room Header */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div>
            <p className="text-xs font-medium text-slate-500">
              {room.exam === 'TYT' ? 'TYT Türkçe' : 'AYT Edebiyat'} ·{' '}
              {DIFFICULTY_LABELS[room.difficulty]} · {room.questionCount} Soru ·{' '}
              Kurucu: {room.hostName}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              {room.topicTitle}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {room.status === 'active' && (
              <div className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#EEF4FA] border border-[#D4E2F0] rounded-xl text-sm font-mono font-bold text-[#2C4A70] tabular-nums">
                <Clock className="w-4 h-4" />
                {formatDuration(remainingSeconds)}
              </div>
            )}

            <button
              type="button"
              onClick={onLeaveRoom}
              className="px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors whitespace-nowrap"
            >
              Odadan Çık
            </button>
          </div>
        </div>

        {/* Shareable Room Code Strip */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-[#F7F8FA] border border-slate-200 rounded-xl p-4 sm:p-5">
          <div className="flex flex-wrap items-center gap-4">
            <div>
              <p className="text-xs font-medium text-slate-500">Oda Kodu</p>
              <p className="font-mono text-3xl sm:text-4xl font-bold tracking-[0.2em] text-[#4B2E6B] tabular-nums">
                {room.code}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={copyRoomCode}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap"
              >
                {copiedCode ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    Kopyalandı
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Kodu Kopyala
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={copyShareLink}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#2C4A70] bg-[#EEF4FA] border border-[#D4E2F0] hover:bg-[#E1ECF8] rounded-lg transition-colors whitespace-nowrap"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    Bağlantı Kopyalandı
                  </>
                ) : (
                  <>
                    <Link2 className="w-3.5 h-3.5" />
                    Katılım Linkini Kopyala
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-5 text-xs sm:text-sm text-slate-600 tabular-nums">
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
              <Users className="w-4 h-4 text-[#4B2E6B]" />
              {room.participants.length} Katılımcı
            </span>
            {room.status !== 'lobby' && (
              <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                <CheckCircle2 className="w-4 h-4" />
                {finishedParticipants.length} Tamamladı
              </span>
            )}
          </div>
        </div>

        {actionError && (
          <p
            role="alert"
            className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5"
          >
            {actionError}
          </p>
        )}

        {/* Host / Student Controls */}
        {room.status === 'lobby' && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
            {isHost ? (
              <>
                <p className="text-sm text-slate-600">
                  Öğrenciler kodu girip odaya katıldıkça aşağıda görünür. Hazır olduğunuzda tüm sınıf için testi başlatın.
                </p>
                <button
                  type="button"
                  onClick={handleHostStart}
                  disabled={actionLoading}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  <Play className="w-4 h-4" />
                  {actionLoading ? 'Başlatılıyor...' : 'Testi Şimdi Başlat'}
                </button>
              </>
            ) : (
              <div className="w-full p-4 bg-[#F4EEF9] border border-[#E2D4EF] rounded-xl flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-[#3F235C]">
                    Bekleme Odasındasın — Test Başlamak Üzere
                  </p>
                  <p className="text-xs text-[#5B3A7A] mt-0.5">
                    {room.hostName} testi başlattığında sorular otomatik olarak ekranına gelecek.
                  </p>
                </div>
                <span className="text-xs font-mono font-semibold text-[#4B2E6B] whitespace-nowrap">
                  Hazır
                </span>
              </div>
            )}
          </div>
        )}

        {room.status === 'active' && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
            {myParticipant && !myParticipant.finished ? (
              <>
                <p className="text-sm font-medium text-slate-700">
                  Test şu an devam ediyor! Soruları çözmek için test ekranına geçebilirsin.
                </p>
                <button
                  type="button"
                  onClick={onEnterActiveQuiz}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#4B2E6B] hover:bg-[#3A2254] rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  <Play className="w-4 h-4" />
                  Teste Devam Et
                </button>
              </>
            ) : isHost ? (
              <>
                <p className="text-sm text-slate-600">
                  Öğrenciler testi çözüyor. Süre dolduğunda otomatik biter ya da istediğiniz an sonuçları açıklayabilirsiniz.
                </p>
                <button
                  type="button"
                  onClick={handleHostFinish}
                  disabled={actionLoading}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#C2591D] hover:bg-[#A64814] disabled:opacity-60 rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  <StopCircle className="w-4 h-4" />
                  {actionLoading
                    ? 'Sonlandırılıyor...'
                    : 'Testi Bitir ve Ödül Kürsüsünü Aç'}
                </button>
              </>
            ) : (
              <div className="w-full p-4 bg-[#EEF6F1] border border-[#D3E6DA] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-emerald-950">
                    Cevapların Kaydedildi! Diğer Katılımcılar Bekleniyor
                  </p>
                  <p className="text-xs text-emerald-800 mt-0.5">
                    Sınıf arkadaşların tamamladıkça aşağıdaki sıralama ve ödül kürsüsü canlı güncellenir.
                  </p>
                </div>
                {myParticipant && (
                  <span className="font-mono text-sm font-bold text-emerald-900 tabular-nums whitespace-nowrap">
                    {myParticipant.netScore} Net · {myParticipant.rank}. Sıradasın
                  </span>
                )}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Lobby Roster */}
      {room.status === 'lobby' && (
        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Odaya Katılanlar ({room.participants.length})
            </h2>
            <span className="text-xs text-slate-500">Canlı Liste</span>
          </div>

          {room.participants.length === 0 ? (
            <div className="py-10 text-center space-y-1.5">
              <p className="text-sm font-semibold text-slate-800">
                Henüz katılımcı giriş yapmadı.
              </p>
              <p className="text-xs text-slate-500">
                Yukarıdaki <span className="font-mono font-bold text-slate-700">{room.code}</span> kodunu veya katılım linkini öğrencilerinle paylaşabilirsin.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {room.participants.map((p) => {
                const isMe = p.id === credentials?.participantId;
                return (
                  <div
                    key={p.id}
                    className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 ${
                      isMe
                        ? 'bg-[#F4EEF9] border-[#CFBBE7]'
                        : 'bg-slate-50/70 border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <LiveAvatarBadge avatarId={p.avatarId} size="md" />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-900 truncate">
                          {p.name}
                          {isMe ? ' (Sen)' : ''}
                        </p>
                        <p className="text-xs text-slate-500">
                          {p.isHost ? 'Kurucu · Katılımcı' : 'Hazır'}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Active Live Progress Board (for Host or Early Finishers) */}
      {room.status === 'active' && (
        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Canlı Sınıf İlerlemesi
            </h2>
            <p className="text-xs text-slate-500 tabular-nums">
              {finishedParticipants.length} Tamamladı · {activeParticipants.length} Çözüyor
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {room.participants.map((p) => {
              const pct =
                room.questionCount > 0
                  ? Math.round((p.answeredCount / room.questionCount) * 100)
                  : 0;
              const isMe = p.id === credentials?.participantId;
              return (
                <div
                  key={p.id}
                  className={`p-4 rounded-xl border space-y-2.5 ${
                    p.finished
                      ? 'bg-[#EEF6F1] border-[#CBE2D5]'
                      : isMe
                        ? 'bg-[#F4EEF9] border-[#CFBBE7]'
                        : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <LiveAvatarBadge avatarId={p.avatarId} size="sm" />
                      <span className="text-sm font-bold text-slate-900 truncate">
                        {p.name}
                        {isMe ? ' (Sen)' : ''}
                      </span>
                    </div>
                    {p.finished ? (
                      <span className="font-mono text-xs font-bold text-emerald-800 tabular-nums shrink-0">
                        {p.rank}. · {p.netScore} Net
                      </span>
                    ) : (
                      <span className="font-mono text-xs text-slate-600 tabular-nums shrink-0">
                        {p.answeredCount}/{room.questionCount}
                      </span>
                    )}
                  </div>

                  <div className="h-1.5 w-full bg-white/80 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        p.finished ? 'bg-emerald-600' : 'bg-[#4B2E6B]'
                      }`}
                      style={{ width: `${p.finished ? 100 : pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Podium & Full Leaderboard (Shown when finished, OR live as participants finish!) */}
      {(room.status === 'finished' || finishedParticipants.length > 0) && (
        <>
          <section
            aria-labelledby="odul-kursusu-heading"
            className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#FEF3C7] border border-[#E8C563] text-[#B45309] flex items-center justify-center shrink-0">
                  <Trophy className="w-5 h-5" />
                </span>
                <div>
                  <h2
                    id="odul-kursusu-heading"
                    className="font-display text-xl font-bold text-slate-900"
                  >
                    {room.status === 'finished'
                      ? 'Ödül Kürsüsü — İlk 3 Şampiyon'
                      : 'Anlık Ödül Kürsüsü (Canlı)'}
                  </h2>
                  <p className="text-xs text-slate-500">
                    Sıralama ölçütü: Net Puan · Doğru Sayısı · Bitirme Süresi
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end pt-2">
              {renderPodiumCard(podiumFirst, 1)}
              {renderPodiumCard(podiumSecond, 2)}
              {renderPodiumCard(podiumThird, 3)}
            </div>

            {specialHonorsList.length > 0 && (
              <div className="pt-4 border-t border-slate-100 space-y-2.5">
                <p className="text-xs font-semibold text-slate-600 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#C2591D]" />
                  Özel Sınıf Ödülleri
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {specialHonorsList.map((p) => (
                    <div
                      key={`honor-${p.id}`}
                      className="px-3.5 py-2.5 bg-[#FDF7F2] border border-[#EBD5C5] rounded-xl flex items-center justify-between gap-2 text-xs"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <LiveAvatarBadge avatarId={p.avatarId} size="sm" />
                        <span className="font-bold text-slate-900 truncate">
                          {p.name}
                        </span>
                      </div>
                      <span className="font-semibold text-[#9E4918] shrink-0">
                        {p.specialHonor}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* Complete Ranking Table of All Participants */}
          <section
            aria-labelledby="tam-siralama-heading"
            className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
          >
            <div className="px-6 py-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2
                  id="tam-siralama-heading"
                  className="font-display text-xl font-bold text-slate-900"
                >
                  Tüm Katılımcıların Başarı Sıralaması
                </h2>
                <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                  Toplam {room.participants.length} katılımcı
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                    <th className="py-3 px-6">Sıra</th>
                    <th className="py-3 px-4">Katılımcı</th>
                    <th className="py-3 px-4">Doğru / Yanlış / Boş</th>
                    <th className="py-3 px-4">Başarı</th>
                    <th className="py-3 px-4">Süre</th>
                    <th className="py-3 px-4">Net Puan</th>
                    <th className="py-3 px-6 text-right">Ödül / Durum</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {room.participants.map((p) => {
                    const isMe = p.id === credentials?.participantId;
                    return (
                      <tr
                        key={p.id}
                        className={
                          isMe
                            ? 'bg-[#F4EEF9]/65 font-medium'
                            : 'hover:bg-slate-50/70'
                        }
                      >
                        <td className="py-3.5 px-6 font-mono font-bold text-slate-900 tabular-nums">
                          {p.rank !== null ? `${p.rank}.` : '—'}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-2.5">
                            <LiveAvatarBadge avatarId={p.avatarId} size="sm" />
                            <span className="font-semibold text-slate-900">
                              {p.name}
                              {isMe ? ' (Sen)' : ''}
                            </span>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 font-mono tabular-nums text-slate-700">
                          {p.finished
                            ? `${p.correctCount}D · ${p.wrongCount}Y · ${p.blankCount}B`
                            : `${p.answeredCount}/${room.questionCount} soru`}
                        </td>
                        <td className="py-3.5 px-4 font-mono tabular-nums text-slate-700">
                          {p.finished ? `%${p.accuracyPct}` : '—'}
                        </td>
                        <td className="py-3.5 px-4 font-mono tabular-nums text-slate-600">
                          {p.finished ? formatDuration(p.elapsedSeconds) : 'Çözüyor'}
                        </td>
                        <td className="py-3.5 px-4 font-mono font-bold text-[#2C4A70] tabular-nums">
                          {p.finished ? p.netScore : '—'}
                        </td>
                        <td className="py-3.5 px-6 text-right text-xs">
                          {p.awardTitle ? (
                            <span className="font-semibold text-[#9E4918]">
                              {p.awardTitle}
                            </span>
                          ) : p.specialHonor ? (
                            <span className="font-semibold text-[#4B2E6B]">
                              {p.specialHonor}
                            </span>
                          ) : p.finished ? (
                            <span className="text-slate-500">Katılım Sertifikası</span>
                          ) : (
                            <span className="text-slate-400">Devam ediyor</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}

      {/* Question Review (Available once room is finished or user finished) */}
      {(room.status === 'finished' || myParticipant?.finished) &&
        resolvedQuestions.length > 0 && (
          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <BookOpenCheck className="w-5 h-5 text-[#2C4A70]" />
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    Test Soruları ve Çözüm Anahtarı
                  </h2>
                  <p className="text-xs text-slate-500">
                    Tüm sınıfın birlikte çözdüğü {resolvedQuestions.length} sorunun doğru yanıtları ve çözümleri
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSolutionsOpen((o) => !o)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 hover:bg-slate-100 rounded-lg whitespace-nowrap"
              >
                {solutionsOpen ? (
                  <>
                    <ChevronUp className="w-4 h-4" />
                    Çözümleri Gizle
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-4 h-4" />
                    Çözümleri Göster
                  </>
                )}
              </button>
            </div>

            {solutionsOpen && (
              <div className="space-y-4 pt-2 border-t border-slate-100">
                {resolvedQuestions.map((q, idx) => {
                  const userAns = myAnswers?.[q.id];
                  return (
                    <article
                      key={q.id}
                      className="p-5 bg-slate-50/70 border border-slate-200 rounded-xl space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                        <span className="font-mono font-semibold text-slate-700 tabular-nums">
                          Soru {String(idx + 1).padStart(2, '0')} · {DIFFICULTY_LABELS[q.difficulty]}
                        </span>
                        {userAns !== undefined && (
                          <span
                            className={`font-semibold ${
                              userAns === q.correctIndex
                                ? 'text-emerald-700'
                                : 'text-red-700'
                            }`}
                          >
                            Senin Seçimin: {OPTION_LETTERS[userAns]}
                          </span>
                        )}
                      </div>

                      <p className="text-sm font-medium text-slate-900 leading-relaxed">
                        {q.stem}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        {q.options.map((opt, oIdx) => {
                          const isCorrect = oIdx === q.correctIndex;
                          const isMine = oIdx === userAns;
                          return (
                            <div
                              key={OPTION_LETTERS[oIdx]}
                              className={`px-3 py-2 rounded-lg border ${
                                isCorrect
                                  ? 'bg-emerald-50 border-emerald-400 text-emerald-950 font-semibold'
                                  : isMine
                                    ? 'bg-red-50 border-red-300 text-red-950'
                                    : 'bg-white border-slate-200 text-slate-700'
                              }`}
                            >
                              <span className="font-mono mr-1.5">
                                {OPTION_LETTERS[oIdx]})
                              </span>
                              {opt}
                            </div>
                          );
                        })}
                      </div>

                      <div className="p-3 bg-white border border-slate-200 rounded-lg text-xs text-slate-700 leading-relaxed">
                        <span className="font-semibold text-slate-900">Çözüm: </span>
                        {q.explanation}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        )}
    </main>
  );
};
