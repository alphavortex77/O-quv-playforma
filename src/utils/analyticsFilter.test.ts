import test from "node:test";
import assert from "node:assert/strict";
import type { StoredAttemptSummary } from "../types/platform";
import { filterTelemetryAttemptsByRange } from "./analyticsFilter";

const NOW = new Date("2026-11-25T14:00:00Z").getTime();

const SAMPLE_ATTEMPTS: StoredAttemptSummary[] = [
  {
    id: "a1",
    userId: "u1",
    username: "dilshod",
    title: "DTM Blok #1",
    kind: "dtm",
    percentage: 90,
    score: 27,
    maxScore: 30,
    elapsedSeconds: 600,
    completedAt: NOW - 3600_000, // 1 hour ago (today)
  },
  {
    id: "a2",
    userId: "u2",
    username: "malika",
    title: "Bilet #2",
    kind: "ticket",
    percentage: 70,
    score: 77,
    maxScore: 110,
    elapsedSeconds: 1200,
    completedAt: NOW - 4 * 86_400_000, // 4 days ago (7d)
  },
  {
    id: "a3",
    userId: "u1",
    username: "dilshod",
    title: "Sertifikat",
    kind: "sertifikat",
    percentage: 60,
    score: 60,
    maxScore: 100,
    elapsedSeconds: 1800,
    completedAt: NOW - 20 * 86_400_000, // 20 days ago (30d)
  },
  {
    id: "a4",
    userId: "u3",
    username: "sardor",
    title: "Eski urinish",
    kind: "dtm",
    percentage: 40,
    score: 12,
    maxScore: 30,
    elapsedSeconds: 300,
    completedAt: NOW - 65 * 86_400_000, // 65 days ago (all only)
  },
];

test("filterTelemetryAttemptsByRange accurately buckets today, 7d, 30d, and all", () => {
  const todayStats = filterTelemetryAttemptsByRange(SAMPLE_ATTEMPTS, "today", NOW);
  assert.equal(todayStats.attemptsCount, 1);
  assert.equal(todayStats.averagePercentage, 90);

  const sevenDayStats = filterTelemetryAttemptsByRange(SAMPLE_ATTEMPTS, "7d", NOW);
  assert.equal(sevenDayStats.attemptsCount, 2);
  assert.equal(sevenDayStats.averagePercentage, 80);

  const thirtyDayStats = filterTelemetryAttemptsByRange(SAMPLE_ATTEMPTS, "30d", NOW);
  assert.equal(thirtyDayStats.attemptsCount, 3);
  assert.equal(thirtyDayStats.byKind.length, 3);

  const allStats = filterTelemetryAttemptsByRange(SAMPLE_ATTEMPTS, "all", NOW);
  assert.equal(allStats.attemptsCount, 4);
  assert.equal(allStats.totalStudyMinutes, Math.round((600 + 1200 + 1800 + 300) / 60));
});
