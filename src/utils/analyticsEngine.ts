import { DTM_FACULTY_TRACKS } from "../data/dtmFaculties";
import { MILLIY_SERTIFIKAT_MODULES } from "../data/milliySertifikat";
import { ALL_CATEGORIES, CATEGORY_META } from "../data/questions";
import type { AttemptRecord, CategoryId } from "../types/quiz";

export interface AcademyPieSlice {
  cat: CategoryId;
  label: string;
  shortLabel: string;
  color: string;
  bankTotal: number;
  solvedTotal: number;
  correct: number;
  wrong: number;
  masteryPct: number;
  shareValue: number;
}

export interface ProfileSubjectRadial {
  id: string;
  title: string;
  groupLabel: string;
  percentage: number;
  correct: number;
  total: number;
  attemptsCount: number;
  accentColor: string;
}

const ACADEMY_PIE_COLORS: Record<CategoryId, string> = {
  combat: "#eab308",
  moral: "#38bdf8",
  logic: "#a855f7",
  math: "#34d399",
  physics: "#f97316",
  weapons: "#fb7185",
};

const ACADEMY_SHORT_LABELS: Record<CategoryId, string> = {
  combat: "Jangovor",
  moral: "Ma’naviyat",
  logic: "Mantiq",
  math: "Matematika",
  physics: "Fizika",
  weapons: "Texnologiya",
};

/**
 * Computes Akademik Modullar per-subject slices for interactive d3.js Pie / Donut Charts.
 */
export function computeAcademyPieData(
  history: readonly AttemptRecord[],
  questionCounts: Record<CategoryId, number>
): {
  slices: AcademyPieSlice[];
  totalAnswered: number;
  overallAccuracyPct: number;
  hasAttempts: boolean;
} {
  const agg: Record<CategoryId, { correct: number; wrong: number; total: number }> = {
    combat: { correct: 0, wrong: 0, total: 0 },
    moral: { correct: 0, wrong: 0, total: 0 },
    logic: { correct: 0, wrong: 0, total: 0 },
    math: { correct: 0, wrong: 0, total: 0 },
    physics: { correct: 0, wrong: 0, total: 0 },
    weapons: { correct: 0, wrong: 0, total: 0 },
  };

  for (const rec of history) {
    // Only fold academy-native or category-level attempts cleanly
    if (rec.kind === "sertifikat" || rec.kind === "dtm") continue;
    for (const cat of ALL_CATEGORIES) {
      const stat = rec.byCategory?.[cat];
      if (!stat) continue;
      agg[cat].correct += stat.correct;
      agg[cat].wrong += stat.wrong;
      agg[cat].total += stat.correct + stat.wrong;
    }
  }

  let totalAnswered = 0;
  let totalCorrect = 0;
  for (const cat of ALL_CATEGORIES) {
    totalAnswered += agg[cat].total;
    totalCorrect += agg[cat].correct;
  }

  const hasAttempts = totalAnswered > 0;

  const slices: AcademyPieSlice[] = ALL_CATEGORIES.map((cat) => {
    const bankTotal = questionCounts[cat] ?? (cat === "weapons" ? 1800 : 120);
    const { correct, wrong, total } = agg[cat];
    const masteryPct = total > 0 ? Math.round((correct / total) * 100) : 0;
    const shareValue = hasAttempts ? Math.max(total, 0) : bankTotal;

    return {
      cat,
      label: CATEGORY_META[cat].label,
      shortLabel: ACADEMY_SHORT_LABELS[cat],
      color: ACADEMY_PIE_COLORS[cat],
      bankTotal,
      solvedTotal: total,
      correct,
      wrong,
      masteryPct,
      shareValue,
    };
  });

  return {
    slices,
    totalAnswered,
    overallAccuracyPct:
      totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0,
    hasAttempts,
  };
}

/**
 * Computes per-subject radial progress panels for the user Profile page.
 */
