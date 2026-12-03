import test from "node:test";
import assert from "node:assert/strict";
import { GENERAL_ACADEMIC_LESSONS, STUDY_LESSONS } from "../data/learningModules";
import {
  DEFAULT_QUICK_DRILL_STATS,
  buildAcademicFlashcards,
  formatFocusTimer,
  recordQuickDrillResult,
  toggleMasteredCardId,
} from "./studyDeckEngine";

test("formatFocusTimer formats MM:SS cleanly including boundaries", () => {
  assert.equal(formatFocusTimer(25 * 60), "25:00");
  assert.equal(formatFocusTimer(65), "01:05");
  assert.equal(formatFocusTimer(0), "00:00");
  assert.equal(formatFocusTimer(-12), "00:00");
});

test("recordQuickDrillResult awards XP, increments streak, and adds combo bonus at 3+", () => {
  let state = DEFAULT_QUICK_DRILL_STATS;
  state = recordQuickDrillResult(state, true, 15);
  assert.equal(state.answered, 1);
  assert.equal(state.correct, 1);
  assert.equal(state.streak, 1);
  assert.equal(state.xpEarned, 15);

  state = recordQuickDrillResult(state, true, 15);
  state = recordQuickDrillResult(state, true, 15); // 3rd streak -> +5 combo bonus
  assert.equal(state.streak, 3);
  assert.equal(state.xpEarned, 50);

  state = recordQuickDrillResult(state, false, 15);
  assert.equal(state.streak, 0);
  assert.equal(state.bestStreak, 3);
  assert.equal(state.answered, 4);
});

test("buildAcademicFlashcards builds structured flashcards with military/dtm track filters and toggles mastery", () => {
  const cards = buildAcademicFlashcards(GENERAL_ACADEMIC_LESSONS);
  assert.ok(cards.length >= 6);
  for (const card of cards) {
    assert.ok(card.front.trim().length > 5);
    assert.ok(card.back.trim().length > 5);
  }

  const militaryOnly = buildAcademicFlashcards(STUDY_LESSONS, "military");
  assert.ok(militaryOnly.length >= 6);
  assert.ok(militaryOnly.every((c) => c.track === "military"));

  const dtmOnly = buildAcademicFlashcards(STUDY_LESSONS, "dtm");
  assert.ok(dtmOnly.length >= 6);
  assert.ok(dtmOnly.every((c) => c.track === "dtm"));

  const afterAdd = toggleMasteredCardId([], cards[0].id, true);
  assert.deepEqual(afterAdd, [cards[0].id]);
  const afterRemove = toggleMasteredCardId(afterAdd, cards[0].id, false);
  assert.deepEqual(afterRemove, []);
});
