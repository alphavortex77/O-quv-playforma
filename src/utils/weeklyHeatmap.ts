import type { AttemptRecord } from "../types/quiz";
import { getLocalDateKey } from "./dailyMission";

export type HeatmapLevel = 0 | 1 | 2 | 3;

export interface HeatmapDayCell {
  dateKey: string;
  labelUz: string;
  weekIndex: number;
  dayOfWeek: number; // 0 = Dushanba .. 6 = Yakshanba
  solvedQuestions: number;
  attemptsCount: number;
  avgAccuracyPct: number | null;
  level: HeatmapLevel;
  levelLabel: string;
  isToday: boolean;
}

export interface WeeklyHeatmapSummary {
  cells: HeatmapDayCell[];
  weeksCount: number;
  totalSolvedInRange: number;
  activeDaysInRange: number;
  maxDailySolved: number;
}

const UZ_MONTHS_SHORT = [
  "yan",
  "fev",
  "mar",
  "apr",
  "may",
  "iyn",
  "iyl",
  "avg",
  "sen",
  "okt",
  "noy",
  "dek",
] as const;

export const HEATMAP_WEEKDAY_LABELS = [
  "Du",
  "Se",
  "Ch",
  "Pa",
  "Ju",
  "Sh",
  "Ya",
] as const;

export const HEATMAP_LEVEL_LABELS: Record<HeatmapLevel, string> = {
  0: "Faollik yo‘q",
  1: "Past",
  2: "O‘rta",
  3: "Yuqori",
};

function parseDateKeyLocal(dateKey: string): Date {
  const [y, m, d] = dateKey.split("-").map(Number);
  return new Date(y || 2026, (m || 1) - 1, d || 1, 12, 0, 0, 0);
}

function formatUzShortDate(date: Date): string {
  const day = date.getDate();
  const month = UZ_MONTHS_SHORT[date.getMonth()] ?? "yan";
  return `${day}-${month}`;
}

export function classifyHeatmapLevel(solvedQuestions: number): HeatmapLevel {
  if (solvedQuestions <= 0) return 0;
  if (solvedQuestions < 10) return 1;
  if (solvedQuestions < 25) return 2;
  return 3;
}

/**
 * Pure aggregator building an N-week (default 14 weeks = 98 days) heatmap strictly
 * from real user test attempts (`history`) and daily mission completions (`dailyDates`).
 */
export function computeWeeklyHeatmapData(
  history: readonly AttemptRecord[],
  dailyCompletedDates: readonly string[] = [],
  options?: { weeks?: number; anchorDate?: Date }
): WeeklyHeatmapSummary {
  const weeks = Math.max(4, Math.min(26, options?.weeks ?? 14));
  const anchor = options?.anchorDate ? new Date(options.anchorDate) : new Date();
  const todayKey = getLocalDateKey(anchor.getTime());

  // Find Monday of the current week
  const anchorNoon = new Date(
    anchor.getFullYear(),
    anchor.getMonth(),
    anchor.getDate(),
    12,
    0,
    0,
    0
  );
  const jsDow = anchorNoon.getDay(); // 0=Sun..6=Sat
  const mondayOffset = jsDow === 0 ? -6 : 1 - jsDow;
  const currentMonday = new Date(anchorNoon);
  currentMonday.setDate(anchorNoon.getDate() + mondayOffset);

  const startMonday = new Date(currentMonday);
  startMonday.setDate(currentMonday.getDate() - (weeks - 1) * 7);

  // Aggregate attempts by local YYYY-MM-DD
  const byDate = new Map<
    string,
    { solved: number; attempts: number; pctSum: number }
  >();

  for (const rec of history) {
    if (!rec || typeof rec.completedAt !== "number") continue;
    const key = getLocalDateKey(rec.completedAt);
    const answered = Math.max(0, (rec.correct ?? 0) + (rec.wrong ?? 0));
    const cur = byDate.get(key) ?? { solved: 0, attempts: 0, pctSum: 0 };
    cur.solved += answered > 0 ? answered : Math.max(1, rec.maxScore ?? 0);
    cur.attempts += 1;
    cur.pctSum += Number.isFinite(rec.percentage) ? rec.percentage : 0;
    byDate.set(key, cur);
  }

  for (const dk of dailyCompletedDates) {
    if (typeof dk !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(dk)) continue;
    if (!byDate.has(dk)) {
      byDate.set(dk, { solved: 5, attempts: 1, pctSum: 100 });
    }
  }

  const cells: HeatmapDayCell[] = [];
  let totalSolvedInRange = 0;
  let activeDaysInRange = 0;
  let maxDailySolved = 0;

  for (let w = 0; w < weeks; w += 1) {
    for (let d = 0; d < 7; d += 1) {
      const cellDate = new Date(startMonday);
      cellDate.setDate(startMonday.getDate() + w * 7 + d);
      const dateKey = getLocalDateKey(cellDate.getTime());
      const stats = byDate.get(dateKey);
      const solved = stats?.solved ?? 0;
      const attemptsCount = stats?.attempts ?? 0;
      const avgAccuracyPct =
        attemptsCount > 0 ? Math.round((stats?.pctSum ?? 0) / attemptsCount) : null;
      const level = classifyHeatmapLevel(solved);

      if (solved > 0) {
        totalSolvedInRange += solved;
        activeDaysInRange += 1;
        if (solved > maxDailySolved) maxDailySolved = solved;
      }

      cells.push({
        dateKey,
        labelUz: formatUzShortDate(parseDateKeyLocal(dateKey)),
        weekIndex: w,
        dayOfWeek: d,
        solvedQuestions: solved,
        attemptsCount,
        avgAccuracyPct,
        level,
        levelLabel: HEATMAP_LEVEL_LABELS[level],
        isToday: dateKey === todayKey,
      });
    }
  }

  return {
    cells,
    weeksCount: weeks,
    totalSolvedInRange,
    activeDaysInRange,
    maxDailySolved,
  };
}
