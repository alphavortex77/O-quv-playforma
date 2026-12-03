import type { AttemptRecord, Question } from "../types/quiz";
import { mulberry32, shuffleArray } from "./quizEngine";

export const DAILY_MISSION_QUESTION_COUNT = 5;

export interface DailyStreakStats {
  currentStreakDays: number;
  bestStreakDays: number;
  activeToday: boolean;
  dailyMissionDoneToday: boolean;
  totalActiveDays: number;
  todayDateKey: string;
}

/**
 * Formats a timestamp into local YYYY-MM-DD calendar day key.
 */
export function getLocalDateKey(ts: number = Date.now()): string {
  const d = new Date(ts);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseDateKeyUtcMidday(dateKey: string): number {
  const [y, m, d] = dateKey.split("-").map((n) => Number(n));
  if (!Number.isFinite(y) || !Number.isFinite(m) || !Number.isFinite(d)) {
    return 0;
  }
  return Date.UTC(y, m - 1, d, 12, 0, 0);
}

function shiftDateKey(dateKey: string, deltaDays: number): string {
  const baseMs = parseDateKeyUtcMidday(dateKey);
  const d = new Date(baseMs + deltaDays * 86_400_000);
  const year = d.getUTCFullYear();
  const month = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function hashStringSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Computes real consecutive days active from completed quiz attempts and completed daily missions.
 */
export function computeDailyStreakStats(
  history: readonly AttemptRecord[],
  dailyCompletedDates: readonly string[] = [],
  nowTs: number = Date.now()
): DailyStreakStats {
  const todayKey = getLocalDateKey(nowTs);
  const yesterdayKey = shiftDateKey(todayKey, -1);

  const activeDateSet = new Set<string>();
  let dailyMissionDoneToday = dailyCompletedDates.includes(todayKey);

  for (const key of dailyCompletedDates) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(key)) {
      activeDateSet.add(key);
    }
  }

  for (const rec of history) {
    if (!rec.completedAt || !Number.isFinite(rec.completedAt)) continue;
    const key = getLocalDateKey(rec.completedAt);
    activeDateSet.add(key);
    if (rec.kind === "daily" && key === todayKey) {
      dailyMissionDoneToday = true;
    }
  }

  const activeToday = activeDateSet.has(todayKey);
  const sortedDates = Array.from(activeDateSet).sort();

  // Compute current consecutive days active (counting backward from today or yesterday)
  let currentStreakDays = 0;
  let cursor = activeToday ? todayKey : activeDateSet.has(yesterdayKey) ? yesterdayKey : "";
  while (cursor && activeDateSet.has(cursor)) {
    currentStreakDays += 1;
    cursor = shiftDateKey(cursor, -1);
  }

  // Compute historical best streak across all active dates
  let bestStreakDays = 0;
  let run = 0;
  let prevDayMs = 0;
  for (const dateKey of sortedDates) {
    const dayMs = parseDateKeyUtcMidday(dateKey);
    if (prevDayMs > 0 && Math.round((dayMs - prevDayMs) / 86_400_000) === 1) {
      run += 1;
    } else {
      run = 1;
    }
    if (run > bestStreakDays) bestStreakDays = run;
    prevDayMs = dayMs;
  }

  return {
    currentStreakDays,
    bestStreakDays: Math.max(bestStreakDays, currentStreakDays),
    activeToday,
    dailyMissionDoneToday,
    totalActiveDays: activeDateSet.size,
    todayDateKey: todayKey,
  };
}

/**
 * Picks 5 varied daily mission questions seeded deterministically by date + optional reroll counter.
 */
export function pickDailyMissionQuestions(
  pool: readonly Question[],
  dateKey: string = getLocalDateKey(),
  rerollSeed: number = 0
): Question[] {
  if (pool.length === 0) return [];
  const seed = hashStringSeed(`daily-mission:${dateKey}:${rerollSeed}`);
  const rng = mulberry32(seed);
  const shuffled = shuffleArray(pool, rng);

  const selected: Question[] = [];
  const usedIds = new Set<string>();
  const usedCategories = new Set<string>();

  // First pass: prefer distinct categories/principles for a balanced 5-question challenge
  for (const q of shuffled) {
    if (selected.length >= DAILY_MISSION_QUESTION_COUNT) break;
    const catKey = q.dtmSubject ?? q.sertifikatModuleId ?? q.cat;
    if (!usedIds.has(q.id) && !usedCategories.has(catKey)) {
      usedIds.add(q.id);
      usedCategories.add(catKey);
      selected.push(q);
    }
  }

  // Second pass: fill remaining slots up to 5
  for (const q of shuffled) {
    if (selected.length >= DAILY_MISSION_QUESTION_COUNT) break;
    if (!usedIds.has(q.id)) {
      usedIds.add(q.id);
      selected.push(q);
    }
  }

  return selected;
}
