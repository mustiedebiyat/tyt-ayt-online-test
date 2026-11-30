import type {
  BadgeDefinition,
  BadgeProgress,
  EvaluatedBadge,
  TestAttemptRecord,
  Topic,
} from '../types/quiz';

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'first-step',
    title: 'İlk Adım',
    description: 'Portalda ilk online testinizi başarıyla tamamladınız.',
    criteriaText: 'En az 1 test tamamla',
    category: 'milestone',
    icon: 'award',
  },
  {
    id: 'steady-learner',
    title: 'Azimli Çalışan',
    description: 'Düzenli pratik yaparak 5 farklı test oturumunu tamamladınız.',
    criteriaText: 'Toplam 5 test tamamla',
    category: 'milestone',
    icon: 'flame',
  },
  {
    id: 'marathon-runner',
    title: 'Sınav Maratoncusu',
    description: '15 test barajını aşarak güçlü bir sınav disiplini oluşturdunuz.',
    criteriaText: 'Toplam 15 test tamamla',
    category: 'milestone',
    icon: 'compass',
  },
  {
    id: 'question-hunter',
    title: 'Soru Avcısı',
    description: 'Toplamda 100 veya daha fazla soru çözerek soru pratiğinizi artırdınız.',
    criteriaText: 'Toplam 100 soru çöz',
    category: 'milestone',
    icon: 'book',
  },
  {
    id: 'average-net-steady',
    title: 'İstikrarlı Net Ortalaması',
    description: 'En az 3 test sonunda 6.50 ve üzeri net ortalamasına ulaştınız.',
    criteriaText: '≥ 3 testte 6.50+ ort. net',
    category: 'performance',
    icon: 'trending',
  },
  {
    id: 'average-net-master',
    title: 'Üstün Net Ortalaması',
    description: 'En az 5 test sonunda 8.50 ve üzeri yüksek net ortalaması yakaladınız.',
    criteriaText: '≥ 5 testte 8.50+ ort. net',
    category: 'performance',
    icon: 'crown',
  },
  {
    id: 'high-net',
    title: 'Yüksek Net Ustası',
    description: 'En az 10 soruluk bir testte %85 ve üzeri net başarısı gösterdiniz.',
    criteriaText: 'En az 10 soruda ≥ %85 net',
    category: 'performance',
    icon: 'target',
  },
  {
    id: 'perfect-score',
    title: 'Tam İsabet',
    description: 'En az 10 soruluk bir testi sıfır hata ve sıfır boşla tamamladınız.',
    criteriaText: 'En az 10 soruda %100 doğru',
    category: 'performance',
    icon: 'trophy',
  },
  {
    id: 'hard-conqueror',
    title: 'Zor Seviye Fatihi',
    description: 'Zor seviye bir testte yüksek net çıkararak üst düzey hakimiyet kanıtladınız.',
    criteriaText: 'Zor testte (≥10 soru) ≥ 7.50 net',
    category: 'performance',
    icon: 'shield',
  },
  {
    id: 'speed-master',
    title: 'Zamanla Yarışan',
    description: 'Zamanlayıcı açıkken süreyi aşmadan %80 üzeri başarı elde ettiniz.',
    criteriaText: 'Süreli testte (≥10 soru) ≥ %80 net',
    category: 'performance',
    icon: 'clock',
  },
  {
    id: 'tyt-explorer',
    title: 'TYT Türkçe Yetkinliği',
    description: 'Tüm TYT Türkçe konularında en az bir zorluk seviyesini tamamladınız.',
    criteriaText: 'Tüm TYT Türkçe konularında test çöz',
    category: 'mastery',
    icon: 'zap',
  },
  {
    id: 'ayt-scholar',
    title: 'AYT Edebiyat Yetkinliği',
    description: 'Tüm AYT Edebiyat konularında en az bir zorluk seviyesini tamamladınız.',
    criteriaText: 'Tüm AYT Edebiyat konularında test çöz',
    category: 'mastery',
    icon: 'star',
  },
];

function findFirstMatchDate(
  attemptsAsc: TestAttemptRecord[],
  predicate: (a: TestAttemptRecord) => boolean
): string | undefined {
  const match = attemptsAsc.find(predicate);
  return match?.completedAt;
}

function makeProgress(current: number, target: number, unit: string): BadgeProgress {
  const safeTarget = Math.max(1, target);
  const clamped = Math.min(Math.max(0, current), safeTarget);
  return {
    current: Number(clamped.toFixed(2)),
    target: safeTarget,
    unit,
    percentage: Math.min(100, Math.round((clamped / safeTarget) * 100)),
  };
}

