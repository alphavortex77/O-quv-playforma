import type { StudyLesson } from "../types/quiz";

export type FlashcardTrackFilter = "all" | "military" | "dtm";

export interface StudyFlashcard {
  id: string;
  track: "military" | "dtm";
  lessonId?: string;
  category: string;
  front: string;
  back: string;
  hint?: string;
}

export interface QuickDrillStats {
  answered: number;
  correct: number;
  streak: number;
  bestStreak: number;
  xpEarned: number;
}

export const DEFAULT_QUICK_DRILL_STATS: QuickDrillStats = {
  answered: 0,
  correct: 0,
  streak: 0,
  bestStreak: 0,
  xpEarned: 0,
};

const QUICK_DRILL_KEY = "oquv_platforma_quick_drill_v1";
const MASTERED_CARDS_KEY = "oquv_platforma_mastered_cards_v1";

export function formatFocusTimer(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function recordQuickDrillResult(
  prev: QuickDrillStats,
  isCorrect: boolean,
  xpPerCorrect = 15
): QuickDrillStats {
  const nextStreak = isCorrect ? prev.streak + 1 : 0;
  const comboBonus = isCorrect && nextStreak >= 3 ? 5 : 0;
  return {
    answered: prev.answered + 1,
    correct: prev.correct + (isCorrect ? 1 : 0),
    streak: nextStreak,
    bestStreak: Math.max(prev.bestStreak, nextStreak),
    xpEarned: prev.xpEarned + (isCorrect ? xpPerCorrect + comboBonus : 0),
  };
}

export function buildAcademicFlashcards(
  lessons: readonly StudyLesson[],
  trackFilter: FlashcardTrackFilter = "all"
): StudyFlashcard[] {
  const cards: StudyFlashcard[] = [];

  for (const lesson of lessons) {
    const track: "military" | "dtm" =
      lesson.faculty === "military" ? "military" : "dtm";

    if (lesson.workedExample) {
      cards.push({
        id: `fc-ex-${lesson.id}`,
        track,
        lessonId: lesson.id,
        category: lesson.title,
        front: lesson.workedExample.prompt,
        back: lesson.workedExample.solution,
        hint: lesson.subtitle,
      });
    }
    if (lesson.formulasOrArticles && lesson.formulasOrArticles.length > 0) {
      const first = lesson.formulasOrArticles[0];
      cards.push({
        id: `fc-formula-${lesson.id}`,
        track,
        lessonId: lesson.id,
        category: lesson.title,
        front: `${lesson.title}: "${first.label}" qoidasi yoki formulasi nima?`,
        back: `${first.value}${lesson.keyRules[0] ? ` — ${lesson.keyRules[0]}` : ""}`,
        hint: lesson.subtitle,
      });
    }
  }

  const coreCards: StudyFlashcard[] = [
    {
      id: "fc-core-edulaw",
      track: "military",
      lessonId: "acad-education-law",
      category: "Huquq · Ta’lim Qonuni",
      front: "O‘zbekiston Respublikasi «Ta’lim to‘g‘risida»gi Qonuniga ko‘ra majburiy ta’lim davri necha yil?",
      back: "11 yil — 1–4-sinflar boshlang‘ich ta’lim, 5–9-sinflar tayanch o‘rta va 10–11-sinflar o‘rta ta’lim bosqichlari hisoblanadi.",
      hint: "Ta’lim tizimining huquqiy asoslari",
    },
    {
      id: "fc-core-kinematics",
      track: "military",
      lessonId: "acad-stem-kinematics-deep",
      category: "Fizika · Kinematika",
      front: "Burchak ostida otilgan jism qaysi burchakda (havo qarshiligisiz) maksimal gorizontal uzoqlikka erishadi?",
      back: "45° burchakda — chunki R = (v₀² · sin 2α) / g formulasida sin(90°) = 1 maksimal qiymatni beradi.",
      hint: "Mexanika va parabolik harakat",
    },
    {
      id: "fc-core-scholars",
      track: "military",
      lessonId: "acad-renaissance-scholars",
      category: "Tarix · Allomalar Merosi",
      front: "«Algebra» atamasi qaysi o‘rta osiyolik buyuk matematik alloma asari nomidan kelib chiqqan?",
      back: "Muhammad ibn Muso al-Xorazmiyning «Al-jabr val-muqobala» asaridan — unda tenglamalarni yechishning tizimli usullari bayon qilingan.",
      hint: "Birinchi Uyg‘onish davri ilm-fani",
    },
    {
      id: "fc-core-pythagor",
      track: "dtm",
      lessonId: "stem-geometry-trig",
      category: "Matematika · Geometriya",
      front: "To‘g‘ri burchakli uchburchakda Pifagor teoremasi formulasi qanday?",
      back: "a² + b² = c² — katetlar kvadratlarining yig‘indisi gipotenuza kvadratiga teng.",
      hint: "DTM Majburiy & Asosiy Matematika",
    },
    {
      id: "fc-core-ohm",
      track: "dtm",
      lessonId: "stem-hydro-circuits",
      category: "Fizika · Elektr zanjiri",
      front: "Zanjirning bir qismi uchun Om qonuni qanday ifodalanadi?",
      back: "I = U / R — tok kuchi kuchlanishga to‘g‘ri, qarshilikka teskari proporsional.",
      hint: "Fizika · Elektrodinamika",
    },
    {
      id: "fc-core-const",
      track: "military",
      lessonId: "acad-constitution-2023",
      category: "Huquq · Konstitutsiya",
      front: "O‘zbekiston Konstitutsiyasining 50–52-moddalarida ta’lim va ilm-fan bo‘yicha qanday kafolat berilgan?",
      back: "50-modda — har kim ta’lim olish huquqiga ega; bepul umumiy o‘rta ta’lim davlat tomonidan kafolatlanadi; 52-modda — o‘qituvchi sha’ni va qadr-qimmati davlat himoyasida.",
      hint: "Konstitutsiyaviy huquq asosi",
    },
    {
      id: "fc-core-present-perf",
      track: "dtm",
      lessonId: "lang-english-tenses",
      category: "Ingliz tili · CEFR",
      front: "Present Perfect zamonining asosiy tuzilishi qanday?",
      back: "Subject + have / has + V3 (Past Participle) — natijasi hozirgi vaqt bilan bog‘liq harakatlar uchun.",
      hint: "Milliy Sertifikat · Grammatika",
    },
  ];

  const seen = new Set(cards.map((c) => c.id));
  for (const c of coreCards) {
    if (!seen.has(c.id)) cards.push(c);
  }

  const filtered =
    trackFilter === "all" ? cards : cards.filter((c) => c.track === trackFilter);

  return filtered.slice(0, 20);
}

export function toggleMasteredCardId(
  current: readonly string[],
  cardId: string,
  mastered: boolean
): string[] {
  if (mastered) {
    return current.includes(cardId) ? [...current] : [cardId, ...current];
  }
  return current.filter((id) => id !== cardId);
}

export function loadQuickDrillStats(storage: Storage | null): QuickDrillStats {
  if (!storage) return DEFAULT_QUICK_DRILL_STATS;
  try {
    const raw = storage.getItem(QUICK_DRILL_KEY);
    if (!raw) return DEFAULT_QUICK_DRILL_STATS;
    const parsed = JSON.parse(raw) as Partial<QuickDrillStats>;
    return {
      answered: Number(parsed.answered) || 0,
      correct: Number(parsed.correct) || 0,
      streak: Number(parsed.streak) || 0,
      bestStreak: Number(parsed.bestStreak) || 0,
      xpEarned: Number(parsed.xpEarned) || 0,
    };
  } catch {
    return DEFAULT_QUICK_DRILL_STATS;
  }
}

export function saveQuickDrillStats(
  stats: QuickDrillStats,
  storage: Storage | null
): void {
  if (!storage) return;
  try {
    storage.setItem(QUICK_DRILL_KEY, JSON.stringify(stats));
  } catch {
    // ignore storage errors
  }
}

export function loadMasteredFlashcardIds(storage: Storage | null): string[] {
  if (!storage) return [];
  try {
    const raw = storage.getItem(MASTERED_CARDS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string")
      : [];
  } catch {
    return [];
  }
}

export function saveMasteredFlashcardIds(
  ids: readonly string[],
  storage: Storage | null
): void {
  if (!storage) return;
  try {
    storage.setItem(MASTERED_CARDS_KEY, JSON.stringify(ids));
  } catch {
    // ignore storage errors
  }
}
