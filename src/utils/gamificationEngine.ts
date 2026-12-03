import type { AttemptRecord } from "../types/quiz";

export interface TacticalRank {
  level: number;
  title: string;
  minXp: number;
  nextXp: number | null;
  badgeCode: string;
}

export const TACTICAL_RANKS: readonly TacticalRank[] = [
  { level: 1, title: "Boshlang‘ich o‘quvchi", minXp: 0, nextXp: 400, badgeCode: "RNK-01" },
  { level: 2, title: "Faol tinglovchi", minXp: 400, nextXp: 1000, badgeCode: "RNK-02" },
  { level: 3, title: "Ilmiy izlanuvchi", minXp: 1000, nextXp: 2000, badgeCode: "RNK-03" },
  { level: 4, title: "Bilimdon", minXp: 2000, nextXp: 3500, badgeCode: "RNK-04" },
  { level: 5, title: "Mutaxassis", minXp: 3500, nextXp: 5500, badgeCode: "RNK-05" },
  { level: 6, title: "Tadqiqotchi", minXp: 5500, nextXp: 8500, badgeCode: "RNK-06" },
  { level: 7, title: "Magistr", minXp: 8500, nextXp: 13000, badgeCode: "RNK-07" },
  { level: 8, title: "Ekspert", minXp: 13000, nextXp: 20000, badgeCode: "RNK-08" },
  { level: 9, title: "Akademik", minXp: 20000, nextXp: 30000, badgeCode: "RNK-09" },
  { level: 10, title: "Ustoz", minXp: 30000, nextXp: null, badgeCode: "RNK-10" },
];

export interface CadetProfileStats {
  xp: number;
  rank: TacticalRank;
  nextRank: TacticalRank | null;
  progressToNextPct: number;
  xpIntoLevel: number;
  xpSpanForLevel: number;
  totalCorrect: number;
  passedCount: number;
}

export function computeAttemptXp(rec: AttemptRecord): number {
  const answerXp = rec.correct * 12;
  const completionBonus = rec.percentage >= 60 ? 120 : 35;
  const excellenceBonus = rec.percentage >= 90 ? 180 : rec.percentage >= 80 ? 80 : 0;
  return answerXp + completionBonus + excellenceBonus;
}

export function computeCadetProfile(history: readonly AttemptRecord[]): CadetProfileStats {
  let xp = 0;
  let totalCorrect = 0;
  let passedCount = 0;

  for (const rec of history) {
    xp += computeAttemptXp(rec);
    totalCorrect += rec.correct;
    if (rec.percentage >= 60) passedCount += 1;
  }

  let rankIdx = 0;
  for (let i = 0; i < TACTICAL_RANKS.length; i++) {
    if (xp >= TACTICAL_RANKS[i].minXp) {
      rankIdx = i;
    }
  }

  const rank = TACTICAL_RANKS[rankIdx];
  const nextRank = TACTICAL_RANKS[rankIdx + 1] ?? null;
  const xpIntoLevel = xp - rank.minXp;
  const xpSpanForLevel = nextRank ? nextRank.minXp - rank.minXp : 1;
  const progressToNextPct = nextRank
    ? Math.min(100, Math.max(0, Math.round((xpIntoLevel / xpSpanForLevel) * 100)))
    : 100;

  return {
    xp,
    rank,
    nextRank,
    progressToNextPct,
    xpIntoLevel,
    xpSpanForLevel,
    totalCorrect,
    passedCount,
  };
}

export function computeQuizStreak(
  questions: readonly { c: number }[],
  answers: readonly (number | null)[],
  locked: Readonly<Record<number, boolean>>,
  currentIdx: number
): { currentStreak: number; bestStreak: number } {
  let running = 0;
  let bestStreak = 0;
  let currentStreak = 0;

  for (let i = 0; i < questions.length; i++) {
    const ans = answers[i];
    const isEvaluated = Boolean(locked[i]) && ans !== null;
    if (!isEvaluated) {
      if (i <= currentIdx) running = 0;
      continue;
    }
    if (ans === questions[i].c) {
      running += 1;
      if (running > bestStreak) bestStreak = running;
      if (i <= currentIdx) currentStreak = running;
    } else {
      running = 0;
      if (i <= currentIdx) currentStreak = 0;
    }
  }

  return { currentStreak, bestStreak };
}