export function computeProfileSubjectRadials(
  history: readonly AttemptRecord[]
): ProfileSubjectRadial[] {
  const radials: ProfileSubjectRadial[] = [];

  // 1. Akademik Modullar 6 core subjects
  for (const cat of ALL_CATEGORIES) {
    let correct = 0;
    let total = 0;
    let attemptsCount = 0;

    for (const rec of history) {
      if (rec.kind === "sertifikat" || rec.kind === "dtm") continue;
      const stat = rec.byCategory?.[cat];
      if (stat && stat.total > 0) {
        correct += stat.correct;
        total += stat.total;
        attemptsCount++;
      }
    }

    radials.push({
      id: `acad-${cat}`,
      title: CATEGORY_META[cat].label,
      groupLabel: "Akademik Modullar",
      percentage: total > 0 ? Math.round((correct / total) * 100) : 0,
      correct,
      total,
      attemptsCount,
      accentColor: ACADEMY_PIE_COLORS[cat],
    });
  }

  // 2. DTM Trening attempted tracks (or top flagship tracks as ready placeholders)
  const dtmStats = new Map<
    string,
    { correct: number; total: number; attempts: number; bestPct: number }
  >();
  for (const rec of history) {
    if (rec.kind !== "dtm") continue;
    const key = rec.facultyId ?? "dtm-mat-fiz";
    const prev = dtmStats.get(key) ?? { correct: 0, total: 0, attempts: 0, bestPct: 0 };
    dtmStats.set(key, {
      correct: prev.correct + rec.correct,
      total: prev.total + rec.correct + rec.wrong + rec.blank,
      attempts: prev.attempts + 1,
      bestPct: Math.max(prev.bestPct, rec.percentage),
    });
  }

  const dtmDisplayIds = Array.from(
    new Set([
      ...Array.from(dtmStats.keys()),
      "dtm-mat-fiz",
      "dtm-bio-ona",
      "dtm-mat-ing",
    ])
  ).slice(0, 4);

  for (const facId of dtmDisplayIds) {
    const track = DTM_FACULTY_TRACKS.find((t) => t.id === facId);
    if (!track) continue;
    const st = dtmStats.get(facId);
    radials.push({
      id: `rad-${track.id}`,
      title: track.title,
      groupLabel: "DTM Trening",
      percentage:
        st && st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0,
      correct: st?.correct ?? 0,
      total: st?.total ?? 0,
      attemptsCount: st?.attempts ?? 0,
      accentColor: "#38bdf8",
    });
  }

  // 3. Milliy Sertifikat attempted modules (or top 2 popular modules)
  const msStats = new Map<
    string,
    { correct: number; total: number; attempts: number }
  >();
  for (const rec of history) {
    if (rec.kind !== "sertifikat" || !rec.sertifikatModuleId) continue;
    const prev = msStats.get(rec.sertifikatModuleId) ?? {
      correct: 0,
      total: 0,
      attempts: 0,
    };
    msStats.set(rec.sertifikatModuleId, {
      correct: prev.correct + rec.correct,
      total: prev.total + rec.correct + rec.wrong + rec.blank,
      attempts: prev.attempts + 1,
    });
  }

  const msDisplayIds = Array.from(
    new Set([
      ...Array.from(msStats.keys()),
      "cert-lang-english",
      "cert-sub-matematika",
    ])
  ).slice(0, 4);

  for (const modId of msDisplayIds) {
    const mod = MILLIY_SERTIFIKAT_MODULES.find((m) => m.id === modId);
    if (!mod) continue;
    const st = msStats.get(modId);
    radials.push({
      id: `rad-${mod.id}`,
      title: mod.title,
      groupLabel: "Milliy Sertifikat",
      percentage:
        st && st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0,
      correct: st?.correct ?? 0,
      total: st?.total ?? 0,
      attemptsCount: st?.attempts ?? 0,
      accentColor: "#c084fc",
    });
  }

  return radials;
}

export interface PerformanceCategoryStat {
  key: string;
  label: string;
  shortLabel: string;
  color: string;
  correct: number;
  wrong: number;
  blank: number;
  totalAnswered: number;
  accuracyPct: number;
  attemptsCount: number;
}

export interface PerformanceTrendPoint {
  attemptIndex: number;
  label: string;
  shortTitle: string;
  dateLabel: string;
  percentage: number;
  movingAvgPct: number;
  score: number;
  maxScore: number;
  kindLabel: string;
}

export interface PerformanceTrackSummary {
  id: "academy" | "dtm" | "sertifikat";
  title: string;
  attempts: number;
  averagePct: number;
  bestPct: number;
  solvedQuestions: number;
  accentColor: string;
}

export interface PerformanceDashboardData {
  categoryStats: PerformanceCategoryStat[];
  trendSeries: PerformanceTrendPoint[];
  trendDeltaPct: number;
  trackSummaries: PerformanceTrackSummary[];
  totalAttempts: number;
  totalAnswered: number;
  overallAccuracyPct: number;
  bestPercentage: number;
  totalStudyMinutes: number;
}

