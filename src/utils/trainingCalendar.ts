import type { AttemptRecord } from "../types/quiz";

export const UZ_MONTH_NAMES = [
  "Yanvar",
  "Fevral",
  "Mart",
  "Aprel",
  "May",
  "Iyun",
  "Iyul",
  "Avgust",
  "Sentyabr",
  "Oktyabr",
  "Noyabr",
  "Dekabr",
] as const;

export const UZ_WEEKDAYS = ["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"] as const;

export interface AcademyDailyTaskTemplate {
  id: string;
  label: string;
  targetMinutes: number;
}

export const DEFAULT_ACADEMY_TASKS: readonly AcademyDailyTaskTemplate[] = [
  {
    id: "task-huquq",
    label: "Konstitutsiya va Ta’lim qonuni asoslari takrori",
    targetMinutes: 25,
  },
  {
    id: "task-stem",
    label: "Fan va Texnologiya (STEM) modullari tahlili",
    targetMinutes: 20,
  },
  {
    id: "task-mantiq",
    label: "Mantiqiy tahlil va aniq fanlar tezlik mashqi",
    targetMinutes: 20,
  },
  {
    id: "task-xato",
    label: "Xatolar fondidagi murakkab savollarni qayta yechish",
    targetMinutes: 15,
  },
];

export interface CustomCalendarTask {
  id: string;
  label: string;
  done: boolean;
}

export interface CalendarDayRecord {
  completedDefaultIds: string[];
  customTasks: CustomCalendarTask[];
}

export type CalendarStore = Record<string, CalendarDayRecord>;

export interface CalendarDaySummary {
  dateKey: string;
  dayNum: number;
  inMonth: boolean;
  isToday: boolean;
  attemptsCount: number;
  bestPct: number | null;
  completedTasks: number;
  totalTasks: number;
  isActiveDay: boolean;
}

export function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function parseDateKey(dateKey: string): Date {
  const [y, m, d] = dateKey.split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function formatUzDateLabel(dateKey: string): string {
  const dt = parseDateKey(dateKey);
  const monthName = UZ_MONTH_NAMES[dt.getMonth()] ?? "";
  return `${dt.getDate()}-${monthName}, ${dt.getFullYear()}`;
}

export function getDayRecord(
  store: CalendarStore,
  dateKey: string
): CalendarDayRecord {
  return (
    store[dateKey] ?? {
      completedDefaultIds: [],
      customTasks: [],
    }
  );
}

export function toggleDefaultTaskForDay(
  store: CalendarStore,
  dateKey: string,
  taskId: string
): CalendarStore {
  const cur = getDayRecord(store, dateKey);
  const exists = cur.completedDefaultIds.includes(taskId);
  const nextIds = exists
    ? cur.completedDefaultIds.filter((id) => id !== taskId)
    : [...cur.completedDefaultIds, taskId];
  return {
    ...store,
    [dateKey]: {
      ...cur,
      completedDefaultIds: nextIds,
    },
  };
}

export function addCustomTaskForDay(
  store: CalendarStore,
  dateKey: string,
  rawLabel: string
): CalendarStore {
  const label = rawLabel.trim();
  if (!label) return store;
  const cur = getDayRecord(store, dateKey);
  const newTask: CustomCalendarTask = {
    id: `custom-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
    label,
    done: false,
  };
  return {
    ...store,
    [dateKey]: {
      ...cur,
      customTasks: [...cur.customTasks, newTask],
    },
  };
}

export function toggleCustomTaskForDay(
  store: CalendarStore,
  dateKey: string,
  customId: string
): CalendarStore {
  const cur = getDayRecord(store, dateKey);
  return {
    ...store,
    [dateKey]: {
      ...cur,
      customTasks: cur.customTasks.map((t) =>
        t.id === customId ? { ...t, done: !t.done } : t
      ),
    },
  };
}

export function removeCustomTaskForDay(
  store: CalendarStore,
  dateKey: string,
  customId: string
): CalendarStore {
  const cur = getDayRecord(store, dateKey);
  return {
    ...store,
    [dateKey]: {
      ...cur,
      customTasks: cur.customTasks.filter((t) => t.id !== customId),
    },
  };
}

export function groupAttemptsByDate(
  history: readonly AttemptRecord[]
): Record<string, AttemptRecord[]> {
  const map: Record<string, AttemptRecord[]> = {};
  for (const rec of history) {
    const key = toDateKey(new Date(rec.completedAt));
    if (!map[key]) map[key] = [];
    map[key].push(rec);
  }
  return map;
}

export function buildMonthCalendarGrid(
  year: number,
  monthIndex: number,
  store: CalendarStore,
  history: readonly AttemptRecord[],
  todayKey: string
): CalendarDaySummary[] {
  const attemptsMap = groupAttemptsByDate(history);
  const firstOfMonth = new Date(year, monthIndex, 1);
  // Monday = 0 ... Sunday = 6
  const startWeekday = (firstOfMonth.getDay() + 6) % 7;
  const gridStart = new Date(year, monthIndex, 1 - startWeekday);

  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const totalCells = startWeekday + daysInMonth > 35 ? 42 : 35;

  const cells: CalendarDaySummary[] = [];
  for (let i = 0; i < totalCells; i++) {
    const dt = new Date(
      gridStart.getFullYear(),
      gridStart.getMonth(),
      gridStart.getDate() + i
    );
    const dateKey = toDateKey(dt);
    const rec = getDayRecord(store, dateKey);
    const dayAttempts = attemptsMap[dateKey] ?? [];
    const bestPct =
      dayAttempts.length > 0
        ? Math.max(...dayAttempts.map((a) => a.percentage))
        : null;

    const completedTasks =
      rec.completedDefaultIds.length +
      rec.customTasks.filter((t) => t.done).length;
    const totalTasks = DEFAULT_ACADEMY_TASKS.length + rec.customTasks.length;

    cells.push({
      dateKey,
      dayNum: dt.getDate(),
      inMonth: dt.getMonth() === monthIndex,
      isToday: dateKey === todayKey,
      attemptsCount: dayAttempts.length,
      bestPct,
      completedTasks,
      totalTasks,
      isActiveDay: completedTasks > 0 || dayAttempts.length > 0,
    });
  }
  return cells;
}

export function computeCalendarActiveStreak(
  store: CalendarStore,
  history: readonly AttemptRecord[],
  todayKey: string
): number {
  const attemptsMap = groupAttemptsByDate(history);
  const isDateActive = (key: string) => {
    const rec = getDayRecord(store, key);
    const done =
      rec.completedDefaultIds.length +
      rec.customTasks.filter((t) => t.done).length;
    return done > 0 || (attemptsMap[key]?.length ?? 0) > 0;
  };

  let cursor = parseDateKey(todayKey);
  if (!isDateActive(todayKey)) {
    // Allow streak to continue from yesterday if today hasn't started yet
    cursor = new Date(
      cursor.getFullYear(),
      cursor.getMonth(),
      cursor.getDate() - 1
    );
    if (!isDateActive(toDateKey(cursor))) return 0;
  }

  let streak = 0;
  while (streak < 365) {
    const k = toDateKey(cursor);
    if (!isDateActive(k)) break;
    streak += 1;
    cursor = new Date(
      cursor.getFullYear(),
      cursor.getMonth(),
      cursor.getDate() - 1
    );
  }
  return streak;
}
