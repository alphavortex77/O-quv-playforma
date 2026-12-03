import type {
  AttemptRecord,
  CategoryId,
  CategoryScoreStat,
  StudyLesson,
} from "../types/quiz";

export interface CurriculumStageMeta {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  lessonIds: readonly string[];
  targetView: "academy-docs" | "qurollar" | "dtm";
}

export const MILITARY_CURRICULUM_STAGES: readonly CurriculumStageMeta[] = [
  {
    id: "stage-law",
    order: 1,
    title: "1-bosqich · Huquq va Konstitutsiya",
    subtitle: "Ta’lim to‘g‘risidagi qonun, Konstitutsiya 50–54-moddalari va akademik halollik",
    lessonIds: ["acad-education-law", "acad-constitution-2023"],
    targetView: "academy-docs",
  },
  {
    id: "stage-stem",
    order: 2,
    title: "2-bosqich · Fan va Texnologiya (STEM)",
    subtitle: "Kinematika, algoritmlar murakkabligi, fizika va 15 ta Fan va Texnologiya bileti",
    lessonIds: ["acad-stem-kinematics-deep", "acad-algorithms-complexity"],
    targetView: "qurollar",
  },
  {
    id: "stage-humanities",
    order: 3,
    title: "3-bosqich · Tarix, Meros va Psixologiya",
    subtitle: "Markaziy Osiyo uyg‘onish davri allomalari, jadidchilik va o‘qish psixologiyasi",
    lessonIds: ["acad-renaissance-scholars", "acad-study-psychology"],
    targetView: "academy-docs",
  },
];

export const DTM_CURRICULUM_STAGES: readonly CurriculumStageMeta[] = [
  {
    id: "stage-dtm-stem",
    order: 1,
    title: "1-bosqich · Matematika va Fizika (STEM)",
    subtitle: "Algebra, geometriya, kinematika parabolasi va Om qonuni laboratoriyasi",
    lessonIds: [
      "stem-algebra-comb",
      "stem-geometry-trig",
      "stem-kinematics-ballistics",
      "stem-hydro-circuits",
    ],
    targetView: "dtm",
  },
  {
    id: "stage-dtm-lang",
    order: 2,
    title: "2-bosqich · Tillar va Imtihon Strategiyasi",
    subtitle: "Ona tili imlo, Ingliz tili shart gaplari va 189 ballik DTM strategiyasi",
    lessonIds: ["lang-onatili-imlo", "lang-english-tenses", "lib-dtm-strategy"],
    targetView: "dtm",
  },
];

const CATEGORY_LABELS: Record<CategoryId, string> = {
  combat: "Jangovor tayyorgarlik",
  moral: "Ma’naviy-ma’rifiy tayyorgarlik",
  logic: "Mantiqiy fikrlash",
  math: "Matematika",
  physics: "Fizika",
  weapons: "Fan va Texnologiya",
};

export interface LessonCheckEvaluation {
  answered: boolean;
  isCorrect: boolean;
  correctIndex: number;
  explanation: string;
}

export function evaluateLessonCheck(
  lesson: StudyLesson | null | undefined,
  selectedIdx: number | null
): LessonCheckEvaluation {
  if (!lesson?.checkQuestion) {
    return {
      answered: false,
      isCorrect: false,
      correctIndex: 0,
      explanation: "",
    };
  }
  const cq = lesson.checkQuestion;
  if (selectedIdx === null || selectedIdx < 0 || selectedIdx > 3) {
    return {
      answered: false,
      isCorrect: false,
      correctIndex: cq.c,
      explanation: "",
    };
  }
  return {
    answered: true,
    isCorrect: selectedIdx === cq.c,
    correctIndex: cq.c,
    explanation: cq.explanation,
  };
}

export interface CategoryAccuracyAggregate {
  category: CategoryId;
  label: string;
  answered: number;
  correct: number;
  accuracyPct: number;
}

