import {
  ALL_CATEGORIES,
  CATEGORY_META,
  CATEGORY_ORDER,
  COMBAT_BRANCH_META,
  COMBAT_BRANCH_ORDER,
} from "../data/questions";
import type {
  AttemptRecord,
  CategoryId,
  CategoryScoreStat,
  CombatBranchId,
  DifficultyLevel,
  Question,
  QuizMode,
  QuizScoreSummary,
  QuizSession,
  SessionKind,
} from "../types/quiz";

export const MAX_FIFTY_FIFTY_PER_SESSION = 3;
export const TICKET_COUNT = 10;
export const TICKET_EXAM_DURATION_SECONDS = 90 * 60; // 90 minutes for 100 questions
export const QUICK_EXAM_DURATION_SECONDS = 25 * 60; // 25 minutes for 20 questions

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffleArray<T>(arr: readonly T[], rng?: () => number): T[] {
  const out = arr.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor((rng ? rng() : Math.random()) * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function getCategoryCounts(bank: readonly Question[]): Record<CategoryId, number> {
  const counts: Record<CategoryId, number> = {
    combat: 0,
    moral: 0,
    logic: 0,
    math: 0,
    physics: 0,
    weapons: 0,
  };
  for (const q of bank) {
    counts[q.cat] = (counts[q.cat] ?? 0) + 1;
  }
  return counts;
}

export function getCombatBranchCounts(
  bank: readonly Question[]
): Record<CombatBranchId, number> {
  const counts: Record<CombatBranchId, number> = {
    otish: 0,
    taktik: 0,
    muhandis: 0,
    tibbiy: 0,
    mutaxasis: 0,
  };
  for (const q of bank) {
    if (q.cat === "combat" && q.combatBranch) {
      counts[q.combatBranch] += 1;
    }
  }
  return counts;
}

function pickStratifiedCombat(
  combatBank: readonly Question[],
  branchQuotas: Record<CombatBranchId, number>,
  totalTarget: number,
  seedForIdx: (idx: number) => () => number
): Question[] {
  const picked: Question[] = [];
  const usedIds = new Set<string>();

  COMBAT_BRANCH_ORDER.forEach((branch, bi) => {
    const quota = branchQuotas[branch];
    if (quota <= 0) return;
    const pool = shuffleArray(
      combatBank.filter((q) => q.combatBranch === branch),
      seedForIdx(bi)
    );
    const slice = pool.slice(0, quota);
    for (const q of slice) usedIds.add(q.id);
    picked.push(...slice);
  });

  if (picked.length < totalTarget) {
    const remaining = shuffleArray(
      combatBank.filter((q) => !usedIds.has(q.id)),
      seedForIdx(99)
    );
    picked.push(...remaining.slice(0, totalTarget - picked.length));
  }

  return picked;
}

export function buildTicketQuestions(bank: readonly Question[], ticketNumber: number): Question[] {
  const seedBase = 100000 + ticketNumber * 7919;
  const picked: Question[] = [];
  CATEGORY_ORDER.forEach((cat, ci) => {
    const quota = CATEGORY_META[cat].ticketQuota;
    if (cat === "combat") {
      const combatPool = bank.filter((q) => q.cat === "combat");
      const branchQuotas: Record<CombatBranchId, number> = {
        otish: COMBAT_BRANCH_META.otish.ticketQuota,
        taktik: COMBAT_BRANCH_META.taktik.ticketQuota,
        muhandis: COMBAT_BRANCH_META.muhandis.ticketQuota,
        tibbiy: COMBAT_BRANCH_META.tibbiy.ticketQuota,
        mutaxasis: COMBAT_BRANCH_META.mutaxasis.ticketQuota,
      };
      picked.push(
        ...pickStratifiedCombat(
          combatPool,
          branchQuotas,
          quota,
          (bi) => mulberry32(seedBase + bi * 131)
        )
      );
      return;
    }

    const pool = shuffleArray(
      bank.filter((q) => q.cat === cat),
      mulberry32(seedBase + ci * 1009)
    );
    picked.push(...pool.slice(0, quota));
  });
  return picked;
}

export function buildQuickTestQuestions(
  bank: readonly Question[],
  rng?: () => number
): Question[] {
  const quotas: Record<CategoryId, number> = {
    combat: 6,
    moral: 4,
    logic: 4,
    math: 3,
    physics: 3,
    weapons: 0,
  };
  const picked: Question[] = [];
  for (const cat of CATEGORY_ORDER) {
    if (cat === "combat") {
      const combatPool = bank.filter((q) => q.cat === "combat");
      const branchQuotas: Record<CombatBranchId, number> = {
        otish: 2,
        taktik: 1,
        muhandis: 1,
        tibbiy: 1,
        mutaxasis: 1,
      };
      picked.push(
        ...pickStratifiedCombat(combatPool, branchQuotas, quotas.combat, () => rng ?? Math.random)
      );
      continue;
    }
    const pool = shuffleArray(
      bank.filter((q) => q.cat === cat),
      rng
    );
    picked.push(...pool.slice(0, quotas[cat]));
  }
  return picked;
}

export function buildCategoryPracticeQuestions(
  bank: readonly Question[],
  cat: CategoryId | "all",
  rng?: () => number
): Question[] {
  if (cat === "combat") {
    const combatPool = bank.filter((q) => q.cat === "combat");
    const stratified = pickStratifiedCombat(
      combatPool,
      { otish: 8, taktik: 8, muhandis: 8, tibbiy: 8, mutaxasis: 8 },
      40,
      () => rng ?? Math.random
    );
    return shuffleArray(stratified, rng);
  }
  const pool =
    cat === "all"
      ? shuffleArray(bank, rng)
      : shuffleArray(
          bank.filter((q) => q.cat === cat),
          rng
        );
  return pool.slice(0, 20);
}

export function buildRandomSubjectQuickQuiz(
  bank: readonly Question[],
  rng?: () => number
): { category: CategoryId; questions: Question[] } {
  const availableCategories = ALL_CATEGORIES.filter((cat) =>
    bank.some((q) => q.cat === cat)
  );
  if (availableCategories.length === 0) {
    return { category: "combat", questions: [] };
  }
  const rand = rng ? rng() : Math.random();
  const safeIdx = Math.min(
    availableCategories.length - 1,
    Math.max(0, Math.floor(rand * availableCategories.length))
  );
  const category = availableCategories[safeIdx];
  const questions = shuffleArray(
    bank.filter((q) => q.cat === category),
    rng
  ).slice(0, 10);
  return { category, questions };
}

export function buildDtmSubjectQuestions(
  dtmBank: readonly Question[],
  subject: Question["dtmSubject"],
  limit = 25,
  rng?: () => number
): Question[] {
  const pool = shuffleArray(
    dtmBank.filter((q) => q.dtmSubject === subject),
    rng
  );
  return pool.slice(0, limit);
}

export function buildDtmMandatoryQuestions(
  dtmBank: readonly Question[],
  rng?: () => number
): Question[] {
  const onatili = shuffleArray(
    dtmBank.filter((q) => q.dtmSubject === "onatili"),
    rng
  )
    .slice(0, 10)
    .map((q) => ({ ...q, dtmPoints: 1.1 }));
  const tarix = shuffleArray(
    dtmBank.filter((q) => q.dtmSubject === "tarix"),
    rng
  )
    .slice(0, 10)
    .map((q) => ({ ...q, dtmPoints: 1.1 }));
  const mat = shuffleArray(
    dtmBank.filter((q) => q.dtmSubject === "matematika"),
    rng
  )
    .slice(0, 10)
    .map((q) => ({ ...q, dtmPoints: 1.1 }));
  return [...onatili, ...tarix, ...mat];
}

export function buildDtmBlockQuestions(
  dtmBank: readonly Question[],
  primarySubject: "matematika" | "ingliz" = "matematika",
  secondarySubject: "fizika" | "tarix" = "fizika",
  rng?: () => number
): Question[] {
  const mandatory = buildDtmMandatoryQuestions(dtmBank, rng);
  const usedIds = new Set(mandatory.map((q) => q.id));
  const primaryPool = shuffleArray(
    dtmBank.filter((q) => q.dtmSubject === primarySubject && !usedIds.has(q.id)),
    rng
  )
    .slice(0, 15)
    .map((q) => ({ ...q, dtmPoints: 3.1 }));
  for (const q of primaryPool) usedIds.add(q.id);

  const secondaryPool = shuffleArray(
    dtmBank.filter((q) => q.dtmSubject === secondarySubject && !usedIds.has(q.id)),
    rng
  )
    .slice(0, 15)
    .map((q) => ({ ...q, dtmPoints: 2.1 }));

  return [...mandatory, ...primaryPool, ...secondaryPool];
}

export function buildDtmQuickQuestions(
  dtmBank: readonly Question[],
  rng?: () => number
): Question[] {
  return shuffleArray(dtmBank, rng).slice(0, 20);
}

export function buildMistakeDrillQuestions(
  bank: readonly Question[],
  wrongIds: readonly string[],
  limit = 40
): Question[] {
  if (wrongIds.length === 0) return [];
  const wrongSet = new Set(wrongIds);
  return bank.filter((q) => wrongSet.has(q.id)).slice(0, limit);
}

export function shuffleQuestionOptions(
  question: Question,
  rng?: () => number
): Question {
  const order = shuffleArray([0, 1, 2, 3], rng);
  const nextOptions = order.map((idx) => question.a[idx]) as [
    string,
    string,
    string,
    string,
  ];
  const nextRationales = order.map((idx) => question.rationales[idx]) as [
    string,
    string,
    string,
    string,
  ];
  const nextCorrect = order.indexOf(question.c) as 0 | 1 | 2 | 3;

  return {
    ...question,
    a: nextOptions,
    rationales: nextRationales,
    c: nextCorrect,
  };
}

export function createQuizSession(params: {
  kind: SessionKind;
  title: string;
  questions: Question[];
  mode?: QuizMode;
  ticketNumber?: number;
  sertifikatModuleId?: string;
  facultyId?: string;
  durationSeconds?: number | null;
  shuffleOptionsSeed?: number;
}): QuizSession {
  const {
    kind,
    title,
    questions,
    mode = kind === "ticket" ? "instant" : "instant",
    ticketNumber,
    sertifikatModuleId,
    facultyId,
    durationSeconds =
      kind === "ticket"
        ? TICKET_EXAM_DURATION_SECONDS
        : kind === "quick" || kind === "dtm"
          ? QUICK_EXAM_DURATION_SECONDS
          : null,
    shuffleOptionsSeed,
  } = params;

  const baseSeed = shuffleOptionsSeed ?? (ticketNumber ? 50000 + ticketNumber * 3571 : Date.now());
  const normalizedQuestions = questions.map((q, idx) =>
    shuffleQuestionOptions(q, mulberry32(baseSeed + idx * 97))
  );

  return {
    id: `${kind}-${ticketNumber ?? "custom"}-${Date.now()}`,
    kind,
    ticketNumber,
    sertifikatModuleId,
    facultyId,
    title,
    questions: normalizedQuestions,
    answers: normalizedQuestions.map(() => null),
    locked: {},
    flagged: {},
    elim: {},
    mode,
    idx: 0,
    startedAt: Date.now(),
    elapsedSeconds: 0,
    durationSeconds,
    paused: false,
  };
}

export function computeFiftyFiftyEliminations(
  question: Question,
  questionIndex: number
): number[] {
  const wrongOptions = [0, 1, 2, 3].filter((i) => i !== question.c);
  return shuffleArray(wrongOptions, mulberry32(questionIndex + 31)).slice(0, 2);
}

export function getRemainingFiftyFifty(session: QuizSession): number {
  return Math.max(0, MAX_FIFTY_FIFTY_PER_SESSION - Object.keys(session.elim).length);
}

export function roundTenths(n: number): number {
  return Math.round(n * 10) / 10;
}

export function scoreQuizSession(
  questions: readonly Question[],
  answers: readonly (number | null)[]
): QuizScoreSummary {
  const byCategory: Record<CategoryId, CategoryScoreStat> = {
    combat: { cat: "combat", total: 0, correct: 0, wrong: 0, blank: 0, score: 0, maxScore: 0 },
    moral: { cat: "moral", total: 0, correct: 0, wrong: 0, blank: 0, score: 0, maxScore: 0 },
    logic: { cat: "logic", total: 0, correct: 0, wrong: 0, blank: 0, score: 0, maxScore: 0 },
    math: { cat: "math", total: 0, correct: 0, wrong: 0, blank: 0, score: 0, maxScore: 0 },
    physics: { cat: "physics", total: 0, correct: 0, wrong: 0, blank: 0, score: 0, maxScore: 0 },
    weapons: { cat: "weapons", total: 0, correct: 0, wrong: 0, blank: 0, score: 0, maxScore: 0 },
  };

  let score = 0;
  let maxScore = 0;
  let correct = 0;
  let wrong = 0;

  questions.forEach((q, idx) => {
    const pts = q.dtmPoints ?? CATEGORY_META[q.cat].points;
    const catStat = byCategory[q.cat];
    catStat.total += 1;
    catStat.maxScore = roundTenths(catStat.maxScore + pts);
    maxScore += pts;

    const ans = answers[idx] ?? null;
    if (ans === null) {
      catStat.blank += 1;
    } else if (ans === q.c) {
      correct += 1;
      score += pts;
      catStat.correct += 1;
      catStat.score = roundTenths(catStat.score + pts);
    } else {
      wrong += 1;
      catStat.wrong += 1;
    }
  });

  const roundedScore = roundTenths(score);
  const roundedMax = roundTenths(maxScore);
  const percentage = roundedMax > 0 ? Math.round((roundedScore / roundedMax) * 100) : 0;
  const blank = questions.length - correct - wrong;

  let gradeLabel = "Qayta tayyorgarlik tavsiya etiladi";
  if (percentage >= 86) gradeLabel = "A’lo daraja (Professor tayyorgarligi)";
  else if (percentage >= 70) gradeLabel = "Yaxshi tayyorgarlik";
  else if (percentage >= 56) gradeLabel = "Qoniqarli daraja";

  return {
    score: roundedScore,
    maxScore: roundedMax,
    percentage,
    correct,
    wrong,
    blank,
    passed: percentage >= 60,
    gradeLabel,
    byCategory,
  };
}

export function extractWrongQuestionIds(
  questions: readonly Question[],
  answers: readonly (number | null)[]
): string[] {
  const wrongIds: string[] = [];
  questions.forEach((q, idx) => {
    const ans = answers[idx];
    if (ans !== null && ans !== q.c) {
      wrongIds.push(q.id);
    }
  });
  return wrongIds;
}

export function filterCatalogQuestions(
  bank: readonly Question[],
  query: string,
  category: CategoryId | "all",
  difficulty: DifficultyLevel | "all" = "all",
  combatBranch: CombatBranchId | "all" = "all"
): Question[] {
  const normalized = query.trim().toLowerCase();
  return bank.filter((q) => {
    if (category !== "all" && q.cat !== category) return false;
    if (combatBranch !== "all" && q.combatBranch !== combatBranch) return false;
    if (difficulty !== "all" && q.difficulty !== difficulty) return false;
    if (!normalized) return true;
    return (
      q.q.toLowerCase().includes(normalized) ||
      q.principle.toLowerCase().includes(normalized) ||
      q.explanation.toLowerCase().includes(normalized) ||
      q.a.some((opt) => opt.toLowerCase().includes(normalized))
    );
  });
}

export function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  if (hours > 0) {
    return `${hours}:${pad(mins)}:${pad(secs)}`;
  }
  return `${pad(mins)}:${pad(secs)}`;
}

export function getBestTicketScores(
  history: readonly AttemptRecord[]
): Record<number, AttemptRecord> {
  const best: Record<number, AttemptRecord> = {};
  for (const record of history) {
    if (record.kind === "ticket" && typeof record.ticketNumber === "number") {
      const prev = best[record.ticketNumber];
      if (!prev || record.score > prev.score) {
        best[record.ticketNumber] = record;
      }
    }
  }
  return best;
}

export function getBestWeaponTicketScores(
  history: readonly AttemptRecord[]
): Record<number, AttemptRecord> {
  const best: Record<number, AttemptRecord> = {};
  for (const record of history) {
    if (record.kind === "weapon-ticket" && typeof record.ticketNumber === "number") {
      const prev = best[record.ticketNumber];
      if (!prev || record.score > prev.score) {
        best[record.ticketNumber] = record;
      }
    }
  }
  return best;
}

export function getLastSolvedWeaponTicket(
  history: readonly AttemptRecord[]
): AttemptRecord | null {
  let latest: AttemptRecord | null = null;
  for (const record of history) {
    if (record.kind === "weapon-ticket" && typeof record.ticketNumber === "number") {
      if (!latest || record.completedAt >= latest.completedAt) {
        latest = record;
      }
    }
  }
  return latest;
}

export function computeOverallAnalytics(history: readonly AttemptRecord[]) {
  const totalAttempts = history.length;
  if (totalAttempts === 0) {
    return {
      totalAttempts: 0,
      averagePercentage: 0,
      bestPercentage: 0,
      totalAnsweredQuestions: 0,
      categoryAccuracy: ALL_CATEGORIES.map((cat) => ({
        cat,
        correct: 0,
        total: 0,
        accuracy: 0,
      })),
    };
  }

  let pctSum = 0;
  let bestPercentage = 0;
  let totalAnsweredQuestions = 0;

  const catTotals: Record<CategoryId, { correct: number; total: number }> = {
    combat: { correct: 0, total: 0 },
    moral: { correct: 0, total: 0 },
    logic: { correct: 0, total: 0 },
    math: { correct: 0, total: 0 },
    physics: { correct: 0, total: 0 },
    weapons: { correct: 0, total: 0 },
  };

  for (const rec of history) {
    pctSum += rec.percentage;
    if (rec.percentage > bestPercentage) bestPercentage = rec.percentage;
    totalAnsweredQuestions += rec.correct + rec.wrong;

    for (const cat of ALL_CATEGORIES) {
      const stat = rec.byCategory[cat];
      if (stat) {
        catTotals[cat].correct += stat.correct;
        catTotals[cat].total += stat.total;
      }
    }
  }

  return {
    totalAttempts,
    averagePercentage: Math.round(pctSum / totalAttempts),
    bestPercentage,
    totalAnsweredQuestions,
    categoryAccuracy: ALL_CATEGORIES.map((cat) => {
      const { correct, total } = catTotals[cat];
      return {
        cat,
        correct,
        total,
        accuracy: total > 0 ? Math.round((correct / total) * 100) : 0,
      };
    }),
  };
}
