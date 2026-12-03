import assert from "node:assert/strict";
import test from "node:test";
import type { ScheduledClassItem } from "../types/platform.ts";
import {
  buildCalendarMonthGrid,
  filterClassesForCalendarView,
  formatUzbekDateLabel,
  formatUzbekMonthTitle,
  getScheduledDateSet,
  getTashkentTodayKey,
  validateScheduledClassInput,
} from "./upcomingClasses.ts";

function makeClass(overrides: Partial<ScheduledClassItem>): ScheduledClassItem {
  return {
    id: overrides.id ?? "cls-1",
    title: overrides.title ?? "Taktik tayyorgarlik",
    subject: overrides.subject ?? "Harbiy Akademiya",
    dateKey: overrides.dateKey ?? "2026-11-25",
    startTime: overrides.startTime ?? "14:00",
    durationMinutes: overrides.durationMinutes ?? 60,
    description: overrides.description ?? "",
    targetView: overrides.targetView ?? "home",
    published: overrides.published ?? true,
    createdBy: overrides.createdBy ?? "alpha",
    createdAt: 1700000000000,
    updatedAt: 1700000000000,
  };
}

test("getTashkentTodayKey respects UTC+5 Asia/Tashkent boundary", () => {
  // 2026-11-23 20:30 UTC is 2026-11-24 01:30 in Asia/Tashkent
  const d = new Date("2026-11-23T20:30:00.000Z");
  assert.equal(getTashkentTodayKey(d), "2026-11-24");
});

test("formatUzbekMonthTitle & formatUzbekDateLabel format Uzbek Latin dates cleanly", () => {
  assert.equal(formatUzbekMonthTitle(2026, 10), "Noyabr 2026");
  assert.equal(formatUzbekDateLabel("2026-11-24"), "24-noyabr");
});

test("buildCalendarMonthGrid produces 42 cells starting on Monday", () => {
  // November 2026: Nov 1 is Sunday -> Monday-first offset is 6 -> starts on Oct 26
  const cells = buildCalendarMonthGrid(2026, 10);
  assert.equal(cells.length, 42);
  assert.equal(cells[0].dateKey, "2026-10-26");
  assert.equal(cells[0].inCurrentMonth, false);
  assert.equal(cells[6].dateKey, "2026-11-01");
  assert.equal(cells[6].inCurrentMonth, true);
});

test("filterClassesForCalendarView handles empty real state cleanly without invented defaults", () => {
  const res = filterClassesForCalendarView([], {
    selectedDateKey: null,
    todayKey: "2026-11-23",
  });
  assert.deepEqual(res, []);
});

test("filterClassesForCalendarView sorts chronologically, filters past dates & respects published flag", () => {
  const sample: ScheduledClassItem[] = [
    makeClass({ id: "past", dateKey: "2026-11-20", startTime: "09:00" }),
    makeClass({ id: "c2", dateKey: "2026-11-25", startTime: "16:30" }),
    makeClass({ id: "c1", dateKey: "2026-11-25", startTime: "10:00" }),
    makeClass({ id: "draft", dateKey: "2026-11-26", startTime: "11:00", published: false }),
  ];

  const upcomingPublic = filterClassesForCalendarView(sample, {
    selectedDateKey: null,
    todayKey: "2026-11-23",
  });
  assert.deepEqual(
    upcomingPublic.map((c) => c.id),
    ["c1", "c2"]
  );

  const selectedDay = filterClassesForCalendarView(sample, {
    selectedDateKey: "2026-11-25",
    todayKey: "2026-11-23",
  });
  assert.deepEqual(
    selectedDay.map((c) => c.id),
    ["c1", "c2"]
  );

  const dateSet = getScheduledDateSet(sample, false);
  assert.equal(dateSet.has("2026-11-25"), true);
  assert.equal(dateSet.has("2026-11-26"), false);
});

test("validateScheduledClassInput enforces required fields, date, HH:MM time, and duration", () => {
  const bad = validateScheduledClassInput({
    title: "ab",
    subject: "Fizika",
    dateKey: "2026-11-25",
    startTime: "10:00",
    durationMinutes: 45,
    targetView: "dtm",
  });
  assert.equal(bad.ok, false);

  const badTime = validateScheduledClassInput({
    title: "DTM Fizika",
    subject: "Fizika",
    dateKey: "2026-11-25",
    startTime: "25:99",
    durationMinutes: 45,
    targetView: "dtm",
  });
  assert.equal(badTime.ok, false);

  const good = validateScheduledClassInput({
    title: "  DTM Fizika · Dinamika  ",
    subject: "Fizika",
    dateKey: "2026-11-25",
    startTime: "18:30",
    durationMinutes: 60,
    description: "Nyuton qonunlari amaliy mashg‘ulot",
    targetView: "dtm",
    published: true,
  });
  assert.equal(good.ok, true);
  if (good.ok) {
    assert.equal(good.value.title, "DTM Fizika · Dinamika");
    assert.equal(good.value.durationMinutes, 60);
    assert.equal(good.value.targetView, "dtm");
  }
});