function getAttemptKindLabel(rec: AttemptRecord): string {
  if (rec.kind === "dtm") return "DTM Trening";
  if (rec.kind === "sertifikat") return "Milliy Sertifikat";
  if (rec.kind === "weapon-ticket") return "Fan va Texnologiya";
  return "Akademik Modullar";
}

function formatShortDate(ts: number): string {
  try {
    const d = new Date(ts);
    const day = String(d.getDate()).padStart(2, "0");
    const mon = String(d.getMonth() + 1).padStart(2, "0");
    return `${day}.${mon}`;
  } catch {
    return "—";
  }
}

/**
 * Pure aggregator for the Recharts Performance Dashboard across subject categories and attempt history.
 */
export function computePerformanceDashboardData(
  history: readonly AttemptRecord[]
): PerformanceDashboardData {
  const catAgg: Record<
    string,
    { label: string; shortLabel: string; color: string; correct: number; wrong: number; blank: number; attempts: number }
  > = {};

  for (const cat of ALL_CATEGORIES) {
    catAgg[cat] = {
      label: CATEGORY_META[cat].label,
      shortLabel: ACADEMY_SHORT_LABELS[cat],
      color: ACADEMY_PIE_COLORS[cat],
      correct: 0,
      wrong: 0,
      blank: 0,
      attempts: 0,
    };
  }
  catAgg.dtm = {
    label: "DTM Trening (OTM Bloklari)",
    shortLabel: "DTM",
    color: "#0ea5e9",
    correct: 0,
    wrong: 0,
    blank: 0,
    attempts: 0,
  };
  catAgg.sertifikat = {
    label: "Milliy Sertifikat (Fan & Til)",
    shortLabel: "Sertifikat",
    color: "#a855f7",
    correct: 0,
    wrong: 0,
    blank: 0,
    attempts: 0,
  };

  let totalAnswered = 0;
  let totalCorrect = 0;
  let totalElapsed = 0;
  let bestPercentage = 0;

  const trackBuckets: Record<
    "academy" | "dtm" | "sertifikat",
    { sumPct: number; count: number; bestPct: number; solved: number }
  > = {
    academy: { sumPct: 0, count: 0, bestPct: 0, solved: 0 },
    dtm: { sumPct: 0, count: 0, bestPct: 0, solved: 0 },
    sertifikat: { sumPct: 0, count: 0, bestPct: 0, solved: 0 },
  };

  for (const rec of history) {
    totalElapsed += Math.max(0, rec.elapsedSeconds || 0);
    if (rec.percentage > bestPercentage) bestPercentage = rec.percentage;

    const solvedInAttempt = (rec.correct || 0) + (rec.wrong || 0) + (rec.blank || 0);
    totalAnswered += solvedInAttempt;
    totalCorrect += rec.correct || 0;

    if (rec.kind === "dtm") {
      catAgg.dtm.correct += rec.correct || 0;
      catAgg.dtm.wrong += rec.wrong || 0;
      catAgg.dtm.blank += rec.blank || 0;
      catAgg.dtm.attempts += 1;

      trackBuckets.dtm.count += 1;
      trackBuckets.dtm.sumPct += rec.percentage || 0;
      trackBuckets.dtm.bestPct = Math.max(trackBuckets.dtm.bestPct, rec.percentage || 0);
      trackBuckets.dtm.solved += solvedInAttempt;
    } else if (rec.kind === "sertifikat") {
      catAgg.sertifikat.correct += rec.correct || 0;
      catAgg.sertifikat.wrong += rec.wrong || 0;
      catAgg.sertifikat.blank += rec.blank || 0;
      catAgg.sertifikat.attempts += 1;

      trackBuckets.sertifikat.count += 1;
      trackBuckets.sertifikat.sumPct += rec.percentage || 0;
      trackBuckets.sertifikat.bestPct = Math.max(
        trackBuckets.sertifikat.bestPct,
        rec.percentage || 0
      );
      trackBuckets.sertifikat.solved += solvedInAttempt;
    } else {
      trackBuckets.academy.count += 1;
      trackBuckets.academy.sumPct += rec.percentage || 0;
      trackBuckets.academy.bestPct = Math.max(
        trackBuckets.academy.bestPct,
        rec.percentage || 0
      );
      trackBuckets.academy.solved += solvedInAttempt;

      for (const cat of ALL_CATEGORIES) {
        const stat = rec.byCategory?.[cat];
        if (!stat || stat.total <= 0) continue;
        catAgg[cat].correct += stat.correct || 0;
        catAgg[cat].wrong += stat.wrong || 0;
        catAgg[cat].blank += stat.blank || 0;
        catAgg[cat].attempts += 1;
      }
    }
  }

  const categoryStats: PerformanceCategoryStat[] = Object.entries(catAgg).map(
    ([key, item]) => {
      const total = item.correct + item.wrong + item.blank;
      return {
        key,
        label: item.label,
        shortLabel: item.shortLabel,
        color: item.color,
        correct: item.correct,
        wrong: item.wrong,
        blank: item.blank,
        totalAnswered: total,
        accuracyPct: total > 0 ? Math.round((item.correct / total) * 100) : 0,
        attemptsCount: item.attempts,
      };
    }
  );

  // Chronological order (oldest -> newest) for last 10 attempts trend visualization
  const chronological = [...history].sort(
    (a, b) => (a.completedAt || 0) - (b.completedAt || 0)
  );
  const recentWindow = chronological.slice(-10);

  let runningPctSum = 0;
  const trendSeries: PerformanceTrendPoint[] = recentWindow.map((rec, idx) => {
    runningPctSum += rec.percentage || 0;
    const movingAvgPct = Math.round(runningPctSum / (idx + 1));
    const safeTitle = rec.title || getAttemptKindLabel(rec);
    return {
      attemptIndex: idx + 1,
      label: `#${idx + 1}`,
      shortTitle: safeTitle.length > 28 ? `${safeTitle.slice(0, 26)}…` : safeTitle,
      dateLabel: formatShortDate(rec.completedAt),
      percentage: Math.round(rec.percentage || 0),
      movingAvgPct,
      score: Number((rec.score || 0).toFixed(1)),
      maxScore: Number((rec.maxScore || 100).toFixed(1)),
      kindLabel: getAttemptKindLabel(rec),
    };
  });

  const trendDeltaPct =
    trendSeries.length >= 2
      ? trendSeries[trendSeries.length - 1].percentage - trendSeries[0].percentage
      : 0;

  const trackSummaries: PerformanceTrackSummary[] = [
    {
      id: "academy",
      title: "Akademik Modullar",
      attempts: trackBuckets.academy.count,
      averagePct:
        trackBuckets.academy.count > 0
          ? Math.round(trackBuckets.academy.sumPct / trackBuckets.academy.count)
          : 0,
      bestPct: Math.round(trackBuckets.academy.bestPct),
      solvedQuestions: trackBuckets.academy.solved,
      accentColor: "#eab308",
    },
    {
      id: "dtm",
      title: "DTM Trening",
      attempts: trackBuckets.dtm.count,
      averagePct:
        trackBuckets.dtm.count > 0
          ? Math.round(trackBuckets.dtm.sumPct / trackBuckets.dtm.count)
          : 0,
      bestPct: Math.round(trackBuckets.dtm.bestPct),
      solvedQuestions: trackBuckets.dtm.solved,
      accentColor: "#0ea5e9",
    },
    {
      id: "sertifikat",
      title: "Milliy Sertifikat",
      attempts: trackBuckets.sertifikat.count,
      averagePct:
        trackBuckets.sertifikat.count > 0
          ? Math.round(trackBuckets.sertifikat.sumPct / trackBuckets.sertifikat.count)
          : 0,
      bestPct: Math.round(trackBuckets.sertifikat.bestPct),
      solvedQuestions: trackBuckets.sertifikat.solved,
      accentColor: "#a855f7",
    },
  ];

  return {
    categoryStats,
    trendSeries,
    trendDeltaPct,
    trackSummaries,
    totalAttempts: history.length,
    totalAnswered,
    overallAccuracyPct:
      totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0,
    bestPercentage: Math.round(bestPercentage),
    totalStudyMinutes: Math.max(0, Math.round(totalElapsed / 60)),
  };
}

