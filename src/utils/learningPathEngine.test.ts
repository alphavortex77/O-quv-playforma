import test from "node:test";
import assert from "node:assert/strict";
import { STUDY_LESSONS } from "../data/learningModules";
import type { AttemptRecord, CategoryId, CategoryScoreStat } from "../types/quiz";
import {
  buildWeakCategoryStudyPlan,
  evaluateLessonCheck,
  getRecommendedNextLesson,
  MILITARY_CURRICULUM_STAGES,
  parseRangeMeters,
} from "./learningPathEngine";

function emptyCategories(): Record<CategoryId, CategoryScoreStat> {
  return {
    combat: { cat: "combat", total: 0, correct: 0, wrong: 0, blank: 0, score: 0, maxScore: 0 },
    moral: { cat: "moral", total: 0, correct: 0, wrong: 0, blank: 0, score: 0, maxScore: 0 },
    logic: { cat: "logic", total: 0, correct: 0, wrong: 0, blank: 0, score: 0, maxScore: 0 },
    math: { cat: "math", total: 0, correct: 0, wrong: 0, blank: 0, score: 0, maxScore: 0 },
    physics: { cat: "physics", total: 0, correct: 0, wrong: 0, blank: 0, score: 0, maxScore: 0 },
    weapons: { cat: "weapons", total: 0, correct: 0, wrong: 0, blank: 0, score: 0, maxScore: 0 },
  };
}

test("all 13 study lessons include valid checkQuestion mini-quizzes and evaluateLessonCheck grades cleanly", () => {
  assert.equal(STUDY_LESSONS.length, 13);
  for (const lesson of STUDY_LESSONS) {
    assert.ok(lesson.checkQuestion, `Missing checkQuestion on ${lesson.id}`);
    assert.equal(lesson.checkQuestion.a.length, 4);
    assert.ok(lesson.studyTip && lesson.studyTip.length > 10);
  }

  const first = STUDY_LESSONS[0];
  const unpicked = evaluateLessonCheck(first, null);
  assert.equal(unpicked.answered, false);

  const right = evaluateLessonCheck(first, first.checkQuestion!.c);
  assert.equal(right.answered, true);
  assert.equal(right.isCorrect, true);

  const wrongIdx = (first.checkQuestion!.c + 1) % 4;
  const wrong = evaluateLessonCheck(first, wrongIdx);
  assert.equal(wrong.answered, true);
  assert.equal(wrong.isCorrect, false);
});

test("MILITARY_CURRICULUM_STAGES cover all 6 Akademik Modullar lessons", () => {
  const stageLessonIds = MILITARY_CURRICULUM_STAGES.flatMap((s) => s.lessonIds);
  assert.equal(stageLessonIds.length, 6);
  const unique = new Set(stageLessonIds);
  assert.equal(unique.size, 6);
});

test("getRecommendedNextLesson prioritizes weak category among incomplete lessons", () => {
  const cats = emptyCategories();
  cats.weapons = { cat: "weapons", total: 10, correct: 3, wrong: 7, blank: 0, score: 3, maxScore: 10 };
  cats.combat = { cat: "combat", total: 10, correct: 9, wrong: 1, blank: 0, score: 10.8, maxScore: 12 };

  const attempt: AttemptRecord = {
    id: "att-1",
    title: "Test",
    kind: "quick",
    mode: "instant",
    completedAt: Date.now(),
    elapsedSeconds: 120,
    score: 13.8,
    maxScore: 22,
    percentage: 63,
    correct: 12,
    wrong: 8,
    blank: 0,
    byCategory: cats,
    wrongQuestionIds: [],
  };

  const next = getRecommendedNextLesson(STUDY_LESSONS, [], [attempt]);
  assert.ok(next);
  assert.equal(next.relatedCategory, "weapons");

  const afterWeaponsDone = getRecommendedNextLesson(
    STUDY_LESSONS,
    [next.id],
    [attempt]
  );
  assert.ok(afterWeaponsDone);
  assert.notEqual(afterWeaponsDone.id, next.id);
});

test("buildWeakCategoryStudyPlan filters categories below 80% accuracy and links targets", () => {
  const cats = emptyCategories();
  cats.combat = { cat: "combat", total: 10, correct: 9, wrong: 1, blank: 0, score: 10.8, maxScore: 12 }; // 90% ok
  cats.physics = { cat: "physics", total: 10, correct: 4, wrong: 6, blank: 0, score: 4, maxScore: 10 }; // 40% weak
  cats.weapons = { cat: "weapons", total: 10, correct: 6, wrong: 4, blank: 0, score: 6, maxScore: 10 }; // 60% weak

  const plan = buildWeakCategoryStudyPlan(cats, STUDY_LESSONS);
  assert.equal(plan.length, 2);
  assert.equal(plan[0].category, "physics");
  assert.equal(plan[0].targetView, "dtm");
  assert.equal(plan[1].category, "weapons");
  assert.equal(plan[1].targetView, "qurollar");
});

test("parseRangeMeters extracts meter values accurately", () => {
  assert.equal(parseRangeMeters("500 m"), 500);
  assert.equal(parseRangeMeters("1 200 m"), 1200);
  assert.equal(parseRangeMeters("300–450 m"), 450);
  assert.equal(parseRangeMeters("2.5 km"), 2500);
});
