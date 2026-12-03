import test from "node:test";
import assert from "node:assert/strict";
import {
  GENERAL_ACADEMIC_LESSONS,
  MILITARY_ACADEMY_LESSONS,
  PLATFORM_FACULTIES,
  STUDY_LESSONS,
} from "../data/learningModules";
import { DTM_QUESTION_BANK, DTM_SUBJECT_ORDER } from "../data/dtmQuestions";
import {
  MILLIY_SERTIFIKAT_LANGUAGES,
  MILLIY_SERTIFIKAT_MODULES,
  MILLIY_SERTIFIKAT_SUBJECTS,
} from "../data/milliySertifikat";
import { QUESTION_BANK } from "../data/questions";
import {
  buildDtmBlockQuestions,
  buildDtmMandatoryQuestions,
  buildDtmSubjectQuestions,
  mulberry32,
  scoreQuizSession,
} from "./quizEngine";
import {
  computeBallisticKinematics,
  computeFacultyProgress,
  computeOhmsCircuit,
  computePlatformSummary,
  filterStudyLessons,
  toggleLessonCompletion,
} from "./platformProgress";

test("PLATFORM_FACULTIES includes Akademik Modullar inside O‘quv Platforma alongside DTM Trening", () => {
  assert.equal(PLATFORM_FACULTIES.length, 4);
  const military = PLATFORM_FACULTIES.find((f) => f.id === "military");
  assert.ok(military);
  assert.equal(military.targetView, "home");
  assert.ok(military.title.includes("Akademik Modullar"));

  const dtm = PLATFORM_FACULTIES.find((f) => f.id === "stem");
  assert.ok(dtm);
  assert.equal(dtm.targetView, "dtm");
});

test("MILITARY_ACADEMY_LESSONS and GENERAL_ACADEMIC_LESSONS are cleanly separated", () => {
  assert.ok(MILITARY_ACADEMY_LESSONS.length >= 6);
  assert.ok(GENERAL_ACADEMIC_LESSONS.length >= 6);
  assert.ok(MILITARY_ACADEMY_LESSONS.every((l) => l.faculty === "military"));
  assert.ok(GENERAL_ACADEMIC_LESSONS.every((l) => l.faculty !== "military"));

  // Ensure zero military nizom/huquq/weapon leaks in GENERAL_ACADEMIC_LESSONS
  for (const lesson of GENERAL_ACADEMIC_LESSONS) {
    const blob = `${lesson.title} ${lesson.subtitle} ${lesson.summary}`.toLowerCase();
    assert.ok(!blob.includes("pf-23"), `Military leak in general lesson ${lesson.id}`);
    assert.ok(!blob.includes("ak-74"), `Weapon leak in general lesson ${lesson.id}`);
    assert.ok(!blob.includes("harbiy"), `Military keyword leak in general lesson ${lesson.id}`);
    assert.ok(!blob.includes("konstitutsiya"), `Huquq/Konstitutsiya leak in general lesson ${lesson.id}`);
  }

  const seen = new Set<string>();
  for (const lesson of STUDY_LESSONS) {
    assert.ok(!seen.has(lesson.id), `Duplicate lesson ID: ${lesson.id}`);
    seen.add(lesson.id);
    assert.ok(lesson.keyRules.length >= 2);
    assert.ok(lesson.formulasOrArticles.length >= 2);
    assert.ok(lesson.workedExample.prompt.trim().length > 0);
  }
});

test("DTM_QUESTION_BANK contains 125 unique questions across 5 civilian subjects with balanced keys", () => {
  assert.equal(DTM_QUESTION_BANK.length, 125);
  const seenIds = new Set<string>();
  const seenStems = new Set<string>();
  const slotCounts = [0, 0, 0, 0];

  for (const subj of DTM_SUBJECT_ORDER) {
    const subjQs = buildDtmSubjectQuestions(DTM_QUESTION_BANK, subj, 30, mulberry32(12));
    assert.equal(subjQs.length, 25, `Expected 25 questions for ${subj}`);
  }

  for (const q of DTM_QUESTION_BANK) {
    assert.ok(!seenIds.has(q.id), `Duplicate DTM ID: ${q.id}`);
    seenIds.add(q.id);
    assert.ok(!seenStems.has(q.q.toLowerCase()), `Duplicate DTM stem: ${q.q}`);
    seenStems.add(q.q.toLowerCase());
    assert.equal(new Set(q.a.map((o) => o.trim())).size, 4);
    assert.ok(q.c >= 0 && q.c <= 3);
    slotCounts[q.c]++;
  }
  assert.ok(slotCounts.every((n) => n >= 20), `Unbalanced DTM answer slots: ${slotCounts}`);

  const mandatory = buildDtmMandatoryQuestions(DTM_QUESTION_BANK, mulberry32(7));
  assert.equal(mandatory.length, 30);
  const block = buildDtmBlockQuestions(DTM_QUESTION_BANK, "matematika", "fizika", mulberry32(9));
  assert.equal(block.length, 60);

  // Score full DTM block: 30*1.1 (33) + 15*3.1 (46.5) + 15*2.1 (31.5) = 111.0
  const allRight = scoreQuizSession(block, block.map((q) => q.c));
  assert.equal(allRight.maxScore, 111);
  assert.equal(allRight.score, 111);
  assert.equal(allRight.percentage, 100);
});

