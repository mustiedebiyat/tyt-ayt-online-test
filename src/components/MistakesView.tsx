import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import type {
  ExamCategory,
  MistakePracticeMode,
  Question,
  Topic,
  WrongQuestionRecord,
} from '../types/quiz';
import { DIFFICULTY_LABELS, OPTION_LETTERS } from '../types/quiz';
import { findQuestionById } from '../data/topics';
import {
  getMistakePriorityInfo,
  sortWrongQuestionsByPriority,
} from '../utils/storage';

type ExamFilter = 'ALL' | ExamCategory;
type PriorityFilter = 'all' | 'due' | 'critical';

interface ResolvedMistakeItem {
  record: WrongQuestionRecord;
  topic: Topic;
  question: Question;
  priority: ReturnType<typeof getMistakePriorityInfo>;
}

interface MistakesViewProps {
  wrongQuestions: WrongQuestionRecord[];
  masteredCount: number;
  onStartMistakeSession: (
    questions: Question[],
    mode: MistakePracticeMode,
    recordsByQuestionId: Record<string, WrongQuestionRecord>,
    sessionTitle: string
  ) => void;
  onRemoveWrongQuestion: (questionId: string) => void;
  onBackHome: () => void;
  onBrowseTopics: () => void;
}

export const MistakesView: React.FC<MistakesViewProps> = ({
  wrongQuestions,
  masteredCount,
  onStartMistakeSession,
  onRemoveWrongQuestion,
  onBackHome,
  onBrowseTopics,
}) => {
  const [examFilter, setExamFilter] = useState<ExamFilter>('ALL');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('ALL');
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>('all');
  const [practiceMode, setPracticeMode] = useState<MistakePracticeMode>('learn');
  const [selectedLimit, setSelectedLimit] = useState<number>(10);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const resolvedAll = useMemo<ResolvedMistakeItem[]>(() => {
    const nowMs = Date.now();
    return sortWrongQuestionsByPriority(wrongQuestions)
      .map((record) => {
        const found = findQuestionById(record.questionId);
        if (!found) return null;
        return {
          record,
          topic: found.topic,
          question: found.question,
          priority: getMistakePriorityInfo(record, nowMs),
        };
      })
      .filter((item): item is ResolvedMistakeItem => item !== null);
  }, [wrongQuestions]);

  const summaryStats = useMemo(() => {
    const dueOrCriticalCount = resolvedAll.filter(
      (item) => item.priority.isDueForReview
    ).length;
    const criticalCount = resolvedAll.filter(
      (item) => item.priority.isCritical
    ).length;

    const topicCounts = new Map<string, { title: string; count: number }>();
    for (const item of resolvedAll) {
      const prev = topicCounts.get(item.topic.id);
      topicCounts.set(item.topic.id, {
        title: item.topic.title,
        count: (prev?.count ?? 0) + 1,
      });
    }

    let topTopicTitle = '—';
    let topTopicCount = 0;
    for (const entry of topicCounts.values()) {
      if (entry.count > topTopicCount) {
        topTopicTitle = entry.title;
        topTopicCount = entry.count;
      }
    }

    return {
      total: resolvedAll.length,
      dueOrCriticalCount,
      criticalCount,
      topTopicLabel:
        topTopicCount > 0 ? `${topTopicTitle} (${topTopicCount})` : 'Yok',
    };
  }, [resolvedAll]);

  const availableTopics = useMemo(() => {
    const map = new Map<string, { id: string; title: string; exam: ExamCategory; count: number }>();
    for (const item of resolvedAll) {
      if (examFilter !== 'ALL' && item.topic.exam !== examFilter) continue;
      const prev = map.get(item.topic.id);
      map.set(item.topic.id, {
        id: item.topic.id,
        title: item.topic.title,
        exam: item.topic.exam,
        count: (prev?.count ?? 0) + 1,
      });
    }
    return Array.from(map.values());
  }, [resolvedAll, examFilter]);

  const effectiveTopicId = availableTopics.some((t) => t.id === selectedTopicId)
    ? selectedTopicId
    : 'ALL';

  const filteredItems = useMemo(() => {
    return resolvedAll.filter((item) => {
      if (examFilter !== 'ALL' && item.topic.exam !== examFilter) return false;
      if (effectiveTopicId !== 'ALL' && item.topic.id !== effectiveTopicId) {
        return false;
      }
      if (priorityFilter === 'due' && !item.priority.isDueForReview) {
        return false;
      }
      if (priorityFilter === 'critical' && !item.priority.isCritical) {
        return false;
      }
      return true;
    });
  }, [resolvedAll, examFilter, effectiveTopicId, priorityFilter]);

  const effectiveCount =
    selectedLimit === 0
      ? filteredItems.length
      : Math.min(selectedLimit, filteredItems.length);

  const countChoices = useMemo(() => {
    const base = [5, 10, 15].filter((n) => n < filteredItems.length);
    return [...base, 0]; // 0 = Tümü
  }, [filteredItems.length]);

  const handleStartFilteredSession = () => {
    if (filteredItems.length === 0) return;
    const chosen = filteredItems.slice(
      0,
      selectedLimit === 0 ? filteredItems.length : Math.min(selectedLimit, filteredItems.length)
    );
    const questions = chosen.map((item) => item.question);
    const recordsByQuestionId: Record<string, WrongQuestionRecord> = {};
    for (const item of chosen) {
      recordsByQuestionId[item.question.id] = item.record;
    }

    const topicName =
      effectiveTopicId !== 'ALL'
        ? availableTopics.find((t) => t.id === effectiveTopicId)?.title
        : examFilter === 'TYT'
          ? 'TYT Türkçe Hataları'
          : examFilter === 'AYT'
            ? 'AYT Edebiyat Hataları'
            : 'Tüm Hatalarım';

    onStartMistakeSession(
      questions,
      practiceMode,
      recordsByQuestionId,
      topicName || 'Hatalarım'
    );
  };

  const handleStartSingleQuestion = (item: ResolvedMistakeItem) => {
    onStartMistakeSession(
      [item.question],
      'learn',
      { [item.question.id]: item.record },
      `${item.topic.title} — Tek Soru Tekrarı`
    );
  };

  const toggleExpand = (questionId: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [questionId]: !prev[questionId],
    }));
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Page Header */}
      <div className="space-y-4">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Ana Sayfaya Dön
        </button>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <p className="text-xs font-medium text-[#B8571E]">
              Akıllı Tekrar ve Hata Defteri
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mt-1">
              Hatalarım
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl leading-relaxed">
              Testlerde yanlış yaptığınız sorular burada öncelik sırasıyla toplanır. İster anında çözümlü öğrenme moduyla ister süreli mini sınavla tekrar çözerek listeden temizleyin.
            </p>
          </div>
        </div>
      </div>

      {/* 4-Column Summary Strip */}
      <section
        aria-label="Hata Özeti"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">Bekleyen Hata</p>
          <p className="mt-1.5 font-mono text-2xl font-bold text-slate-900 tabular-nums">
            {summaryStats.total}
          </p>
        </div>

        <div className="bg-[#FDF7F2] border border-[#EBD5C5] rounded-xl p-5">
          <p className="text-xs font-medium text-[#9E4918]">
            Tekrar Zamanı / Kritik
          </p>
          <p className="mt-1.5 font-mono text-2xl font-bold text-[#9E4918] tabular-nums">
            {summaryStats.dueOrCriticalCount}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">
            En Yoğun Konu
          </p>
          <p className="mt-1.5 text-base font-bold text-slate-900 truncate">
            {summaryStats.topTopicLabel}
          </p>
        </div>

        <div className="bg-[#F2F8F5] border border-[#D4E6DC] rounded-xl p-5">
          <p className="text-xs font-medium text-emerald-800">
            Tekrarla Öğrenilen
          </p>
          <p className="mt-1.5 font-mono text-2xl font-bold text-emerald-800 tabular-nums">
            {masteredCount}
          </p>
        </div>
      </section>

      {resolvedAll.length === 0 ? (
        <section className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto">
            <BookOpenCheck className="w-6 h-6" />
          </div>
          <div className="space-y-1.5 max-w-md mx-auto">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Bekleyen Hatalı Sorunuz Bulunmuyor
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              TYT Türkçe veya AYT Edebiyat testlerinde yanlış yaptığınız sorular otomatik olarak buraya kaydedilir; doğru çözdüğünüz sorular ise listeden düşer.
            </p>
          </div>
          <div className="pt-2">
            <button
              type="button"
              onClick={onBrowseTopics}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#4B2E6B] hover:bg-[#3A2254] rounded-lg transition-colors whitespace-nowrap"
            >
              Konulara Git ve Test Çöz
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      ) : (
        <>
          {/* Study Mode Configuration Panel */}
          <section
            aria-labelledby="calisma-modu-heading"
            className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-100">
              <div>
                <h2
                  id="calisma-modu-heading"
                  className="font-display text-xl font-bold text-slate-900"
                >
                  Özel Tekrar Çalışması Başlat
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Öncelik sırasına göre filtrelenen soruları seçtiğiniz çalışma moduyla tekrar çözün. Doğru yanıtladıklarınız otomatik olarak öğrenildi sayılır.
                </p>
              </div>
              <span className="text-xs font-mono font-semibold text-[#4B2E6B] tabular-nums whitespace-nowrap shrink-0">
                Eşleşen: {filteredItems.length} Soru
              </span>
            </div>

            {/* Filters Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Exam Scope */}
              <div className="space-y-2">
                <span className="block text-xs font-semibold text-slate-700">
                  Sınav Kapsamı
                </span>
                <div
                  role="tablist"
                  aria-label="Sınav kapsamı"
                  className="inline-flex w-full items-center gap-1 p-1 bg-slate-100 rounded-lg"
                >
                  {(
                    [
                      { id: 'ALL', label: 'Tümü' },
                      { id: 'TYT', label: 'TYT Türkçe' },
                      { id: 'AYT', label: 'AYT Edebiyat' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={examFilter === tab.id}
                      onClick={() => setExamFilter(tab.id)}
                      className={`flex-1 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                        examFilter === tab.id
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Topic Select */}
              <div className="space-y-2">
                <label
                  htmlFor="mistake-topic-select"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Konu Filtresi
                </label>
                <select
                  id="mistake-topic-select"
                  value={effectiveTopicId}
                  onChange={(e) => setSelectedTopicId(e.target.value)}
                  className="w-full h-[38px] px-3 text-xs sm:text-sm text-slate-800 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4B2E6B]"
                >
                  <option value="ALL">
                    Tüm Konular ({availableTopics.reduce((s, t) => s + t.count, 0)})
                  </option>
                  {availableTopics.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.exam} · {t.title} ({t.count})
                    </option>
                  ))}
                </select>
              </div>

              {/* Priority Filter */}
              <div className="space-y-2">
                <span className="block text-xs font-semibold text-slate-700">
                  Öncelik Filtresi
                </span>
                <div
                  role="tablist"
                  aria-label="Öncelik filtresi"
                  className="inline-flex w-full items-center gap-1 p-1 bg-slate-100 rounded-lg"
                >
                  {(
                    [
                      { id: 'all', label: 'Tümü' },
                      { id: 'due', label: 'Hatırlatılan' },
                      { id: 'critical', label: 'Kritik (2+)' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={priorityFilter === tab.id}
                      onClick={() => setPriorityFilter(tab.id)}
                      className={`flex-1 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                        priorityFilter === tab.id
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Study Mode Selector */}
            <div className="space-y-2.5">
              <span className="block text-xs font-semibold text-slate-700">
                Çalışma Modu Seçin
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setPracticeMode('learn')}
                  className={`text-left p-4 rounded-xl border transition-colors flex items-start gap-3.5 ${
                    practiceMode === 'learn'
                      ? 'bg-[#F4EEF9] border-[#4B2E6B] text-slate-900'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                      practiceMode === 'learn'
                        ? 'bg-[#4B2E6B] text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    <Sparkles className="w-4 h-4" />
                  </span>
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-slate-900">
                      Öğrenme Modu (Önerilen)
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Süre baskısı olmadan ilerler; seçtiğiniz anda doğru cevabı, çözüm açıklamasını ve önceki yanlış tercihinizi gösterir.
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPracticeMode('exam')}
                  className={`text-left p-4 rounded-xl border transition-colors flex items-start gap-3.5 ${
                    practiceMode === 'exam'
                      ? 'bg-[#FCF3EB] border-[#C2591D] text-slate-900'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                      practiceMode === 'exam'
                        ? 'bg-[#C2591D] text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    <Clock className="w-4 h-4" />
                  </span>
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-slate-900">
                      Hata Sınavı Modu (Süreli)
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Hatalı sorularınızdan soru başı 90 saniye süreli ve optik formlu gerçek bir mini deneme oluşturur.
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {/* Question Count & Launch */}
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-slate-700 mr-1">
                  Soru Sayısı:
                </span>
                {countChoices.map((num) => (
                  <button
                    key={num}
                    type="button"
                    disabled={filteredItems.length === 0}
                    onClick={() => setSelectedLimit(num)}
                    className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-lg border transition-colors whitespace-nowrap tabular-nums ${
                      selectedLimit === num
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {num === 0 ? `Tümü (${filteredItems.length})` : `${num} Soru`}
                  </button>
                ))}
              </div>

              <button
                type="button"
                disabled={effectiveCount === 0}
                onClick={handleStartFilteredSession}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#4B2E6B] hover:bg-[#3A2254] disabled:opacity-40 disabled:pointer-events-none rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4" />
                Çalışmayı Başlat ({effectiveCount} Soru)
              </button>
            </div>
          </section>

          {/* Filtered Wrong Questions List */}
          <section aria-labelledby="hata-listesi-heading" className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2
                id="hata-listesi-heading"
                className="font-display text-xl font-bold text-slate-900"
              >
                Kayıtlı Hatalı Sorular ({filteredItems.length})
              </h2>
              <p className="text-xs text-slate-500">
                Kritik ve tekrar zamanı gelen sorular en üstte sıralanır
              </p>
            </div>

            {filteredItems.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-3">
                <p className="text-sm font-medium text-slate-700">
                  Seçili filtrelere uygun hatalı soru bulunmuyor.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setExamFilter('ALL');
                    setSelectedTopicId('ALL');
                    setPriorityFilter('all');
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Filtreleri Sıfırla
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredItems.map((item) => {
                  const isExpanded = Boolean(expandedIds[item.question.id]);
                  const { record: rec, topic, question, priority } = item;

                  return (
                    <article
                      key={question.id}
                      className="bg-white border border-slate-200 rounded-xl p-5 space-y-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="font-semibold text-slate-800">
                            {topic.exam === 'TYT' ? 'TYT Türkçe' : 'AYT Edebiyat'}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{topic.title}</span>
                          <span aria-hidden="true">·</span>
                          <span>{DIFFICULTY_LABELS[question.difficulty]}</span>
                        </div>

                        <span
                          className={`text-xs font-semibold tabular-nums ${
                            priority.isCritical
                              ? 'text-rose-700'
                              : priority.isDueForReview
                                ? 'text-[#B8571E]'
                                : 'text-slate-600'
                          }`}
                        >
                          {priority.statusLabel}
                        </span>
                      </div>

                      <p className="text-sm sm:text-[15px] leading-relaxed text-slate-900 font-medium max-w-[72ch]">
                        {question.stem}
                      </p>

                      {isExpanded && (
                        <div className="pt-2 space-y-3">
                          <div className="space-y-2">
                            {question.options.map((opt, idx) => {
                              const letter = OPTION_LETTERS[idx];
                              const isCorrectOpt = idx === question.correctIndex;
                              const isPrevWrong = idx === rec.lastSelectedIndex;

                              let rowClass =
                                'bg-white border-slate-200 text-slate-700';
                              if (isCorrectOpt) {
                                rowClass =
                                  'bg-emerald-50 border-emerald-400 text-emerald-950 font-medium';
                              } else if (isPrevWrong) {
                                rowClass =
                                  'bg-red-50 border-red-300 text-red-950';
                              }

                              return (
                                <div
                                  key={letter}
                                  className={`px-3.5 py-2 rounded-lg border text-xs sm:text-sm flex items-start justify-between gap-3 ${rowClass}`}
                                >
                                  <div className="flex items-start gap-2">
                                    <span className="font-mono font-semibold pt-0.5">
                                      {letter})
                                    </span>
                                    <span>{opt}</span>
                                  </div>
                                  {isCorrectOpt && (
                                    <span className="text-xs font-semibold text-emerald-800 shrink-0">
                                      Doğru Cevap
                                    </span>
                                  )}
                                  {isPrevWrong && !isCorrectOpt && (
                                    <span className="text-xs font-semibold text-red-800 shrink-0">
                                      Önceki Seçiminiz
                                    </span>
                                  )}
                                </div>
                              );
                            })}
                          </div>

                          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-xs sm:text-sm text-slate-700 leading-relaxed">
                            <span className="font-semibold text-slate-900">
                              Çözüm:{' '}
                            </span>
                            {question.explanation}
                          </div>
                        </div>
                      )}

                      <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs text-slate-500 tabular-nums">
                          Son hata:{' '}
                          {new Date(rec.lastWrongAt).toLocaleDateString('tr-TR', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric',
                          })}
                        </span>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => toggleExpand(question.id)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
                          >
                            {isExpanded ? (
                              <>
                                <ChevronUp className="w-3.5 h-3.5" />
                                Çözümü Gizle
                              </>
                            ) : (
                              <>
                                <ChevronDown className="w-3.5 h-3.5" />
                                Çözümü Gör
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => handleStartSingleQuestion(item)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#4B2E6B] bg-[#F4EEF9] hover:bg-[#EAE0F3] rounded-lg transition-colors whitespace-nowrap"
                          >
                            <Play className="w-3.5 h-3.5" />
                            Tekrar Çöz
                          </button>

                          <button
                            type="button"
                            onClick={() => onRemoveWrongQuestion(question.id)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors whitespace-nowrap"
                          >
                            <Check className="w-3.5 h-3.5" />
                            Öğrendim
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </>
      )}
    </main>
  );
};
