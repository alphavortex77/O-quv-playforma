import test from "node:test";
import assert from "node:assert/strict";
import {
  clampDailyQuestionTarget,
  computeWeeklyGoalProgress,
  DEFAULT_DAILY_QUESTION_TARGET,
  loadDailyQuestionTarget,
  saveDailyQuestionTarget,
} from "./weeklyGoal";
import type { AttemptRecord } from "../types/quiz";

function makeMemoryStorage(): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear() {
      map.clear();
    },
    getItem(key: string) {
      return map.get(key) ?? null;
    },
    key(index: number) {
      return Array.from(map.keys())[index] ?? null;
    },
    removeItem(key: string) {
      map.delete(key);
    },
    setItem(key: string, value: string) {
      map.set(key, value);
    },
  };
}

function makeAttempt(id: string, completedAt: number, correct: number, wrong = 0, blank = 0): AttemptRecord {
  return {
    id,
    title: `Sinov ${id}`,
    kind: "quick",
    mode: "instant",
    completedAt,
    elapsedSeconds: 120,
    score: correct,
    maxScore: correct + wrong + blank,
    percentage: Math.round((correct / Math.max(1, correct + wrong + blank)) * 100),
    correct,
    wrong,
    blank,
    byCategory: {
      combat: { cat: "combat", total: 0, correct: 0, wrong: 0, blank: 0, score: 0, maxScore: 0 },
      moral: { cat: "moral", total: 0, correct: 0, wrong: 0, blank: 0, score: 0, maxScore: 0 },
      logic: { cat: "logic", total: 0, correct: 0, wrong: 0, blank: 0, score: 0, maxScore: 0 },
      math: { cat: "math", total: 0, correct: 0, wrong: 0, blank: 0, score: 0, maxScore: 0 },
      physics: { cat: "physics", total: 0, correct: 0, wrong: 0, blank: 0, score: 0, maxScore: 0 },
      weapons: { cat: "weapons", total: 0, correct: 0, wrong: 0, blank: 0, score: 0, maxScore: 0 },
    },
    wrongQuestionIds: [],
  };
}

test("weeklyGoal clamps targets and persists to storage", () => {
  const storage = makeMemoryStorage();
  assert.equal(loadDailyQuestionTarget(storage), DEFAULT_DAILY_QUESTION_TARGET);
  assert.equal(clampDailyQuestionTarget(2), 5);
  assert.equal(clampDailyQuestionTarget(450), 200);

  const saved = saveDailyQuestionTarget(35, storage);
  assert.equal(saved, 35);
  assert.equal(loadDailyQuestionTarget(storage), 35);
});

test("computeWeeklyGoalProgress aggregates real today and 7-day question totals", () => {
  const now = new Date(2026, 4, 15, 14, 0, 0).getTime();
  const yesterday = new Date(2026, 4, 14, 18, 30, 0).getTime();
  const tenDaysAgo = new Date(2026, 4, 2, 10, 0, 0).getTime();

  const history: AttemptRecord[] = [
    makeAttempt("today-1", now - 30 * 60 * 1000, 12, 3, 0),
    makeAttempt("today-2", now - 10 * 60 * 1000, 10, 0, 0),
    makeAttempt("yday-1", yesterday, 15, 5, 0),
    makeAttempt("old-1", tenDaysAgo, 90, 10, 0),
  ];

  const summary = computeWeeklyGoalProgress(history, 20, now);
  assert.equal(summary.dailyTarget, 20);
  assert.equal(summary.todaySolved, 25);
  assert.equal(summary.todayRemaining, 0);
  assert.equal(summary.todayProgressPct, 100);
  assert.equal(summary.todayCompleted, true);
  assert.equal(summary.weeklySolved, 45);
  assert.equal(summary.weeklyTargetTotal, 140);
  assert.equal(summary.activeDaysCount, 2);
  assert.equal(summary.completedDaysCount, 2);
  assert.equal(summary.weekDays.length, 7);
  assert.equal(summary.weekDays[6].isToday, true);
  assert.equal(summary.weekDays[6].solvedQuestions, 25);
  assert.equal(summary.weekDays[5].solvedQuestions, 20);
});
