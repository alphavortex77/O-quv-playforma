import test from "node:test";
import assert from "node:assert/strict";
import { QUESTION_BANK } from "../data/questions";
import { WEAPON_TICKETS } from "../data/weapons";
import { DTM_QUESTION_BANK } from "../data/dtmQuestions";
import { MILLIY_SERTIFIKAT_MODULES } from "../data/milliySertifikat";
import {
  buildCategoryPracticeQuestions,
  buildMistakeDrillQuestions,
  buildQuickTestQuestions,
  buildRandomSubjectQuickQuiz,
  buildTicketQuestions,
  computeFiftyFiftyEliminations,
  computeOverallAnalytics,
  createQuizSession,
  extractWrongQuestionIds,
  filterCatalogQuestions,
  formatDuration,
  getBestTicketScores,
  getCategoryCounts,
  getCombatBranchCounts,
  getLastSolvedWeaponTicket,
  mulberry32,
  scoreQuizSession,
  shuffleQuestionOptions,
} from "./quizEngine";
import {
  loginWithSingleAccount,
  registerSingleAccount,
  updateSingleAccountProfile,
} from "./authEngine";
import {
  buildWeaponTicketQuestions,
  buildWeaponTicketQuestionsByNumber,
  getAllWeaponQuestions,
  getBroadStemGroup,
  getModuleClass,
  getSemanticSignature,
  getUnitBucket,
  getWeaponDimensionKey,
} from "./weaponBankGenerator";
import { buildCertificateModuleBank } from "./milliySertifikatBankGenerator";
import { EXTRA_CORE_QUESTIONS } from "../data/extraCoreQuestions";
import {
  computeAttemptXp,
  computeCadetProfile,
  computeQuizStreak,
  TACTICAL_RANKS,
} from "./gamificationEngine";
import {
  buildAnalyticsDashboardHtml,
  buildSessionAuditHtml,
  escapeHtml,
} from "./htmlReportExporter";

test("question bank contains 700 well-formed questions across 5 categories", () => {
  assert.equal(QUESTION_BANK.length, 700);
  const counts = getCategoryCounts(QUESTION_BANK);
  assert.equal(counts.combat, 150);
  assert.equal(counts.moral, 120);
  assert.equal(counts.logic, 150);
  assert.equal(counts.math, 140);
  assert.equal(counts.physics, 140);
});

test("all 700 core questions have unique IDs/stems, 4 distinct options, and balanced A/B/C/D keys", () => {
  const seenIds = new Set<string>();
  const seenStems = new Set<string>();
  for (const q of QUESTION_BANK) {
    assert.ok(!seenIds.has(q.id), `Duplicate ID: ${q.id}`);
    seenIds.add(q.id);
    const stemKey = q.q.trim().toLowerCase();
    assert.ok(!seenStems.has(stemKey), `Duplicate core question stem in ${q.id}: ${q.q}`);
    seenStems.add(stemKey);
    assert.ok(q.c >= 0 && q.c <= 3, `Invalid answer index in ${q.id}`);
    assert.equal(q.a.length, 4);
    assert.equal(q.rationales.length, 4);
    assert.equal(
      new Set(q.a.map((opt) => opt.trim().toLowerCase())).size,
      4,
      `Duplicate option inside core question ${q.id}`
    );
    assert.ok(q.a.every((opt) => opt.trim().length > 0));
    assert.ok(q.explanation.trim().length > 0);
  }

  // Verify EXTRA_CORE_QUESTIONS answer slots are well balanced across A/B/C/D
  const slotCounts = [0, 0, 0, 0];
  for (const q of EXTRA_CORE_QUESTIONS) {
    slotCounts[q.c]++;
  }
  for (let i = 0; i < 4; i++) {
    assert.ok(slotCounts[i] >= 15, `Slot ${i} under-represented in EXTRA_CORE_QUESTIONS: ${slotCounts}`);
  }
});