test("toggleLessonCompletion and filterStudyLessons work cleanly", () => {
  let completed: string[] = [];
  completed = toggleLessonCompletion(completed, "stem-algebra-comb");
  assert.deepEqual(completed, ["stem-algebra-comb"]);
  completed = toggleLessonCompletion(completed, "acad-education-law");
  assert.deepEqual(completed, ["acad-education-law", "stem-algebra-comb"]);
  completed = toggleLessonCompletion(completed, "stem-algebra-comb");
  assert.deepEqual(completed, ["acad-education-law"]);

  const stemOnly = filterStudyLessons(GENERAL_ACADEMIC_LESSONS, "", "stem");
  assert.equal(stemOnly.length, 4);
  assert.ok(stemOnly.every((l) => l.faculty === "stem"));
});

test("computeFacultyProgress and computePlatformSummary combine lesson completion and quiz attempts", () => {
  const sampleQs = [
    QUESTION_BANK.find((q) => q.cat === "math")!,
    QUESTION_BANK.find((q) => q.cat === "physics")!,
  ];
  const summary = scoreQuizSession(sampleQs, [sampleQs[0].c, sampleQs[1].c]);
  const attempt = {
    id: "stem-1",
    title: "STEM test",
    kind: "category" as const,
    mode: "instant" as const,
    completedAt: Date.now(),
    elapsedSeconds: 45,
    score: summary.score,
    maxScore: summary.maxScore,
    percentage: summary.percentage,
    correct: summary.correct,
    wrong: summary.wrong,
    blank: summary.blank,
    byCategory: summary.byCategory,
    wrongQuestionIds: [],
  };

  const completedIds = ["stem-algebra-comb", "stem-geometry-trig"];
  const stemProgress = computeFacultyProgress(
    "stem",
    STUDY_LESSONS,
    completedIds,
    [attempt],
    ["math", "physics"]
  );
  assert.equal(stemProgress.completedLessons, 2);
  assert.equal(stemProgress.totalLessons, 4);
  assert.equal(stemProgress.lessonPct, 50);

  const overall = computePlatformSummary(STUDY_LESSONS, completedIds, [attempt]);
  assert.equal(overall.completedLessons, 2);
  assert.ok(overall.overallMasteryPct > 60);
});

test("STEM physics simulations compute accurate ballistic trajectory and Ohm's law state", () => {
  const sim45 = computeBallisticKinematics(100, 45, 10);
  assert.ok(Math.abs(sim45.rangeM - 1000) < 1);
  assert.ok(Math.abs(sim45.maxHeightM - 250) < 1);
  assert.equal(sim45.trajectoryPoints.length, 25);

  const nominal = computeOhmsCircuit(12, 6);
  assert.equal(nominal.currentA, 2);
  assert.equal(nominal.powerW, 24);
  assert.equal(nominal.safetyStatus, "nominal");

  const overload = computeOhmsCircuit(120, 4);
  assert.equal(overload.currentA, 30);
  assert.equal(overload.safetyStatus, "overload");
});

test("MILLIY_SERTIFIKAT_MODULES contains exactly 20 subjects and 5 languages with zero military/huquq terms", () => {
  assert.equal(MILLIY_SERTIFIKAT_SUBJECTS.length, 20);
  assert.equal(MILLIY_SERTIFIKAT_LANGUAGES.length, 5);
  assert.equal(MILLIY_SERTIFIKAT_MODULES.length, 25);

  const ids = new Set(MILLIY_SERTIFIKAT_MODULES.map((m) => m.id));
  const codes = new Set(MILLIY_SERTIFIKAT_MODULES.map((m) => m.code));
  assert.equal(ids.size, 25);
  assert.equal(codes.size, 25);

  assert.ok(MILLIY_SERTIFIKAT_LANGUAGES.some((m) => m.title === "Ingliz tili"));
  assert.ok(MILLIY_SERTIFIKAT_LANGUAGES.some((m) => m.title === "Rus tili"));

  for (const mod of MILLIY_SERTIFIKAT_MODULES) {
    const blob = `${mod.title} ${mod.subtitle} ${mod.categoryLabel}`.toLowerCase();
    assert.ok(!blob.includes("harbiy"), `Unexpected military term in ${mod.id}`);
    assert.ok(!blob.includes("nizom"), `Unexpected nizom term in ${mod.id}`);
    assert.ok(!blob.includes("huquq"), `Unexpected huquq term in ${mod.id}`);
    assert.ok(!blob.includes("qurol"), `Unexpected weapon term in ${mod.id}`);
  }
});