export function computeWeakCategories(
  history: readonly AttemptRecord[]
): CategoryAccuracyAggregate[] {
  const acc: Record<CategoryId, { answered: number; correct: number }> = {
    combat: { answered: 0, correct: 0 },
    moral: { answered: 0, correct: 0 },
    logic: { answered: 0, correct: 0 },
    math: { answered: 0, correct: 0 },
    physics: { answered: 0, correct: 0 },
    weapons: { answered: 0, correct: 0 },
  };

  for (const att of history) {
    if (!att.byCategory) continue;
    (Object.keys(acc) as CategoryId[]).forEach((cat) => {
      const stat = att.byCategory[cat];
      if (!stat) return;
      const solved = stat.correct + stat.wrong;
      if (solved > 0) {
        acc[cat].answered += solved;
        acc[cat].correct += stat.correct;
      }
    });
  }

  return (Object.keys(acc) as CategoryId[])
    .filter((cat) => acc[cat].answered > 0)
    .map((cat) => ({
      category: cat,
      label: CATEGORY_LABELS[cat],
      answered: acc[cat].answered,
      correct: acc[cat].correct,
      accuracyPct: Math.round((acc[cat].correct / acc[cat].answered) * 100),
    }))
    .sort((a, b) => a.accuracyPct - b.accuracyPct || b.answered - a.answered);
}

export function getRecommendedNextLesson(
  lessons: readonly StudyLesson[],
  completedLessonIds: readonly string[],
  history: readonly AttemptRecord[] = []
): StudyLesson | null {
  if (lessons.length === 0) return null;
  const completedSet = new Set(completedLessonIds);
  const incomplete = lessons.filter((l) => !completedSet.has(l.id));
  const pool = incomplete.length > 0 ? incomplete : lessons;

  const weakCats = computeWeakCategories(history);
  for (const weak of weakCats) {
    if (weak.accuracyPct >= 85) continue;
    const match = pool.find((l) => l.relatedCategory === weak.category);
    if (match) return match;
  }

  const primaryFirst = pool.find((l) => l.faculty === "military");
  return primaryFirst ?? pool[0] ?? null;
}

export interface StudyRemediationItem {
  category: CategoryId;
  label: string;
  accuracyPct: number;
  solvedCount: number;
  recommendedLesson: StudyLesson | null;
  targetView: "academy-docs" | "qurollar" | "dtm";
  actionLabel: string;
}

export function buildWeakCategoryStudyPlan(
  byCategory: Record<CategoryId, CategoryScoreStat>,
  lessons: readonly StudyLesson[]
): StudyRemediationItem[] {
  const rows: StudyRemediationItem[] = [];

  (Object.keys(byCategory) as CategoryId[]).forEach((cat) => {
    const stat = byCategory[cat];
    if (!stat) return;
    const solved = stat.correct + stat.wrong;
    if (solved === 0) return;

    const accuracyPct = Math.round((stat.correct / solved) * 100);
    if (accuracyPct >= 80) return;

    const lesson = lessons.find((l) => l.relatedCategory === cat) ?? null;
    const targetView: "academy-docs" | "qurollar" | "dtm" =
      cat === "weapons"
        ? "qurollar"
        : lesson?.faculty === "military"
          ? "academy-docs"
          : "dtm";

    rows.push({
      category: cat,
      label: CATEGORY_LABELS[cat],
      accuracyPct,
      solvedCount: solved,
      recommendedLesson: lesson,
      targetView,
      actionLabel:
        cat === "weapons"
          ? "Fan modulini o‘rganish"
          : lesson
            ? "Konspektni o‘qish"
            : "Mavzuni takrorlash",
    });
  });

  return rows.sort((a, b) => a.accuracyPct - b.accuracyPct);
}

export function parseRangeMeters(rangeValue: string): number {
  const cleaned = rangeValue.replace(/\s+/g, " ").trim();
  const kmMatch = cleaned.match(/(\d+(?:[.,]\d+)?)\s*km/i);
  if (kmMatch) {
    const num = Number(kmMatch[1].replace(",", "."));
    return Number.isFinite(num) ? Math.round(num * 1000) : 0;
  }
  const compact = cleaned.replace(/(\d)\s+(?=\d{3})/g, "$1");
  const matches = [...compact.matchAll(/\d+(?:[.,]\d+)?/g)].map((m) =>
    Number(m[0].replace(",", "."))
  );
  if (matches.length === 0) return 0;
  return Math.round(Math.max(...matches));
}