export interface LeaderboardEntry {
  id: string;
  rank: number;
  name: string;
  trackLabel: string;
  attemptsCount: number;
  averagePct: number;
  compositeScore: number;
  isCurrentUser: boolean;
}

export interface PerformanceLeaderboardResult {
  entries: LeaderboardEntry[];
  currentUserEntry: LeaderboardEntry;
  totalParticipants: number;
  pointsToNextRank: number | null;
}

interface BenchmarkPeer {
  id: string;
  name: string;
  trackLabel: string;
  attemptsCount: number;
  averagePct: number;
}

const BENCHMARK_PEERS: readonly BenchmarkPeer[] = [
  { id: "peer-1", name: "Azizbek Rahimov", trackLabel: "Akademik Modullar", attemptsCount: 28, averagePct: 93 },
  { id: "peer-2", name: "Madina Olimova", trackLabel: "DTM · Matematika + Fizika", attemptsCount: 24, averagePct: 91 },
  { id: "peer-3", name: "Jasurbek Tursunov", trackLabel: "Milliy Sertifikat · Ingliz tili", attemptsCount: 21, averagePct: 88 },
  { id: "peer-4", name: "Dilnoza Qodirova", trackLabel: "DTM · Biologiya + Kimyo", attemptsCount: 18, averagePct: 85 },
  { id: "peer-5", name: "Sardorbek Alimov", trackLabel: "Fan va Texnologiya · STEM", attemptsCount: 15, averagePct: 81 },
  { id: "peer-6", name: "Sevara Xamidova", trackLabel: "Milliy Sertifikat · Ona tili", attemptsCount: 11, averagePct: 76 },
  { id: "peer-7", name: "Boburmirzo Ismoilov", trackLabel: "DTM · Matematika + Ingliz", attemptsCount: 7, averagePct: 68 },
  { id: "peer-8", name: "Kamola Rustamova", trackLabel: "Umumiy tayyorgarlik", attemptsCount: 3, averagePct: 58 },
];