test("Milliy Sertifikat generates exact 500 domain-relevant unique questions per module (25 x 500 = 12,500) and samples 100", async () => {
  const {
    buildCertificate100Questions,
    buildCertificateModuleBank,
    MILLIY_SERTIFIKAT_BANK_SIZE,
    MILLIY_SERTIFIKAT_SESSION_SIZE,
  } = await import("./milliySertifikatBankGenerator");

  assert.equal(MILLIY_SERTIFIKAT_BANK_SIZE, 500);
  assert.equal(MILLIY_SERTIFIKAT_SESSION_SIZE, 100);

  for (const mod of MILLIY_SERTIFIKAT_MODULES) {
    const bank = buildCertificateModuleBank(mod.id);
    assert.equal(
      bank.length,
      500,
      `Expected 500 questions for ${mod.id} (${mod.title}), got ${bank.length}`
    );

    const ids = new Set<string>();
    const stems = new Set<string>();
    for (const q of bank) {
      assert.ok(!ids.has(q.id), `Duplicate ID ${q.id}`);
      ids.add(q.id);
      const stemKey = q.q.trim().toLowerCase();
      assert.ok(!stems.has(stemKey), `Duplicate stem in ${mod.id}: ${q.q}`);
      stems.add(stemKey);
      assert.equal(new Set(q.a.map((o) => o.trim().toLowerCase())).size, 4, `Duplicate option in ${q.id}`);
      assert.ok(q.c >= 0 && q.c <= 3);
      assert.ok(!stemKey.includes("pf-23") && !stemKey.includes("ak-74") && !stemKey.includes("harbiy"), `Military leak in ${mod.id}: ${q.q}`);
    }

    const sample100 = buildCertificate100Questions(mod.id, { seed: 12345 });
    assert.equal(sample100.length, 100, `Expected 100 sampled questions for ${mod.id}`);
    assert.equal(new Set(sample100.map((q) => q.id)).size, 100);
  }
});

test("DTM Trening 12 Uzbekistan OTM faculty tracks build exact 500 questions each and 90Q 189.0-point exams", async () => {
  const { DTM_FACULTY_TRACKS } = await import("../data/dtmFaculties");
  const {
    buildDtmFacultyBank,
    buildDtmFacultySessionQuestions,
    DTM_FACULTY_BANK_SIZE,
    resolveDynamicBankQuestionsByIds,
  } = await import("./dtmFacultyGenerator");

  assert.equal(DTM_FACULTY_TRACKS.length, 12);
  assert.equal(DTM_FACULTY_BANK_SIZE, 500);

  for (const fac of DTM_FACULTY_TRACKS) {
    const facBlob = `${fac.title} ${fac.universities} ${fac.description}`.toLowerCase();
    assert.ok(!facBlob.includes("harbiy") && !facBlob.includes("nizom") && !facBlob.includes("qurol"));

    const bank = buildDtmFacultyBank(fac.id);
    assert.equal(bank.length, 500, `Expected 500 questions for faculty ${fac.id}, got ${bank.length}`);
    assert.equal(new Set(bank.map((q) => q.q.trim().toLowerCase())).size, 500, `Expected 500 unique stems in ${fac.id}`);

    const dtm90 = buildDtmFacultySessionQuestions(fac.id, "dtm90", 777);
    assert.equal(dtm90.length, 90);
    const examScore = scoreQuizSession(dtm90, dtm90.map((q) => q.c));
    assert.equal(examScore.maxScore, 189, `Expected exact 189.0 max score for ${fac.id}, got ${examScore.maxScore}`);

    const mix100 = buildDtmFacultySessionQuestions(fac.id, "mix100", 888);
    assert.equal(mix100.length, 100);
  }

  // Test O(1) dynamic resolver across ms-* and dtm-fac-* IDs
  const resolved = resolveDynamicBankQuestionsByIds(
    ["ms-cert-lang-english-q1", "dtm-fac-dtm-mat-fiz-q5", QUESTION_BANK[0].id],
    QUESTION_BANK
  );
  assert.equal(resolved.length, 3);
});

