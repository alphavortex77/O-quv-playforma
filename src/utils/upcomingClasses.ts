import type { ScheduledClassInput, ScheduledClassItem } from "../types/platform";
import type { AppView } from "../types/quiz";

export const UZBEK_MONTH_NAMES = [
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

export const UZBEK_SHORT_WEEKDAYS = [
  "Du",
  "Se",
  "Ch",
  "Pa",
  "Ju",
  "Sh",
  "Ya",
] as const;

export const CLASS_TARGET_VIEW_LABELS: Record<AppView, string> = {
  platform: "Asosiy sahifa",
  dashboard: "Samaradorlik",
  community: "Hamjamiyat",
  home: "Akademik Modullar",
  dtm: "DTM Trening",
  sertifikat: "Milliy Sertifikat",
  audiobooks: "Audio Kitoblar",
  tickets: "Kompleks Biletlar",
  qurollar: "Fan va Texnologiya",
  "academy-docs": "Huquq va Konspektlar",
  catalog: "Savollar Katalogi",
  profile: "Mening Profilim",
  owner: "Boshqaruv paneli",
  quiz: "Test",
  result: "Natija",
};

export const CLASS_TARGET_VIEWS: readonly AppView[] = [
  "home",
  "dtm",
  "sertifikat",
  "audiobooks",
  "tickets",
  "qurollar",
  "academy-docs",
  "catalog",
  "community",
  "platform",
];

/**
 * Computes YYYY-MM-DD in Asia/Tashkent timezone reliably regardless of browser timezone.
 */
export function getTashkentTodayKey(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tashkent",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);

  const year = parts.find((p) => p.type === "year")?.value ?? "2026";
  const month = parts.find((p) => p.type === "month")?.value ?? "01";
  const day = parts.find((p) => p.type === "day")?.value ?? "01";
  return `${year}-${month}-${day}`;
}

export function formatUzbekMonthTitle(year: number, monthIndex: number): string {
  const safeMonth = ((monthIndex % 12) + 12) % 12;
  return `${UZBEK_MONTH_NAMES[safeMonth]} ${year}`;
}

export function formatUzbekDateLabel(dateKey: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) return dateKey;
  const [, mm, dd] = dateKey.split("-");
  const monthIdx = Number(mm) - 1;
  const dayNum = Number(dd);
  const monthName = UZBEK_MONTH_NAMES[monthIdx] ?? mm;
  return `${dayNum}-${monthName.toLowerCase()}`;
}

export interface CalendarGridCell {
  dateKey: string;
  dayNumber: number;
  inCurrentMonth: boolean;
}

/**
 * Generates a 42-cell (6-week, Monday-first) grid for any (year, monthIndex 0..11).
 */
export function buildCalendarMonthGrid(year: number, monthIndex: number): CalendarGridCell[] {
  const firstDayUtc = new Date(Date.UTC(year, monthIndex, 1));
  // JS getUTCDay: 0=Sun..6=Sat -> Monday-first 0..6
  const mondayFirstOffset = (firstDayUtc.getUTCDay() + 6) % 7;
  const startUtcMs = firstDayUtc.getTime() - mondayFirstOffset * 86400000;

  const cells: CalendarGridCell[] = [];
  for (let i = 0; i < 42; i++) {
    const cellDate = new Date(startUtcMs + i * 86400000);
    const y = cellDate.getUTCFullYear();
    const m = String(cellDate.getUTCMonth() + 1).padStart(2, "0");
    const d = String(cellDate.getUTCDate()).padStart(2, "0");
    cells.push({
      dateKey: `${y}-${m}-${d}`,
      dayNumber: cellDate.getUTCDate(),
      inCurrentMonth: cellDate.getUTCFullYear() === year && cellDate.getUTCMonth() === monthIndex,
    });
  }
  return cells;
}

export function sortClassesChronologically(classes: readonly ScheduledClassItem[]): ScheduledClassItem[] {
  return [...classes].sort((a, b) => {
    const dateCmp = a.dateKey.localeCompare(b.dateKey);
    if (dateCmp !== 0) return dateCmp;
    return a.startTime.localeCompare(b.startTime);
  });
}

export function filterClassesForCalendarView(
  classes: readonly ScheduledClassItem[],
  options: {
    selectedDateKey: string | null;
    todayKey: string;
    includeUnpublished?: boolean;
  }
): ScheduledClassItem[] {
  const visible = classes.filter((item) => options.includeUnpublished || item.published);
  const sorted = sortClassesChronologically(visible);

  if (options.selectedDateKey) {
    return sorted.filter((item) => item.dateKey === options.selectedDateKey);
  }

  return sorted.filter((item) => item.dateKey >= options.todayKey);
}

export function getScheduledDateSet(
  classes: readonly ScheduledClassItem[],
  includeUnpublished = false
): Set<string> {
  const set = new Set<string>();
  for (const item of classes) {
    if (includeUnpublished || item.published) {
      set.add(item.dateKey);
    }
  }
  return set;
}

export function validateScheduledClassInput(
  input: Partial<ScheduledClassInput>
): { ok: true; value: Required<ScheduledClassInput> } | { ok: false; error: string; field: keyof ScheduledClassInput } {
  const title = typeof input.title === "string" ? input.title.trim() : "";
  if (title.length < 3 || title.length > 140) {
    return {
      ok: false,
      field: "title",
      error: "Dars nomi 3 tadan 140 tagacha belgidan iborat bo‘lishi kerak.",
    };
  }

  const subject = typeof input.subject === "string" ? input.subject.trim() : "";
  if (subject.length < 2 || subject.length > 90) {
    return {
      ok: false,
      field: "subject",
      error: "Fan yoki yo‘nalish nomini kiriting (kamida 2 belgi).",
    };
  }

  const dateKey = typeof input.dateKey === "string" ? input.dateKey.trim() : "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) {
    return {
      ok: false,
      field: "dateKey",
      error: "Sana YYYY-MM-DD formatida tanlanishi shart.",
    };
  }

  const startTime = typeof input.startTime === "string" ? input.startTime.trim() : "";
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(startTime)) {
    return {
      ok: false,
      field: "startTime",
      error: "Vaqt 00:00–23:59 oralig‘ida HH:MM formatida bo‘lishi kerak.",
    };
  }

  const durationMinutes = Number(input.durationMinutes);
  if (!Number.isFinite(durationMinutes) || durationMinutes < 10 || durationMinutes > 360) {
    return {
      ok: false,
      field: "durationMinutes",
      error: "Davomiylik 10 dan 360 daqiqagacha bo‘lishi kerak.",
    };
  }

  const targetView: AppView =
    input.targetView && CLASS_TARGET_VIEWS.includes(input.targetView)
      ? input.targetView
      : "home";

  const description = typeof input.description === "string" ? input.description.trim().slice(0, 400) : "";

  return {
    ok: true,
    value: {
      title,
      subject,
      dateKey,
      startTime,
      durationMinutes: Math.round(durationMinutes),
      description,
      targetView,
      published: input.published !== undefined ? Boolean(input.published) : true,
    },
  };
}