function computeLeaderboardComposite(attemptsCount: number, averagePct: number): number {
  const frequencyScore = Math.min(100, attemptsCount * 4);
  return Math.round((averagePct * 0.65 + frequencyScore * 0.35) * 10) / 10;
}

/**
 * Computes leaderboard rankings combining quiz completion frequency and average score,
 * dynamically positioning the current user relative to peers.
 */
export function computePerformanceLeaderboard(
  history: readonly AttemptRecord[],
  currentUserName: string = "Siz (Joriy o‘quvchi)",
  trackFilter: "all" | "academy" | "dtm" | "sertifikat" = "all"
): PerformanceLeaderboardResult {
  const userAttempts = history.length;
  const userAveragePct =
    userAttempts > 0
      ? Math.round(
          history.reduce((sum, rec) => sum + (rec.percentage || 0), 0) / userAttempts
        )
      : 0;

  const trackLabel =
    trackFilter === "academy"
      ? "Akademik Modullar"
      : trackFilter === "dtm"
        ? "DTM Trening"
        : trackFilter === "sertifikat"
          ? "Milliy Sertifikat"
          : "Barcha yo‘nalishlar";

  const rawRows: Omit<LeaderboardEntry, "rank">[] = [
    ...BENCHMARK_PEERS.map((peer) => ({
      id: peer.id,
      name: peer.name,
      trackLabel: peer.trackLabel,
      attemptsCount: peer.attemptsCount,
      averagePct: peer.averagePct,
      compositeScore: computeLeaderboardComposite(peer.attemptsCount, peer.averagePct),
      isCurrentUser: false,
    })),
    {
      id: "current-user",
      name: currentUserName.trim() || "Siz (Joriy o‘quvchi)",
      trackLabel,
      attemptsCount: userAttempts,
      averagePct: userAveragePct,
      compositeScore: computeLeaderboardComposite(userAttempts, userAveragePct),
      isCurrentUser: true,
    },
  ];

  rawRows.sort((a, b) => {
    if (b.compositeScore !== a.compositeScore) return b.compositeScore - a.compositeScore;
    if (b.averagePct !== a.averagePct) return b.averagePct - a.averagePct;
    if (b.attemptsCount !== a.attemptsCount) return b.attemptsCount - a.attemptsCount;
    return a.isCurrentUser ? -1 : 1;
  });

  const entries: LeaderboardEntry[] = rawRows.map((row, index) => ({
    ...row,
    rank: index + 1,
  }));

  const currentIdx = entries.findIndex((e) => e.isCurrentUser);
  const currentUserEntry = entries[currentIdx] ?? entries[entries.length - 1];
  const aboveEntry = currentIdx > 0 ? entries[currentIdx - 1] : null;
  const pointsToNextRank = aboveEntry
    ? Math.max(0.1, Math.round((aboveEntry.compositeScore - currentUserEntry.compositeScore) * 10) / 10)
    : null;

  return {
    entries,
    currentUserEntry,
    totalParticipants: entries.length,
    pointsToNextRank,
  };
}