test("trainingCalendar and analyticsEngine compute schedule, streaks, academy pie slices, and profile radials", async () => {
  const {
    addCustomTaskForDay,
    buildMonthCalendarGrid,
    computeCalendarActiveStreak,
    DEFAULT_ACADEMY_TASKS,
    toggleDefaultTaskForDay,
  } = await import("./trainingCalendar");
  const { computeAcademyPieData, computeProfileSubjectRadials } = await import("./analyticsEngine");

  let store = {};
  store = toggleDefaultTaskForDay(store, "2026-05-10", DEFAULT_ACADEMY_TASKS[0].id);
  store = addCustomTaskForDay(store, "2026-05-10", "Nyuton qonunlari takrorlash");
  store = toggleDefaultTaskForDay(store, "2026-05-09", DEFAULT_ACADEMY_TASKS[1].id);
  assert.equal(computeCalendarActiveStreak(store, [], "2026-05-10"), 2);

  const cells = buildMonthCalendarGrid(2026, 4, store, [], "2026-05-10");
  assert.ok(cells.length >= 35);

  const pie = computeAcademyPieData([], {
    combat: 150,
    moral: 120,
    logic: 150,
    math: 140,
    physics: 140,
    weapons: 1800,
  });
  assert.equal(pie.slices.length, 6);
  assert.equal(pie.hasAttempts, false);

  const radials = computeProfileSubjectRadials([]);
  assert.ok(radials.length >= 10);
});

test("computePerformanceDashboardData aggregates multi-subject history and chronological trend", async () => {
  const { computePerformanceDashboardData } = await import("./analyticsEngine");

  const empty = computePerformanceDashboardData([]);
  assert.equal(empty.totalAttempts, 0);
  assert.equal(empty.overallAccuracyPct, 0);
  assert.equal(empty.trendSeries.length, 0);
  assert.equal(empty.trackSummaries.length, 3);

  const sampleQs = [
    QUESTION_BANK.find((q) => q.cat === "math")!,
    QUESTION_BANK.find((q) => q.cat === "physics")!,
  ];
  const s1 = scoreQuizSession(sampleQs, [sampleQs[0].c, sampleQs[1].c]);
  const s2 = scoreQuizSession(sampleQs, [sampleQs[0].c, (sampleQs[1].c + 1) % 4]);

  const records = [
    {
      id: "att-1",
      title: "Akademiya #1",
      kind: "ticket" as const,
      mode: "instant" as const,
      completedAt: 1700000000000,
      elapsedSeconds: 120,
      score: s1.score,
      maxScore: s1.maxScore,
      percentage: s1.percentage,
      correct: s1.correct,
      wrong: s1.wrong,
      blank: s1.blank,
      byCategory: s1.byCategory,
      wrongQuestionIds: [],
    },
    {
      id: "att-2",
      title: "DTM Mat-Fiz",
      kind: "dtm" as const,
      facultyId: "dtm-mat-fiz",
      mode: "instant" as const,
      completedAt: 1700000100000,
      elapsedSeconds: 180,
      score: s2.score,
      maxScore: s2.maxScore,
      percentage: 50,
      correct: 1,
      wrong: 1,
      blank: 0,
      byCategory: s2.byCategory,
      wrongQuestionIds: [],
    },
  ];

  const data = computePerformanceDashboardData(records);
  assert.equal(data.totalAttempts, 2);
  assert.equal(data.totalAnswered, 4);
  assert.equal(data.bestPercentage, 100);
  assert.equal(data.totalStudyMinutes, 5);
  assert.equal(data.trendSeries.length, 2);
  assert.equal(data.trendSeries[0].percentage, 100);
  assert.equal(data.trendSeries[1].percentage, 50);
  assert.equal(data.trendSeries[1].movingAvgPct, 75);
  assert.equal(data.trendDeltaPct, -50);

  // When more than 10 attempts exist, trendSeries caps strictly to the most recent 10 attempts
  const twelveRecords = Array.from({ length: 12 }, (_, idx) => ({
    ...records[0],
    id: `t10-${idx}`,
    completedAt: 1700000000000 + idx * 60000,
    percentage: 50 + idx * 4,
  }));
  const capped = computePerformanceDashboardData(twelveRecords);
  assert.equal(capped.trendSeries.length, 10);
  assert.equal(capped.trendSeries[0].percentage, 58);
  assert.equal(capped.trendSeries[9].percentage, 94);
  assert.equal(capped.trendDeltaPct, 36);

  const mathCat = data.categoryStats.find((c) => c.key === "math");
  const dtmCat = data.categoryStats.find((c) => c.key === "dtm");
  assert.equal(mathCat?.correct, 1);
  assert.equal(dtmCat?.attemptsCount, 1);
});

