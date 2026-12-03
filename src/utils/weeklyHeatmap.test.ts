import test from "node:test";
import assert from "node:assert/strict";
import type { AttemptRecord, CategoryId, CategoryScoreStat } from "../types/quiz";
import { classifyHeatmapLevel, computeWeeklyHeatmapData } from "./weeklyHeatmap";

function makeAttempt(overrides: Partial<AttemptRecord>): AttemptRecord {
  const emptyCats = {} as Record<CategoryId, CategoryScoreStat>;
  return {
    id: `att-${Math.random()}`,
    title: "Test mashg'uloti",
    kind: "ticket",
    mode: "instant",
    completedAt: Date.now(),
    elapsedSeconds: 120,
    score: 8,
    maxScore: 10,
    percentage: 80,
    correct: 8,
    wrong: 2,
    blank: 0,
    byCategory: emptyCats,
    wrongQuestionIds: [],
    ...overrides,
  };
}

test("classifyHeatmapLevel maps solved question counts accurately", () => {
  assert.equal(classifyHeatmapLevel(0), 0);
  assert.equal(classifyHeatmapLevel(5), 1);
  assert.equal(classifyHeatmapLevel(9), 1);
  assert.equal(classifyHeatmapLevel(10), 2);
  assert.equal(classifyHeatmapLevel(24), 2);
  assert.equal(classifyHeatmapLevel(25), 3);
  assert.equal(classifyHeatmapLevel(60), 3);
});

test("computeWeeklyHeatmapData returns zeroed grid for empty history", () => {
  const anchor = new Date(2026, 10, 24, 14, 0, 0); // 2026-11-24
  const summary = computeWeeklyHeatmapData([], [], { weeks: 8, anchorDate: anchor });
  assert.equal(summary.cells.length, 56);
  assert.equal(summary.totalSolvedInRange, 0);
  assert.equal(summary.activeDaysInRange, 0);
  assert.equal(summary.cells.filter((c) => c.isToday).length, 1);
  assert.equal(summary.cells.find((c) => c.isToday)?.dateKey, "2026-11-24");
});

test("computeWeeklyHeatmapData aggregates real attempts across weeks", () => {
  const anchor = new Date(2026, 10, 24, 15, 0, 0); // Tue 2026-11-24
  const history: AttemptRecord[] = [
    makeAttempt({
      id: "a1",
      completedAt: new Date(2026, 10, 24, 10, 0, 0).getTime(),
      correct: 14,
      wrong: 2,
      percentage: 88,
    }),
    makeAttempt({
      id: "a2",
      completedAt: new Date(2026, 10, 24, 12, 30, 0).getTime(),
      correct: 12,
      wrong: 2,
      percentage: 86,
    }),
    makeAttempt({
      id: "a3",
      completedAt: new Date(2026, 10, 22, 9, 0, 0).getTime(),
      correct: 6,
      wrong: 1,
      percentage: 86,
    }),
  ];

  const summary = computeWeeklyHeatmapData(history, ["2026-11-20"], {
    weeks: 6,
    anchorDate: anchor,
  });

  assert.equal(summary.cells.length, 42);
  assert.equal(summary.activeDaysInRange, 3);
  assert.equal(summary.totalSolvedInRange, 16 + 14 + 7 + 5);
  const todayCell = summary.cells.find((c) => c.dateKey === "2026-11-24");
  assert.ok(todayCell);
  assert.equal(todayCell.solvedQuestions, 30);
  assert.equal(todayCell.attemptsCount, 2);
  assert.equal(todayCell.level, 3);
  assert.equal(todayCell.levelLabel, "Yuqori");
});
