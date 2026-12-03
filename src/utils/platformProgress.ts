import type {
  AttemptRecord,
  CategoryId,
  PlatformFacultyId,
  StudyLesson,
} from "../types/quiz";

export interface FacultyProgressSummary {
  facultyId: PlatformFacultyId;
  totalLessons: number;
  completedLessons: number;
  lessonPct: number;
  quizAttemptsInFaculty: number;
  avgQuizAccuracyPct: number;
}

export interface PlatformSummary {
  totalLessons: number;
  completedLessons: number;
  lessonProgressPct: number;
  totalQuizAttempts: number;
  overallMasteryPct: number;
}

export function toggleLessonCompletion(
  completedIds: readonly string[],
  lessonId: string
): string[] {
  if (completedIds.includes(lessonId)) {
    return completedIds.filter((id) => id !== lessonId);
  }
  return [lessonId, ...completedIds];
}

export function filterStudyLessons(
  lessons: readonly StudyLesson[],
  query: string,
  faculty: PlatformFacultyId | "all" = "all"
): StudyLesson[] {
  const norm = query.trim().toLowerCase();
  return lessons.filter((lesson) => {
    if (faculty !== "all" && lesson.faculty !== faculty) return false;
    if (!norm) return true;
    return (
      lesson.title.toLowerCase().includes(norm) ||
      lesson.subtitle.toLowerCase().includes(norm) ||
      lesson.summary.toLowerCase().includes(norm) ||
      lesson.keyRules.some((r) => r.toLowerCase().includes(norm)) ||
      lesson.formulasOrArticles.some(
        (f) =>
          f.label.toLowerCase().includes(norm) ||
          f.value.toLowerCase().includes(norm)
      )
    );
  });
}

export function computeFacultyProgress(
  facultyId: PlatformFacultyId,
  lessons: readonly StudyLesson[],
  completedIds: readonly string[],
  history: readonly AttemptRecord[],
  facultyCategories: readonly CategoryId[]
): FacultyProgressSummary {
  const facultyLessons = lessons.filter((l) => l.faculty === facultyId);
  const completedSet = new Set(completedIds);
  const completedLessons = facultyLessons.filter((l) => completedSet.has(l.id)).length;
  const lessonPct =
    facultyLessons.length > 0
      ? Math.round((completedLessons / facultyLessons.length) * 100)
      : 0;

  let totalCatCorrect = 0;
  let totalCatQuestions = 0;
  let quizAttemptsInFaculty = 0;

  for (const rec of history) {
    let matchedAttempt = false;
    for (const cat of facultyCategories) {
      const stat = rec.byCategory[cat];
      if (stat && stat.total > 0) {
        totalCatCorrect += stat.correct;
        totalCatQuestions += stat.total;
        matchedAttempt = true;
      }
    }
    if (matchedAttempt) quizAttemptsInFaculty += 1;
  }

  const avgQuizAccuracyPct =
    totalCatQuestions > 0
      ? Math.round((totalCatCorrect / totalCatQuestions) * 100)
      : 0;

  return {
    facultyId,
    totalLessons: facultyLessons.length,
    completedLessons,
    lessonPct,
    quizAttemptsInFaculty,
    avgQuizAccuracyPct,
  };
}

export function computePlatformSummary(
  lessons: readonly StudyLesson[],
  completedIds: readonly string[],
  history: readonly AttemptRecord[]
): PlatformSummary {
  const validIds = new Set(lessons.map((l) => l.id));
  const completedLessons = Array.from(new Set(completedIds)).filter((id) =>
    validIds.has(id)
  ).length;
  const totalLessons = lessons.length;
  const lessonProgressPct =
    totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  const avgQuiz =
    history.length > 0
      ? history.reduce((acc, rec) => acc + rec.percentage, 0) / history.length
      : 0;

  const overallMasteryPct =
    history.length > 0
      ? Math.round(lessonProgressPct * 0.4 + avgQuiz * 0.6)
      : lessonProgressPct;

  return {
    totalLessons,
    completedLessons,
    lessonProgressPct,
    totalQuizAttempts: history.length,
    overallMasteryPct,
  };
}

export interface BallisticsSimulationResult {
  flightTimeSec: number;
  maxHeightM: number;
  rangeM: number;
  trajectoryPoints: Array<{ x: number; y: number }>;
}

export function computeBallisticKinematics(
  velocityMs: number,
  angleDeg: number,
  gravity = 9.81
): BallisticsSimulationResult {
  const safeV = Math.max(10, Math.min(1200, velocityMs));
  const safeAngle = Math.max(5, Math.min(85, angleDeg));
  const rad = (safeAngle * Math.PI) / 180;
  const vx = safeV * Math.cos(rad);
  const vy = safeV * Math.sin(rad);

  const flightTimeSec = Number(((2 * vy) / gravity).toFixed(2));
  const maxHeightM = Number(((vy * vy) / (2 * gravity)).toFixed(1));
  const rangeM = Number((vx * flightTimeSec).toFixed(1));

  const steps = 24;
  const trajectoryPoints: Array<{ x: number; y: number }> = [];
  for (let i = 0; i <= steps; i++) {
    const t = (flightTimeSec * i) / steps;
    const x = vx * t;
    const y = Math.max(0, vy * t - 0.5 * gravity * t * t);
    trajectoryPoints.push({ x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) });
  }

  return {
    flightTimeSec,
    maxHeightM,
    rangeM,
    trajectoryPoints,
  };
}

export interface CircuitSimulationResult {
  currentA: number;
  powerW: number;
  safetyStatus: "nominal" | "elevated" | "overload";
  statusLabel: string;
}

export function computeOhmsCircuit(
  voltageV: number,
  resistanceOhm: number
): CircuitSimulationResult {
  const safeV = Math.max(1, Math.min(240, voltageV));
  const safeR = Math.max(1, Math.min(100, resistanceOhm));
  const currentA = Number((safeV / safeR).toFixed(2));
  const powerW = Number((safeV * currentA).toFixed(1));

  if (currentA > 12 || powerW > 600) {
    return {
      currentA,
      powerW,
      safetyStatus: "overload",
      statusLabel: "YUQORI YUKLAMA",
    };
  }
  if (currentA > 5 || powerW > 180) {
    return {
      currentA,
      powerW,
      safetyStatus: "elevated",
      statusLabel: "KENGAYTIRILGAN REJIM",
    };
  }
  return {
    currentA,
    powerW,
    safetyStatus: "nominal",
    statusLabel: "NOMINAL HOLAT",
  };
}