test("dailyMission picks 5 unique varied questions and tracks consecutive active days", async () => {
  const {
    computeDailyStreakStats,
    DAILY_MISSION_QUESTION_COUNT,
    getLocalDateKey,
    pickDailyMissionQuestions,
  } = await import("./dailyMission");

  const pool = [...QUESTION_BANK, ...DTM_QUESTION_BANK];
  const dayKey = "2026-06-15";
  const pickedA = pickDailyMissionQuestions(pool, dayKey, 0);
  const pickedB = pickDailyMissionQuestions(pool, dayKey, 1);

  assert.equal(pickedA.length, DAILY_MISSION_QUESTION_COUNT);
  assert.equal(new Set(pickedA.map((q) => q.id)).size, 5);
  assert.equal(pickedB.length, DAILY_MISSION_QUESTION_COUNT);
  assert.notDeepEqual(
    pickedA.map((q) => q.id),
    pickedB.map((q) => q.id)
  );

  // Consecutive days active via attempts + dailyCompletedDates
  const nowRef = new Date(2026, 5, 15, 14, 0, 0).getTime();
  const yesterdayTs = new Date(2026, 5, 14, 11, 0, 0).getTime();
  const twoDaysAgoTs = new Date(2026, 5, 13, 18, 0, 0).getTime();

  const history = [
    {
      id: "d-1",
      title: "Kunlik",
      kind: "daily" as const,
      mode: "instant" as const,
      completedAt: twoDaysAgoTs,
      elapsedSeconds: 40,
      score: 5,
      maxScore: 5,
      percentage: 100,
      correct: 5,
      wrong: 0,
      blank: 0,
      byCategory: {} as never,
      wrongQuestionIds: [],
    },
    {
      id: "d-2",
      title: "Mashq",
      kind: "category" as const,
      mode: "instant" as const,
      completedAt: yesterdayTs,
      elapsedSeconds: 60,
      score: 18,
      maxScore: 20,
      percentage: 90,
      correct: 18,
      wrong: 2,
      blank: 0,
      byCategory: {} as never,
      wrongQuestionIds: [],
    },
  ];

  const beforeToday = computeDailyStreakStats(history, [], nowRef);
  assert.equal(beforeToday.currentStreakDays, 2);
  assert.equal(beforeToday.dailyMissionDoneToday, false);

  const afterToday = computeDailyStreakStats(
    history,
    [getLocalDateKey(nowRef)],
    nowRef
  );
  assert.equal(afterToday.currentStreakDays, 3);
  assert.equal(afterToday.bestStreakDays, 3);
  assert.equal(afterToday.dailyMissionDoneToday, true);
  assert.equal(afterToday.totalActiveDays, 3);
});

test("computePerformanceLeaderboard ranks current user dynamically by attempt frequency and average accuracy", async () => {
  const { computePerformanceLeaderboard } = await import("./analyticsEngine");

  const lowUser = computePerformanceLeaderboard([], "Test Talaba", "all");
  assert.equal(lowUser.currentUserEntry.isCurrentUser, true);
  assert.equal(lowUser.currentUserEntry.attemptsCount, 0);
  assert.equal(lowUser.currentUserEntry.rank, lowUser.totalParticipants);

  // Create 26 high-scoring attempts (96% average, high completion frequency) -> should place at #1
  const highAttempts = Array.from({ length: 26 }, (_, idx) => ({
    id: `high-${idx}`,
    title: `Test #${idx + 1}`,
    kind: "dtm" as const,
    mode: "instant" as const,
    completedAt: 1700000000000 + idx * 1000,
    elapsedSeconds: 120,
    score: 96,
    maxScore: 100,
    percentage: 96,
    correct: 24,
    wrong: 1,
    blank: 0,
    byCategory: {} as never,
    wrongQuestionIds: [],
  }));

  const topUser = computePerformanceLeaderboard(highAttempts, "Azamat Olimov", "dtm");
  assert.equal(topUser.currentUserEntry.name, "Azamat Olimov");
  assert.equal(topUser.currentUserEntry.rank, 1);
  assert.equal(topUser.currentUserEntry.attemptsCount, 26);
  assert.equal(topUser.currentUserEntry.averagePct, 96);
  assert.equal(topUser.pointsToNextRank, null);
});