export function evaluateBadges(
  topics: Topic[],
  attempts: TestAttemptRecord[]
): EvaluatedBadge[] {
  // Sort ascending chronologically so earnedAt captures the first time the badge was unlocked
  const asc = [...attempts].sort(
    (a, b) => new Date(a.completedAt).getTime() - new Date(b.completedAt).getTime()
  );

  const tytTopicIds = topics.filter((t) => t.exam === 'TYT').map((t) => t.id);
  const aytTopicIds = topics.filter((t) => t.exam === 'AYT').map((t) => t.id);

  // Cumulative trackers
  let runningQuestions = 0;
  let runningNetSum = 0;
  let runningCount = 0;
  let questionHunterDate: string | undefined;
  let avgSteadyDate: string | undefined;
  let avgMasterDate: string | undefined;
  const seenTyt = new Set<string>();
  const seenAyt = new Set<string>();
  let tytExplorerDate: string | undefined;
  let aytScholarDate: string | undefined;

  for (const att of asc) {
    runningCount += 1;
    runningQuestions += att.questionCount;
    runningNetSum += att.netScore;
    const runningAvg = runningNetSum / runningCount;

    if (!questionHunterDate && runningQuestions >= 100) {
      questionHunterDate = att.completedAt;
    }

    if (!avgSteadyDate && runningCount >= 3 && runningAvg >= 6.5) {
      avgSteadyDate = att.completedAt;
    }

    if (!avgMasterDate && runningCount >= 5 && runningAvg >= 8.5) {
      avgMasterDate = att.completedAt;
    }

    if (att.exam === 'TYT') {
      seenTyt.add(att.topicId);
      if (
        !tytExplorerDate &&
        tytTopicIds.length > 0 &&
        tytTopicIds.every((id) => seenTyt.has(id))
      ) {
        tytExplorerDate = att.completedAt;
      }
    }

    if (att.exam === 'AYT') {
      seenAyt.add(att.topicId);
      if (
        !aytScholarDate &&
        aytTopicIds.length > 0 &&
        aytTopicIds.every((id) => seenAyt.has(id))
      ) {
        aytScholarDate = att.completedAt;
      }
    }
  }

  const totalTests = asc.length;
  const currentAvgNet = totalTests > 0 ? runningNetSum / totalTests : 0;

  return BADGE_DEFINITIONS.map((def) => {
    let earnedAt: string | undefined;
    let progress: BadgeProgress | undefined;

    switch (def.id) {
      case 'first-step':
        earnedAt = asc[0]?.completedAt;
        progress = makeProgress(totalTests, 1, 'test');
        break;
      case 'steady-learner':
        earnedAt = asc[4]?.completedAt;
        progress = makeProgress(totalTests, 5, 'test');
        break;
      case 'marathon-runner':
        earnedAt = asc[14]?.completedAt;
        progress = makeProgress(totalTests, 15, 'test');
        break;
      case 'question-hunter':
        earnedAt = questionHunterDate;
        progress = makeProgress(runningQuestions, 100, 'soru');
        break;
      case 'average-net-steady':
        earnedAt = avgSteadyDate;
        progress = makeProgress(
          avgSteadyDate ? 6.5 : totalTests >= 3 ? currentAvgNet : 0,
          6.5,
          'ort. net'
        );
        if (!avgSteadyDate && totalTests < 3 && totalTests > 0) {
          progress = {
            current: Number(Math.max(0, currentAvgNet).toFixed(2)),
            target: 6.5,
            unit: `${totalTests}/3 test · ort. net`,
            percentage: Math.min(95, Math.round((totalTests / 3) * 50 + (Math.min(currentAvgNet, 6.5) / 6.5) * 45)),
          };
        }
        break;
      case 'average-net-master':
        earnedAt = avgMasterDate;
        progress = makeProgress(
          avgMasterDate ? 8.5 : totalTests >= 5 ? currentAvgNet : 0,
          8.5,
          'ort. net'
        );
        if (!avgMasterDate && totalTests < 5 && totalTests > 0) {
          progress = {
            current: Number(Math.max(0, currentAvgNet).toFixed(2)),
            target: 8.5,
            unit: `${totalTests}/5 test · ort. net`,
            percentage: Math.min(95, Math.round((totalTests / 5) * 50 + (Math.min(currentAvgNet, 8.5) / 8.5) * 45)),
          };
        }
        break;
      case 'high-net':
        earnedAt = findFirstMatchDate(
          asc,
          (a) => a.questionCount >= 10 && a.netScore / a.questionCount >= 0.85
        );
        progress = makeProgress(earnedAt ? 1 : 0, 1, 'test');
        break;
      case 'perfect-score':
        earnedAt = findFirstMatchDate(
          asc,
          (a) => a.questionCount >= 10 && a.correctCount === a.questionCount
        );
        progress = makeProgress(earnedAt ? 1 : 0, 1, 'test');
        break;
      case 'hard-conqueror':
        earnedAt = findFirstMatchDate(
          asc,
          (a) =>
            a.difficulty === 'zor' &&
            a.questionCount >= 10 &&
            a.netScore >= 7.5
        );
        progress = makeProgress(earnedAt ? 1 : 0, 1, 'test');
        break;
      case 'speed-master':
        earnedAt = findFirstMatchDate(
          asc,
          (a) =>
            a.timerEnabled &&
            !a.timedOut &&
            a.questionCount >= 10 &&
            a.netScore / a.questionCount >= 0.8
        );
        progress = makeProgress(earnedAt ? 1 : 0, 1, 'test');
        break;
      case 'tyt-explorer':
        earnedAt = tytExplorerDate;
        progress = makeProgress(seenTyt.size, tytTopicIds.length, 'konu');
        break;
      case 'ayt-scholar':
        earnedAt = aytScholarDate;
        progress = makeProgress(seenAyt.size, aytTopicIds.length, 'konu');
        break;
    }

    return {
      ...def,
      earned: Boolean(earnedAt),
      earnedAt,
      progress,
    };
  });
}

export function getNewlyUnlockedBadges(
  topics: Topic[],
  previousAttempts: TestAttemptRecord[],
  updatedAttempts: TestAttemptRecord[]
): EvaluatedBadge[] {
  const before = evaluateBadges(topics, previousAttempts);
  const after = evaluateBadges(topics, updatedAttempts);
  const beforeEarnedIds = new Set(before.filter((b) => b.earned).map((b) => b.id));
  return after.filter((b) => b.earned && !beforeEarnedIds.has(b.id));
}
