import type { AttemptRecord } from "../types/quiz";

export const WEEKLY_GOAL_STORAGE_KEY = "oquv_platforma_daily_question_target_v1";
export const DEFAULT_DAILY_QUESTION_TARGET = 15;
export const MIN_DAILY_QUESTION_TARGET = 5;
export const MAX_DAILY_QUESTION_TARGET = 200;

export interface WeeklyGoalDayItem {
  dateKey: string;
  shortLabel: string;
  solvedQuestions: number;
  targetQuestions: number;
  progressPct: number;
  metTarget: boolean;
  isToday: boolean;
}

export interface WeeklyGoalSummary {
  dailyTarget: number;
  todaySolved: number;
  todayRemaining: number;
  todayProgressPct: number;
  todayCompleted: boolean;
  weeklySolved: number;
  weeklyTargetTotal: number;
  weeklyProgressPct: number;
  activeDaysCount: number;
  completedDaysCount: number;
  weekDays: WeeklyGoalDayItem[];
}

const UZ_WEEKDAY_SHORT: readonly string[] = ["Yak", "Du", "Se", "Cho", "Pa", "Ju", "Sha"];

export function clampDailyQuestionTarget(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_DAILY_QUESTION_TARGET;
  return Math.max(
    MIN_DAILY_QUESTION_TARGET,
    Math.min(MAX_DAILY_QUESTION_TARGET, Math.round(value))
  );
}

export function loadDailyQuestionTarget(storage?: Pick<Storage, "getItem"> | null): number {
  const store =
    storage !== undefined
      ? storage
      : typeof window !== "undefined"
        ? window.localStorage
        : null;
  if (!store) return DEFAULT_DAILY_QUESTION_TARGET;
  try {
    const raw = store.getItem(WEEKLY_GOAL_STORAGE_KEY);
    if (!raw) return DEFAULT_DAILY_QUESTION_TARGET;
    const parsed = Number(raw);
    return Number.isFinite(parsed)
      ? clampDailyQuestionTarget(parsed)
      : DEFAULT_DAILY_QUESTION_TARGET;
  } catch {
    return DEFAULT_DAILY_QUESTION_TARGET;
  }
}

export function saveDailyQuestionTarget(
  target: number,
  storage?: Pick<Storage, "setItem"> | null
): number {
  const clamped = clampDailyQuestionTarget(target);
  const store =
    storage !== undefined
      ? storage
      : typeof window !== "undefined"
        ? window.localStorage
        : null;
  if (store) {
    try {
      store.setItem(WEEKLY_GOAL_STORAGE_KEY, String(clamped));
    } catch {
      // ignore storage quota failures
    }
  }
  return clamped;
}

export function toLocalDateKey(timestampMs: number): string {
  const d = new Date(timestampMs);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function countAttemptQuestions(attempt: AttemptRecord): number {
  const correct = Math.max(0, Number(attempt.correct) || 0);
  const wrong = Math.max(0, Number(attempt.wrong) || 0);
  const blank = Math.max(0, Number(attempt.blank) || 0);
  return correct + wrong + blank;
}

/**
 * Computes real today and trailing 7-day question-solving progress strictly from user history.
 */
export function computeWeeklyGoalProgress(
  history: readonly AttemptRecord[],
  dailyTargetInput: number,
  nowMs: number = Date.now()
): WeeklyGoalSummary {
  const dailyTarget = clampDailyQuestionTarget(dailyTargetInput);
  const anchor = new Date(nowMs);
  anchor.setHours(12, 0, 0, 0);

  const dayCounts = new Map<string, number>();
  for (const rec of history) {
    const ts = Number(rec.completedAt);
    if (!Number.isFinite(ts) || ts <= 0) continue;
    const key = toLocalDateKey(ts);
    const prev = dayCounts.get(key) ?? 0;
    dayCounts.set(key, prev + countAttemptQuestions(rec));
  }

  const weekDays: WeeklyGoalDayItem[] = [];
  let weeklySolved = 0;
  let activeDaysCount = 0;
  let completedDaysCount = 0;

  for (let offset = 6; offset >= 0; offset--) {
    const d = new Date(anchor.getTime() - offset * 24 * 60 * 60 * 1000);
    const dateKey = toLocalDateKey(d.getTime());
    const solved = dayCounts.get(dateKey) ?? 0;
    const progressPct = Math.min(100, Math.round((solved / dailyTarget) * 100));
    const metTarget = solved >= dailyTarget;
    if (solved > 0) activeDaysCount++;
    if (metTarget) completedDaysCount++;
    weeklySolved += solved;

    weekDays.push({
      dateKey,
      shortLabel: UZ_WEEKDAY_SHORT[d.getDay()],
      solvedQuestions: solved,
      targetQuestions: dailyTarget,
      progressPct,
      metTarget,
      isToday: offset === 0,
    });
  }

  const todayItem = weekDays[weekDays.length - 1];
  const todaySolved = todayItem ? todayItem.solvedQuestions : 0;
  const todayRemaining = Math.max(0, dailyTarget - todaySolved);
  const todayProgressPct = Math.min(100, Math.round((todaySolved / dailyTarget) * 100));
  const weeklyTargetTotal = dailyTarget * 7;
  const weeklyProgressPct = Math.min(100, Math.round((weeklySolved / weeklyTargetTotal) * 100));

  return {
    dailyTarget,
    todaySolved,
    todayRemaining,
    todayProgressPct,
    todayCompleted: todaySolved >= dailyTarget,
    weeklySolved,
    weeklyTargetTotal,
    weeklyProgressPct,
    activeDaysCount,
    completedDaysCount,
    weekDays,
  };
}