test("ticket generation produces 100 deterministic questions with 110 max score", () => {
  const t1a = buildTicketQuestions(QUESTION_BANK, 1);
  const t1b = buildTicketQuestions(QUESTION_BANK, 1);
  const t2 = buildTicketQuestions(QUESTION_BANK, 2);

  assert.equal(t1a.length, 100);
  assert.deepEqual(
    t1a.map((q) => q.id),
    t1b.map((q) => q.id)
  );
  assert.notDeepEqual(
    t1a.map((q) => q.id),
    t2.map((q) => q.id)
  );

  const counts = getCategoryCounts(t1a);
  assert.deepEqual(counts, {
    combat: 40,
    moral: 20,
    logic: 20,
    math: 10,
    physics: 10,
    weapons: 0,
  });

  // All correct -> 40*1.2 (48) + 20*1.1 (22) + 20*1 + 10*1 + 10*1 = 110
  const allCorrect = t1a.map((q) => q.c);
  const summary = scoreQuizSession(t1a, allCorrect);
  assert.equal(summary.maxScore, 110);
  assert.equal(summary.score, 110);
  assert.equal(summary.percentage, 100);
  assert.equal(summary.passed, true);
});

test("all 10 academic tickets strictly enforce 8x5 combat branch stratification and zero duplicate/strawman issues", () => {
  const bankCombatBranches = getCombatBranchCounts(QUESTION_BANK);
  assert.deepEqual(bankCombatBranches, {
    otish: 30,
    taktik: 30,
    muhandis: 30,
    tibbiy: 30,
    mutaxasis: 30,
  });

  for (let ticketNumber = 1; ticketNumber <= 10; ticketNumber++) {
    const ticketQs = buildTicketQuestions(QUESTION_BANK, ticketNumber);
    assert.equal(ticketQs.length, 100, `Ticket #${ticketNumber} must contain 100 questions`);

    const uniqueIds = new Set(ticketQs.map((q) => q.id));
    const uniqueStems = new Set(ticketQs.map((q) => q.q.trim().toLowerCase()));
    assert.equal(uniqueIds.size, 100, `Ticket #${ticketNumber} has duplicate IDs`);
    assert.equal(uniqueStems.size, 100, `Ticket #${ticketNumber} has duplicate stems`);

    const catCounts = getCategoryCounts(ticketQs);
    assert.deepEqual(
      catCounts,
      { combat: 40, moral: 20, logic: 20, math: 10, physics: 10, weapons: 0 },
      `Ticket #${ticketNumber} category split mismatch`
    );

    const branchCounts = getCombatBranchCounts(ticketQs);
    assert.deepEqual(
      branchCounts,
      { otish: 8, taktik: 8, muhandis: 8, tibbiy: 8, mutaxasis: 8 },
      `Ticket #${ticketNumber} combat branch stratification mismatch`
    );

    const summary = scoreQuizSession(
      ticketQs,
      ticketQs.map((q) => q.c)
    );
    assert.equal(summary.maxScore, 110, `Ticket #${ticketNumber} maxScore must equal 110`);
  }

  const generalStrawmanPattern =
    /(?:^|\s)(faqat\s|hech qachon|hech qanday|mutlaqo\s|ta['’]sir qilmaydi|mutlaqo noto|albatta har doim)/i;
  const nonLogicQuantifierPattern = /(?:^|\s)hech bir/i;
  const flaggedOptions: string[] = [];
  for (const q of QUESTION_BANK) {
    q.a.forEach((opt, idx) => {
      if (idx === q.c) return;
      if (
        generalStrawmanPattern.test(opt) ||
        (q.cat !== "logic" && nonLogicQuantifierPattern.test(opt))
      ) {
        flaggedOptions.push(`${q.id}: ${opt}`);
      }
    });
  }
  assert.deepEqual(flaggedOptions, [], `Strawman distractors detected: ${flaggedOptions.join("; ")}`);

  const skewedOptions: string[] = [];
  for (const q of QUESTION_BANK) {
    const lens = q.a.map((opt) => opt.trim().length);
    const cLen = lens[q.c];
    const wrongLens = lens.filter((_, i) => i !== q.c);
    const avgW = wrongLens.reduce((sum, x) => sum + x, 0) / wrongLens.length;
    const maxL = Math.max(...lens);
    const minL = Math.min(...lens);
    if ((cLen > 1.35 * avgW && cLen - avgW > 18) || (maxL > 1.65 * minL && maxL - minL > 22)) {
      skewedOptions.push(`${q.id}: [${lens.join(", ")}] (c=${q.c})`);
    }
  }
  assert.deepEqual(skewedOptions, [], `Option length-skew clues detected: ${skewedOptions.join("; ")}`);
});

test("quick test builds 20 questions with weighted scoring", () => {
  const quick = buildQuickTestQuestions(QUESTION_BANK, mulberry32(42));
  assert.equal(quick.length, 20);
  const counts = getCategoryCounts(quick);
  assert.deepEqual(counts, {
    combat: 6,
    moral: 4,
    logic: 4,
    math: 3,
    physics: 3,
    weapons: 0,
  });
});

test("category practice builds expected question counts", () => {
  const combatSet = buildCategoryPracticeQuestions(QUESTION_BANK, "combat", mulberry32(7));
  const physicsSet = buildCategoryPracticeQuestions(QUESTION_BANK, "physics", mulberry32(7));
  assert.equal(combatSet.length, 40);
  assert.ok(combatSet.every((q) => q.cat === "combat"));
  assert.equal(physicsSet.length, 20);
  assert.ok(physicsSet.every((q) => q.cat === "physics"));
});

test("buildRandomSubjectQuickQuiz launches 10 questions from a single random subject", () => {
  const combined = [...QUESTION_BANK, ...getAllWeaponQuestions()];
  const res1 = buildRandomSubjectQuickQuiz(combined, mulberry32(11));
  const res2 = buildRandomSubjectQuickQuiz(combined, mulberry32(11));

  assert.equal(res1.questions.length, 10);
  assert.ok(res1.questions.every((q) => q.cat === res1.category));
  assert.deepEqual(
    res1.questions.map((q) => q.id),
    res2.questions.map((q) => q.id)
  );

  // Across multiple seeds, different subjects are selected cleanly
  const pickedCats = new Set(
    [1, 3, 7, 15, 29, 55, 89].map(
      (s) => buildRandomSubjectQuickQuiz(combined, mulberry32(s)).category
    )
  );
  assert.ok(pickedCats.size >= 2);
});

test("50/50 lifeline eliminates exactly 2 wrong options and never removes the correct answer", () => {
  for (let i = 0; i < 20; i++) {
    const q = QUESTION_BANK[i];
    const eliminated = computeFiftyFiftyEliminations(q, i);
    assert.equal(eliminated.length, 2);
    assert.notEqual(eliminated[0], eliminated[1]);
    assert.ok(!eliminated.includes(q.c));
  }
});

test("scoring accurately handles mixed correct, wrong, and blank answers", () => {
  const subset = [
    QUESTION_BANK.find((q) => q.cat === "combat")!, // 1.2
    QUESTION_BANK.find((q) => q.cat === "moral")!, // 1.1
    QUESTION_BANK.find((q) => q.cat === "math")!, // 1.0
  ];
  const wrongMathIdx = (subset[2].c + 1) % 4;
  const answers = [subset[0].c, null, wrongMathIdx];
  const summary = scoreQuizSession(subset, answers);

  assert.equal(summary.score, 1.2);
  assert.equal(summary.maxScore, 3.3);
  assert.equal(summary.correct, 1);
  assert.equal(summary.wrong, 1);
  assert.equal(summary.blank, 1);
  assert.equal(summary.percentage, 36);

  const wrongIds = extractWrongQuestionIds(subset, answers);
  assert.deepEqual(wrongIds, [subset[2].id]);

  const mistakeDrill = buildMistakeDrillQuestions(QUESTION_BANK, wrongIds);
  assert.equal(mistakeDrill.length, 1);
  assert.equal(mistakeDrill[0].id, subset[2].id);
});

test("catalog filtering filters by query, category, and difficulty across all 2500 questions", () => {
  const allCombat = filterCatalogQuestions(QUESTION_BANK, "", "combat", "all");
  assert.equal(allCombat.length, 150);

  const combinedCatalog = [...QUESTION_BANK, ...getAllWeaponQuestions()];
  assert.equal(combinedCatalog.length, 2500);
  assert.equal(filterCatalogQuestions(combinedCatalog, "", "weapons", "all").length, 1800);

  const searchRes = filterCatalogQuestions(QUESTION_BANK, "azimut", "combat", "all");
  assert.ok(searchRes.length > 0);
  assert.ok(
    searchRes.every(
      (q) =>
        q.cat === "combat" &&
        (q.q.toLowerCase().includes("azimut") ||
          q.principle.toLowerCase().includes("azimut") ||
          q.explanation.toLowerCase().includes("azimut") ||
          q.a.some((opt) => opt.toLowerCase().includes("azimut")))
    )
  );

  const profLogic = filterCatalogQuestions(QUESTION_BANK, "", "logic", "professor");
  assert.ok(profLogic.every((q) => q.cat === "logic" && q.difficulty === "professor"));
});

test("duration formatting and analytics aggregation behave cleanly", () => {
  assert.equal(formatDuration(0), "00:00");
  assert.equal(formatDuration(65), "01:05");
  assert.equal(formatDuration(3661), "1:01:01");

  const t1 = buildTicketQuestions(QUESTION_BANK, 1);
  const summary = scoreQuizSession(t1, t1.map((q) => q.c));
  const session = createQuizSession({
    kind: "ticket",
    ticketNumber: 1,
    title: "Bilet #1",
    questions: t1,
  });
  assert.equal(session.durationSeconds, 90 * 60);

  const history = [
    {
      id: "a1",
      title: "Bilet #1",
      kind: "ticket" as const,
      ticketNumber: 1,
      mode: "instant" as const,
      completedAt: Date.now(),
      elapsedSeconds: 1200,
      score: summary.score,
      maxScore: summary.maxScore,
      percentage: summary.percentage,
      correct: summary.correct,
      wrong: summary.wrong,
      blank: summary.blank,
      byCategory: summary.byCategory,
      wrongQuestionIds: [],
    },
  ];
  const best = getBestTicketScores(history);
  assert.equal(best[1].score, 110);
  const agg = computeOverallAnalytics(history);
  assert.equal(agg.totalAttempts, 1);
  assert.equal(agg.averagePercentage, 100);
});

test("shuffleQuestionOptions preserves correct answer and rationales alignment", () => {
  const sample = QUESTION_BANK[0];
  const originalCorrectText = sample.a[sample.c];
  const originalCorrectRationale = sample.rationales[sample.c];

  const shuffled = shuffleQuestionOptions(sample, mulberry32(999));
  assert.equal(shuffled.a[shuffled.c], originalCorrectText);
  assert.equal(shuffled.rationales[shuffled.c], originalCorrectRationale);
  assert.equal(shuffled.a.length, 4);
  assert.equal(shuffled.rationales.length, 4);
});

test("Fan va Texnologiya division builds 15 tickets x 120 unique STEM questions (1800 total)", () => {
  assert.equal(WEAPON_TICKETS.length, 15);
  assert.equal(getAllWeaponQuestions().length, 1800);

  // Ticket 1: Physics classical mechanics — exact 30 questions per module
  const t1Questions = buildWeaponTicketQuestionsByNumber(1);
  assert.equal(t1Questions.length, 120);
  const tagCounts: Record<string, number> = {};
  for (const q of t1Questions) {
    assert.ok(q.weaponTag, "Every STEM module question must declare module tag");
    tagCounts[q.weaponTag] = (tagCounts[q.weaponTag] ?? 0) + 1;
  }
  assert.deepEqual(tagCounts, {
    "Nyuton qonunlari": 30,
    "Erkin tushish kinematikasi": 30,
    "Aylanma harakat dinamikasi": 30,
    "Impuls va energiya saqlanishi": 30,
  });

  // Single module filter produces exact 30 questions
  const nyutonOnly = buildWeaponTicketQuestionsByNumber(1, "nyuton-qonunlari");
  assert.equal(nyutonOnly.length, 30);
  assert.ok(nyutonOnly.every((q) => q.weaponTag === "Nyuton qonunlari"));

  // Validate every single ticket (1..15) and every single generated question
  const normalizeCore = (text: string) =>
    text
      .replace(/\([^)]*\)/g, " ")
      .replace(/[«»"'.,:;–—-]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();

  const globalIds = new Set<string>();
  let fallbackCount = 0;
  let selfRefCount = 0;
  for (const ticket of WEAPON_TICKETS) {
    assert.equal(ticket.plannedQuestions, 120);
    assert.equal(ticket.modules.length, 4);
    const qs = buildWeaponTicketQuestions(ticket);
    assert.equal(qs.length, 120, `Ticket ${ticket.number} must have 120 questions`);

    const ticketStems = new Set<string>();
    for (const q of qs) {
      assert.equal(q.cat, "weapons");
      assert.ok(!globalIds.has(q.id), `Duplicate ID: ${q.id}`);
      globalIds.add(q.id);
      assert.ok(!ticketStems.has(q.q), `Duplicate stem in Ticket ${ticket.number}: ${q.q}`);
      ticketStems.add(q.q);

      assert.equal(q.a.length, 4);
      assert.equal(q.rationales.length, 4);
      assert.equal(
        new Set(q.a.map((s) => s.trim().toLowerCase())).size,
        4,
        `Duplicate option in ${q.id}: ${q.a.join(" | ")}`
      );
      assert.equal(
        new Set(q.a.map((s) => normalizeCore(s))).size,
        4,
        `Semantic core overlap in ${q.id}: ${q.a.join(" | ")}`
      );

      // Semantic signature uniqueness + unit bucket consistency regression checks
      const idMatch = q.id.match(/^weapon-ticket-\d+-(.+)-q(\d+)$/);
      assert.ok(idMatch, `Unexpected STEM question ID format: ${q.id}`);
      const modId = idMatch[1];
      const qi = Number(idMatch[2]) - 1;
      const dimKey = getWeaponDimensionKey(qi);
      const broadGroup = getBroadStemGroup(getModuleClass(modId));

      const sigs = q.a
        .map((opt) => getSemanticSignature(opt, dimKey))
        .filter((s): s is string => s !== null);
      assert.equal(
        new Set(sigs).size,
        sigs.length,
        `Duplicate semantic signature in ${q.id} (${dimKey}): ${q.a.join(" | ")}`
      );

      const expectedBucket = getUnitBucket(q.a[q.c], broadGroup, dimKey);
      if (expectedBucket !== "any") {
        q.a.forEach((opt, idx) => {
          const b = getUnitBucket(opt, broadGroup, dimKey);
          assert.equal(
            b,
            expectedBucket,
            `Unit mismatch in ${q.id} (${dimKey}, opt ${idx}): expected ${expectedBucket}, got ${b} for "${opt}" (correct: "${q.a[q.c]}")`
          );
        });
      }

      assert.ok(q.a[q.c] && q.a[q.c].trim().length > 0);
      assert.ok(q.rationales[q.c].includes("To‘g‘ri javob"));

      const modShort = (q.weaponTag ?? "").split("(")[0].trim().toLowerCase();
      q.a.forEach((opt, idx) => {
        if (idx === q.c) return;
        if (q.rationales[idx].startsWith("Noto‘g‘ri variant:")) fallbackCount++;
        if (modShort.length >= 3 && opt.toLowerCase().includes(modShort)) {
          selfRefCount++;
        }
      });
    }
  }
  assert.equal(fallbackCount, 0, "All 1800 STEM questions must use authentic cross-module distractors");
  assert.equal(selfRefCount, 0, "Distractors must never mention the target module name itself");

  // Verify Ticket 1 Nyuton qonunlari formula question uses domain-coherent physics distractors
  const nyutonFormulaQ = t1Questions.find((q) => q.id.endsWith("-nyuton-qonunlari-q2"))!;
  assert.ok(nyutonFormulaQ);
  assert.ok(nyutonFormulaQ.a[nyutonFormulaQ.c].includes("F = m"));

  // Distractor hygiene regression assertions across all 1800 STEM questions
  const banRe = /(?:^|\s|["«])(faqat|hech qachon|hech qanday|mutlaqo|ta['’‘]?sir qilmaydi)(?:\s|[,.!?;:)"»]|$)/i;
  const fillerRe = /\(-variant\)|studying-ed|\(дат\.\)/i;
  for (const q of getAllWeaponQuestions()) {
    assert.ok(!q.a.some((opt) => banRe.test(opt)), `Strawman quantifier tell in ${q.id}: ${q.a.join(" | ")}`);
    assert.ok(!q.a.some((opt) => fillerRe.test(opt)), `Synthetic filler tell in ${q.id}: ${q.a.join(" | ")}`);
    const lens = q.a.map((opt) => opt.trim().length);
    const cLen = lens[q.c];
    const wLens = lens.filter((_, i) => i !== q.c);
    const avgW = wLens.reduce((a, b) => a + b, 0) / wLens.length;
    assert.ok(
      !(cLen === Math.max(...lens) && cLen > avgW * 1.6 && cLen - avgW > 18) &&
        !(cLen === Math.min(...lens) && avgW > cLen * 1.6 && avgW - cLen > 18),
      `Length anomaly tell in ${q.id}: cLen=${cLen}, avgW=${avgW.toFixed(1)}`
    );
  }
});

test("single-user auth allows simple registration once, blocks second registration, and verifies login", () => {
  const shortFail = registerSingleAccount(null, { login: "ab", password: "123" });
  assert.equal(shortFail.ok, false);

  const reg1 = registerSingleAccount(null, {
    login: "sardor",
    password: "123",
    fullName: "Sardor Karimov",
  });
  assert.equal(reg1.ok, true);
  assert.equal(reg1.account?.login, "sardor");
  assert.equal(reg1.account?.fullName, "Sardor Karimov");

  // Second registration must be strictly blocked
  const reg2 = registerSingleAccount(reg1.account!, {
    login: "ikkinchi",
    password: "456",
  });
  assert.equal(reg2.ok, false);
  assert.ok(reg2.error?.includes("1 kishi"));

  // Login works case-insensitively on login and exact password
  const loginOk = loginWithSingleAccount(reg1.account!, {
    login: "Sardor",
    password: "123",
  });
  assert.equal(loginOk.ok, true);

  const loginBad = loginWithSingleAccount(reg1.account!, {
    login: "sardor",
    password: "wrong",
  });
  assert.equal(loginBad.ok, false);

  // Profile update keeps password when blank, updates fullName/login/targetTrack
  const updated = updateSingleAccountProfile(reg1.account!, {
    fullName: "Sardorbek Xurramov",
    login: "sardor_pro",
    password: "",
    targetTrack: "Matematika + Fizika",
  });
  assert.equal(updated.ok, true);
  assert.equal(updated.account?.fullName, "Sardorbek Xurramov");
  assert.equal(updated.account?.login, "sardor_pro");
  assert.equal(updated.account?.password, "123");
  assert.equal(updated.account?.targetTrack, "Matematika + Fizika");

  // Guest creating profile directly
  const guestNew = updateSingleAccountProfile(null, {
    fullName: "Aziza",
    login: "aziza",
    password: "777",
  });
  assert.equal(guestNew.ok, true);
  assert.equal(guestNew.account?.fullName, "Aziza");
});

test("getLastSolvedWeaponTicket selects the most recently completed weapon ticket", () => {
  assert.equal(getLastSolvedWeaponTicket([]), null);

  const baseByCat = scoreQuizSession([], []).byCategory;
  const history = [
    {
      id: "w1",
      title: "Qurollar #2",
      kind: "weapon-ticket" as const,
      ticketNumber: 2,
      mode: "instant" as const,
      completedAt: 1000,
      elapsedSeconds: 120,
      score: 90,
      maxScore: 120,
      percentage: 75,
      correct: 90,
      wrong: 30,
      blank: 0,
      byCategory: baseByCat,
      wrongQuestionIds: [],
    },
    {
      id: "g1",
      title: "Bilet #1",
      kind: "ticket" as const,
      ticketNumber: 1,
      mode: "instant" as const,
      completedAt: 3000,
      elapsedSeconds: 500,
      score: 99,
      maxScore: 110,
      percentage: 90,
      correct: 90,
      wrong: 10,
      blank: 0,
      byCategory: baseByCat,
      wrongQuestionIds: [],
    },
    {
      id: "w2",
      title: "Qurollar #4",
      kind: "weapon-ticket" as const,
      ticketNumber: 4,
      mode: "instant" as const,
      completedAt: 2500,
      elapsedSeconds: 200,
      score: 108,
      maxScore: 120,
      percentage: 90,
      correct: 108,
      wrong: 12,
      blank: 0,
      byCategory: baseByCat,
      wrongQuestionIds: [],
    },
  ];

  const latest = getLastSolvedWeaponTicket(history);
  assert.equal(latest?.id, "w2");
  assert.equal(latest?.ticketNumber, 4);
});

test("gamificationEngine computes XP, cadet rank progression, and combo streaks accurately", () => {
  const baseByCat = scoreQuizSession([], []).byCategory;
  const weakAttempt = {
    id: "att-1",
    title: "Tezkor mashq",
    kind: "quick" as const,
    mode: "instant" as const,
    completedAt: 1000,
    elapsedSeconds: 60,
    score: 5,
    maxScore: 20,
    percentage: 25,
    correct: 5,
    wrong: 15,
    blank: 0,
    byCategory: baseByCat,
    wrongQuestionIds: [],
  };
  // 5 * 12 + 35 completion (<60%) + 0 = 95 XP
  assert.equal(computeAttemptXp(weakAttempt), 95);

  const excellentAttempt = {
    ...weakAttempt,
    id: "att-2",
    score: 95,
    maxScore: 100,
    percentage: 95,
    correct: 95,
    wrong: 5,
  };
  // 95 * 12 (1140) + 120 (>=60%) + 180 (>=90%) = 1440 XP
  assert.equal(computeAttemptXp(excellentAttempt), 1440);

  const emptyProfile = computeCadetProfile([]);
  assert.equal(emptyProfile.xp, 0);
  assert.equal(emptyProfile.rank.badgeCode, "RNK-01");
  assert.equal(emptyProfile.nextRank?.badgeCode, "RNK-02");
  assert.equal(emptyProfile.progressToNextPct, 0);

  const promotedProfile = computeCadetProfile([weakAttempt, excellentAttempt]);
  // 95 + 1440 = 1535 XP -> Ilmiy izlanuvchi (RNK-03, minXp: 1000, nextXp: 2000)
  assert.equal(promotedProfile.xp, 1535);
  assert.equal(promotedProfile.rank.badgeCode, "RNK-03");
  assert.equal(promotedProfile.rank.title, "Ilmiy izlanuvchi");
  assert.equal(promotedProfile.nextRank?.badgeCode, "RNK-04");
  assert.equal(promotedProfile.progressToNextPct, 54);
  assert.equal(promotedProfile.passedCount, 1);
  assert.equal(promotedProfile.totalCorrect, 100);

  const maxRankProfile = computeCadetProfile(
    Array.from({ length: 25 }, (_, i) => ({ ...excellentAttempt, id: `m-${i}` }))
  );
  assert.equal(maxRankProfile.rank.badgeCode, TACTICAL_RANKS[TACTICAL_RANKS.length - 1].badgeCode);
  assert.equal(maxRankProfile.nextRank, null);
  assert.equal(maxRankProfile.progressToNextPct, 100);

  // Streak tracking across locked correct, wrong, and unlocked answers
  const qs = [{ c: 0 }, { c: 1 }, { c: 2 }, { c: 3 }, { c: 0 }];
  const answers = [0, 1, 0, 3, null]; // Q0 ok, Q1 ok, Q2 wrong, Q3 ok, Q4 blank
  const locked = { 0: true, 1: true, 2: true, 3: true };
  assert.deepEqual(computeQuizStreak(qs, answers, locked, 1), {
    currentStreak: 2,
    bestStreak: 2,
  });
  assert.deepEqual(computeQuizStreak(qs, answers, locked, 2), {
    currentStreak: 0,
    bestStreak: 2,
  });
  assert.deepEqual(computeQuizStreak(qs, answers, locked, 4), {
    currentStreak: 1,
    bestStreak: 2,
  });
});

test("htmlReportExporter builds valid XSS-safe standalone HTML files for result audits and analytics", () => {
  assert.equal(escapeHtml(`<script>alert("x")</script>`), `&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;`);

  const sampleQs = QUESTION_BANK.slice(0, 2);
  const session = createQuizSession({
    kind: "quick",
    title: `Maxsus <test> "sinov"`,
    questions: sampleQs,
  });
  session.answers[0] = sampleQs[0].c;
  session.answers[1] = (sampleQs[1].c + 1) % 4;
  session.locked[0] = true;
  session.locked[1] = true;

  const auditHtml = buildSessionAuditHtml(session);
  assert.ok(auditHtml.startsWith("<!doctype html>"));
  assert.ok(auditHtml.includes("Maxsus &lt;test&gt; &quot;sinov&quot;"));
  assert.ok(!auditHtml.includes("<test>"));
  assert.ok(auditHtml.includes("Savollar bo‘yicha batafsil tahlil (2 ta)"));

  const analyticsHtml = buildAnalyticsDashboardHtml([], 3);
  assert.ok(analyticsHtml.startsWith("<!doctype html>"));
  assert.ok(analyticsHtml.includes("Boshlang‘ich o‘quvchi (RNK-01)"));
  assert.ok(analyticsHtml.includes("Xatolar fondi"));
  assert.ok(analyticsHtml.includes(">3<"));
});

test("CORE, DTM, and Milliy Sertifikat (12,500 Qs) banks maintain strict distractor quality", () => {
  const banRe = /(?:^|\s|["«])(faqat|hech qachon|hech qanday|mutlaqo|ta['’‘]?sir qilmaydi)(?:\s|[,.!?;:)"»]|$)/i;
  const fillerRe = /\(-variant\)|studying-ed|\(дат\.\)/i;

  const checkBank = (label: string, qs: typeof QUESTION_BANK, maxParenOnlyC = 2) => {
    let parenOnlyC = 0;
    for (const q of qs) {
      assert.equal(q.a.length, 4, `${label} option count in ${q.id}`);
      assert.equal(q.rationales.length, 4, `${label} rationale count in ${q.id}`);
      const norm = q.a.map((o) => (/bosh harf|imlo/i.test(q.q) ? o.trim() : o.trim().toLowerCase()));
      assert.equal(new Set(norm).size, 4, `${label} duplicate option in ${q.id}: ${q.a.join(" | ")}`);
      assert.ok(q.a.every((o) => o.trim().length > 0), `${label} empty option in ${q.id}`);
      assert.ok(!q.a.some((o) => banRe.test(o)), `${label} strawman quantifier in ${q.id}: ${q.a.join(" | ")}`);
      assert.ok(!q.a.some((o) => fillerRe.test(o)), `${label} synthetic filler in ${q.id}: ${q.a.join(" | ")}`);

      const hasP = q.a.map((o) => /\([^)]+\)/.test(o));
      if (hasP[q.c] && hasP.filter(Boolean).length === 1) parenOnlyC++;

      const lens = q.a.map((o) => o.trim().length);
      const cLen = lens[q.c];
      const wLens = lens.filter((_, i) => i !== q.c);
      const avgW = wLens.reduce((a, b) => a + b, 0) / wLens.length;
      assert.ok(
        !(cLen === Math.max(...lens) && cLen > avgW * 1.6 && cLen - avgW > 18) &&
          !(cLen === Math.min(...lens) && avgW > cLen * 1.6 && avgW - cLen > 18),
        `${label} length anomaly in ${q.id}: cLen=${cLen}, avgW=${avgW.toFixed(1)}`
      );
    }
    assert.ok(parenOnlyC <= maxParenOnlyC, `${label} had ${parenOnlyC} paren-only-correct items`);
  };

  // CORE (700)
  checkBank("CORE", QUESTION_BANK, 0);

  // DTM (125)
  assert.equal(DTM_QUESTION_BANK.length, 125);
  checkBank("DTM", DTM_QUESTION_BANK, 0);
  const dtmSlots = [0, 0, 0, 0];
  for (const q of DTM_QUESTION_BANK) dtmSlots[q.c]++;
  for (let i = 0; i < 4; i++) {
    assert.ok(dtmSlots[i] >= 18, `DTM answer slot ${i} under-represented: ${dtmSlots}`);
  }

  // Milliy Sertifikat (25 modules × 500 = 12,500)
  assert.equal(MILLIY_SERTIFIKAT_MODULES.length, 25);
  const msAll = MILLIY_SERTIFIKAT_MODULES.flatMap((mod) => {
    const bank = buildCertificateModuleBank(mod.id);
    assert.equal(bank.length, 500, `Module ${mod.id} must have 500 questions`);
    return bank;
  });
  assert.equal(msAll.length, 12500);
  checkBank("MS_ALL", msAll, 2);
});




