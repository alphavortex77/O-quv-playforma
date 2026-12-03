import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Flame,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Timer,
  XCircle,
  Zap,
} from "lucide-react";
import { STUDY_LESSONS } from "../data/learningModules";
import { LETTERS } from "../data/questions";
import type { AppView, Question } from "../types/quiz";
import { playAnswerFeedback, playTacticalClick } from "../utils/soundFx";
import {
  buildAcademicFlashcards,
  formatFocusTimer,
  loadMasteredFlashcardIds,
  loadQuickDrillStats,
  recordQuickDrillResult,
  saveMasteredFlashcardIds,
  saveQuickDrillStats,
  toggleMasteredCardId,
  type FlashcardTrackFilter,
  type QuickDrillStats,
} from "../utils/studyDeckEngine";

type DeckTab = "quick" | "flashcards" | "focus";

interface InteractiveStudyDeckProps {
  questions: readonly Question[];
  soundEnabled: boolean;
  onStartDailyMission?: () => void;
  onNavigate?: (view: AppView) => void;
}

const FOCUS_PRESETS = [
  { id: "deep", label: "25 daq Dars", minutes: 25 },
  { id: "sprint", label: "15 daq Sprint", minutes: 15 },
  { id: "break", label: "5 daq Tanaffus", minutes: 5 },
] as const;

export function InteractiveStudyDeck({
  questions,
  soundEnabled,
  onStartDailyMission,
  onNavigate,
}: InteractiveStudyDeckProps) {
  const [activeTab, setActiveTab] = useState<DeckTab>("quick");
  const [flashTrack, setFlashTrack] = useState<FlashcardTrackFilter>("all");

  // Tab 1: Interactive 1-Question Quick Challenge
  const [qIdx, setQIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [drillStats, setDrillStats] = useState<QuickDrillStats>(() =>
    typeof window !== "undefined"
      ? loadQuickDrillStats(window.localStorage)
      : { answered: 0, correct: 0, streak: 0, bestStreak: 0, xpEarned: 0 }
  );

  // Tab 2: Interactive Flashcards
  const flashcards = useMemo(
    () => buildAcademicFlashcards(STUDY_LESSONS, flashTrack),
    [flashTrack]
  );
  const [cardIdx, setCardIdx] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);
  const [masteredIds, setMasteredIds] = useState<string[]>(() =>
    typeof window !== "undefined"
      ? loadMasteredFlashcardIds(window.localStorage)
      : []
  );

  // Tab 3: Study Focus Timer (Pomodoro)
  const [focusMinutes, setFocusMinutes] = useState<number>(25);
  const [secondsLeft, setSecondsLeft] = useState<number>(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [completedFocusCount, setCompletedFocusCount] = useState(0);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          setCompletedFocusCount((c) => c + 1);
          playAnswerFeedback(soundEnabled, true, 3);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, soundEnabled]);

  const safeQuestions = questions.length > 0 ? questions : [];
  const currentQuestion =
    safeQuestions.length > 0 ? safeQuestions[qIdx % safeQuestions.length] : null;
  const currentCard = flashcards[cardIdx % flashcards.length] ?? flashcards[0];

  const handleChooseQuickOption = (optIndex: number) => {
    if (!currentQuestion || selectedOpt !== null) return;
    setSelectedOpt(optIndex);
    const isCorrect = optIndex === currentQuestion.c;
    const nextStats = recordQuickDrillResult(drillStats, isCorrect, 15);
    setDrillStats(nextStats);
    saveQuickDrillStats(
      nextStats,
      typeof window !== "undefined" ? window.localStorage : null
    );
    playAnswerFeedback(soundEnabled, isCorrect, nextStats.streak);
  };

  const handleNextQuickQuestion = () => {
    playTacticalClick(soundEnabled);
    setSelectedOpt(null);
    if (safeQuestions.length > 0) {
      setQIdx((i) => (i + 1) % safeQuestions.length);
    }
  };

  const handleMarkCard = (mastered: boolean) => {
    if (!currentCard) return;
    playTacticalClick(soundEnabled);
    const next = toggleMasteredCardId(masteredIds, currentCard.id, mastered);
    setMasteredIds(next);
    saveMasteredFlashcardIds(
      next,
      typeof window !== "undefined" ? window.localStorage : null
    );
    setCardFlipped(false);
    setCardIdx((i) => (i + 1) % flashcards.length);
  };

  const masteredPct =
    flashcards.length > 0
      ? Math.round((masteredIds.length / flashcards.length) * 100)
      : 0;
  const focusTotalSecs = focusMinutes * 60;
  const focusProgressPct =
    focusTotalSecs > 0
      ? Math.round(((focusTotalSecs - secondsLeft) / focusTotalSecs) * 100)
      : 0;

  return (
    <section
      aria-labelledby="interactive-study-deck-heading"
      data-testid="interactive-study-deck"
      className="airly-glass rounded-[28px] p-5 sm:p-7 space-y-5"
    >
      {/* Top Row: Studio Title + iOS Segmented Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#007aff] dark:text-[#60a5fa]">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Interaktiv Mashq Studiyasi</span>
          </div>
          <h2
            id="interactive-study-deck-heading"
            className="font-display text-xl sm:text-2xl font-bold text-[var(--royal-ink)]"
          >
            Hoziroq bilimingizni sinab ko‘ring
          </h2>
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3 w-full lg:w-auto">
          {/* Live XP & Quick Streak Readout */}
          <div className="flex items-center gap-3 text-xs font-mono-num">
            <span className="inline-flex items-center gap-1 font-bold text-[#ea580c] dark:text-[#fb923c]">
              <Flame className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{drillStats.streak} seriya</span>
            </span>
            <span aria-hidden="true" className="text-[var(--royal-muted)]">·</span>
            <span className="font-bold text-[#007aff] dark:text-[#60a5fa]">
              +{drillStats.xpEarned} XP
            </span>
          </div>

          {/* iOS Segmented Tab Bar */}
          <div
            role="tablist"
            aria-label="Interaktiv mashq usullari"
            className="grid grid-cols-3 sm:inline-flex w-full sm:w-auto items-center p-1 rounded-full border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/95 gap-0.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "quick"}
              onClick={() => setActiveTab("quick")}
              className={`inline-flex items-center justify-center gap-1 sm:gap-1.5 px-1.5 sm:px-3.5 py-1.5 rounded-full text-[10.5px] sm:text-xs font-semibold whitespace-nowrap cursor-pointer transition-all min-w-0 ${
                activeTab === "quick"
                  ? "bg-[#007aff] text-white shadow-sm"
                  : "text-[var(--royal-muted)] hover:text-[var(--royal-ink)]"
              }`}
            >
              <Zap className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" aria-hidden="true" />
              <span>Tezkor savol</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "flashcards"}
              onClick={() => setActiveTab("flashcards")}
              className={`inline-flex items-center justify-center gap-1 sm:gap-1.5 px-1.5 sm:px-3.5 py-1.5 rounded-full text-[10.5px] sm:text-xs font-semibold whitespace-nowrap cursor-pointer transition-all min-w-0 ${
                activeTab === "flashcards"
                  ? "bg-[#007aff] text-white shadow-sm"
                  : "text-[var(--royal-muted)] hover:text-[var(--royal-ink)]"
              }`}
            >
              <Layers className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" aria-hidden="true" />
              <span>Kartochkalar</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "focus"}
              onClick={() => setActiveTab("focus")}
              className={`inline-flex items-center justify-center gap-1 sm:gap-1.5 px-1.5 sm:px-3.5 py-1.5 rounded-full text-[10.5px] sm:text-xs font-semibold whitespace-nowrap cursor-pointer transition-all min-w-0 ${
                activeTab === "focus"
                  ? "bg-[#007aff] text-white shadow-sm"
                  : "text-[var(--royal-muted)] hover:text-[var(--royal-ink)]"
              }`}
            >
              <Timer className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" aria-hidden="true" />
              <span>Fokus taymeri</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tab Panels */}
      <AnimatePresence mode="wait">
        {activeTab === "quick" && currentQuestion && (
          <motion.div
            key={`quick-${currentQuestion.id}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
          >
            {/* Question & Options */}
            <div className="lg:col-span-8 rounded-[22px] border border-[var(--royal-border)] bg-[var(--royal-surface)]/88 p-5 space-y-4">
              <div className="flex items-center justify-between gap-2 text-xs text-[var(--royal-muted)]">
                <span className="font-semibold text-[var(--royal-ink)]">
                  Savol #{qIdx + 1} · {currentQuestion.principle}
                </span>
                <span className="font-mono-num shrink-0">
                  {drillStats.correct}/{drillStats.answered} to‘g‘ri
                </span>
              </div>

              <p className="font-display text-base sm:text-lg font-bold text-[var(--royal-ink)] leading-snug">
                {currentQuestion.q}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {currentQuestion.a.map((option, idx) => {
                  const chosen = selectedOpt === idx;
                  const isCorrectOpt = idx === currentQuestion.c;
                  const answered = selectedOpt !== null;
                  let tone =
                    "border-[var(--royal-border)] bg-[var(--royal-surface-2)]/75 hover:border-[#007aff]/60 hover:bg-[var(--royal-surface)] text-[var(--royal-ink)]";

                  if (answered) {
                    if (isCorrectOpt) {
                      tone =
                        "border-emerald-500/70 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300";
                    } else if (chosen) {
                      tone =
                        "border-rose-500/70 bg-rose-500/12 text-rose-700 dark:text-rose-300";
                    } else {
                      tone =
                        "border-[var(--royal-border)]/60 bg-[var(--royal-surface-2)]/40 text-[var(--royal-muted)] opacity-75";
                    }
                  }

                  return (
                    <button
                      key={`${currentQuestion.id}-opt-${idx}`}
                      type="button"
                      disabled={answered}
                      onClick={() => handleChooseQuickOption(idx)}
                      className={`text-left rounded-2xl border p-3.5 flex items-start gap-2.5 transition-all cursor-pointer disabled:cursor-default active:scale-[0.99] ${tone}`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full text-[11px] font-mono-num font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                          answered && isCorrectOpt
                            ? "bg-emerald-500 text-white"
                            : answered && chosen
                              ? "bg-rose-500 text-white"
                              : "bg-[var(--royal-surface)] border border-[var(--royal-border)] text-[var(--royal-ink)]"
                        }`}
                      >
                        {LETTERS[idx]}
                      </span>
                      <span className="text-xs sm:text-[13px] font-medium leading-snug">
                        {option}
                      </span>
                    </button>
                  );
                })}
              </div>

              {selectedOpt !== null && (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/90 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-2.5">
                    {selectedOpt === currentQuestion.c ? (
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <XCircle
                        className="w-4 h-4 text-rose-500 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                    <div className="space-y-0.5">
                      <div className="text-xs font-bold text-[var(--royal-ink)]">
                        {selectedOpt === currentQuestion.c
                          ? "To‘g‘ri javob! +15 XP qo‘shildi"
                          : `To‘g‘ri javob: ${LETTERS[currentQuestion.c]}`}
                      </div>
                      <p className="text-xs text-[var(--royal-muted)] leading-relaxed">
                        {currentQuestion.rationales[currentQuestion.c] || currentQuestion.explanation}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleNextQuickQuestion}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full royal-btn-primary text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Keyingi savol</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </motion.div>
              )}
            </div>

            {/* Right: Instant Motivation & Daily Sprint Launcher */}
            <div className="lg:col-span-4 rounded-[22px] border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/70 p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="text-xs font-semibold text-[#007aff] dark:text-[#60a5fa]">
                  Kunlik faollik ritmi
                </div>
                <div className="font-display text-lg font-bold text-[var(--royal-ink)]">
                  Qisqa mashqlar xotirani 2x mustahkamlaydi
                </div>
                <p className="text-xs text-[var(--royal-muted)] leading-relaxed">
                  Har bir to‘g‘ri javob sizga +15 XP va ketma-ket 3 ta to‘g‘ri javobdan so‘ng qo‘shimcha bonus beradi.
                </p>

                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <div className="rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface)] p-3">
                    <div className="text-[11px] text-[var(--royal-muted)]">Rekord seriya</div>
                    <div className="font-mono-num text-lg font-bold text-[var(--royal-ink)]">
                      {drillStats.bestStreak} ta
                    </div>
                  </div>
                  <div className="rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface)] p-3">
                    <div className="text-[11px] text-[var(--royal-muted)]">Aniqlik</div>
                    <div className="font-mono-num text-lg font-bold text-[#059669] dark:text-[#34d399]">
                      {drillStats.answered > 0
                        ? `${Math.round((drillStats.correct / drillStats.answered) * 100)}%`
                        : "—"}
                    </div>
                  </div>
                </div>
              </div>

              {onStartDailyMission && (
                <button
                  type="button"
                  onClick={onStartDailyMission}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full royal-btn-tactile text-xs font-semibold text-[var(--royal-ink)] cursor-pointer"
                >
                  <BookOpen className="w-4 h-4 text-[#007aff]" aria-hidden="true" />
                  <span>To‘liq 5 savollik sprint</span>
                </button>
              )}
            </div>
          </motion.div>
        )}

        {activeTab === "flashcards" && currentCard && (
          <motion.div
            key="flashcards-tab"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
          >
            <div className="lg:col-span-8 rounded-[22px] border border-[var(--royal-border)] bg-[var(--royal-surface)]/90 p-5 sm:p-6 flex flex-col justify-between gap-5 min-h-[250px]">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--royal-muted)]">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { id: "all", label: "Barchasi" },
                      { id: "military", label: "Akademik" },
                      { id: "dtm", label: "DTM" },
                    ] as const
                  ).map((tr) => (
                    <button
                      key={tr.id}
                      type="button"
                      onClick={() => {
                        setFlashTrack(tr.id);
                        setCardIdx(0);
                        setCardFlipped(false);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer transition-colors ${
                        flashTrack === tr.id
                          ? "bg-[#007aff] text-white"
                          : "bg-[var(--royal-surface-2)] text-[var(--royal-muted)] hover:text-[var(--royal-ink)]"
                      }`}
                    >
                      {tr.label}
                    </button>
                  ))}
                  <span className="font-semibold text-[#007aff] dark:text-[#60a5fa] ml-1">
                    {currentCard.category}
                  </span>
                </div>
                <span className="font-mono-num">
                  Kartochka {(cardIdx % flashcards.length) + 1}/{flashcards.length}
                </span>
              </div>

              <div className="space-y-3 py-2">
                <p className="font-display text-lg sm:text-xl font-bold text-[var(--royal-ink)] leading-snug">
                  {cardFlipped ? currentCard.back : currentCard.front}
                </p>
                {currentCard.hint && (
                  <p className="text-xs text-[var(--royal-muted)]">
                    {cardFlipped ? "Izoh: " : "Yo‘nalish: "}
                    {currentCard.hint}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--royal-border)]/75">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      playTacticalClick(soundEnabled);
                      setCardFlipped((f) => !f);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl royal-btn-tactile text-xs font-semibold text-[var(--royal-ink)] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-[#007aff]" aria-hidden="true" />
                    <span>{cardFlipped ? "Savolni ko‘rish" : "Javobni ochish"}</span>
                  </button>
                  {onNavigate && currentCard.lessonId && (
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate(
                          currentCard.track === "military" ? "academy-docs" : "dtm"
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)] text-xs font-semibold text-[#007aff] dark:text-[#60a5fa] hover:border-[#007aff]/60 cursor-pointer transition-colors"
                    >
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>To‘liq darsni ochish</span>
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleMarkCard(false)}
                    className="px-3.5 py-2 rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)] text-xs font-semibold text-[var(--royal-muted)] hover:text-[var(--royal-ink)] cursor-pointer"
                  >
                    Qayta takrorlash
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMarkCard(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl royal-btn-success !min-h-[36px] text-xs font-semibold cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>O‘zlashtirdim</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 rounded-[22px] border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/70 p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="text-xs font-semibold text-[#059669] dark:text-[#34d399]">
                  Faol eslab qolish (Active Recall)
                </div>
                <div className="font-display text-3xl font-bold font-mono-num text-[var(--royal-ink)]">
                  {masteredPct}%
                </div>
                <p className="text-xs text-[var(--royal-muted)]">
                  {masteredIds.length} / {flashcards.length} ta muhim tushuncha, tamoyil va formula o‘zlashtirildi.
                </p>
                <div className="h-2.5 rounded-full bg-[var(--royal-surface)] border border-[var(--royal-border)] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#007aff] to-[#34c759] transition-all duration-300"
                    style={{ width: `${Math.max(4, masteredPct)}%` }}
                  />
                </div>
              </div>
              <p className="text-[11.5px] text-[var(--royal-muted)]">
                Huquqiy konspektlar, texnik pasportlar va DTM formulalarini kartochkalar yordamida tez takrorlang.
              </p>
            </div>
          </motion.div>
        )}

        {activeTab === "focus" && (
          <motion.div
            key="focus-tab"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
          >
            <div className="lg:col-span-8 rounded-[22px] border border-[var(--royal-border)] bg-[var(--royal-surface)]/90 p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="space-y-3 text-center sm:text-left">
                <div className="text-xs font-semibold text-[#007aff] dark:text-[#60a5fa]">
                  Diqqatni jamlash taymeri
                </div>
                <div className="font-mono-num text-5xl sm:text-6xl font-bold tracking-tight text-[var(--royal-ink)]">
                  {formatFocusTimer(secondsLeft)}
                </div>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  {FOCUS_PRESETS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setTimerRunning(false);
                        setFocusMinutes(p.minutes);
                        setSecondsLeft(p.minutes * 60);
                      }}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                        focusMinutes === p.minutes
                          ? "bg-[#007aff]/14 text-[#007aff] dark:text-[#60a5fa] border border-[#007aff]/40"
                          : "border border-[var(--royal-border)] text-[var(--royal-muted)] hover:text-[var(--royal-ink)]"
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-center gap-3 shrink-0">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      playTacticalClick(soundEnabled);
                      setTimerRunning((r) => !r);
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full royal-btn-primary text-xs sm:text-sm font-semibold cursor-pointer"
                  >
                    {timerRunning ? (
                      <>
                        <Pause className="w-4 h-4" aria-hidden="true" />
                        <span>To‘xtatish</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4" aria-hidden="true" />
                        <span>Boshlash</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    aria-label="Taymerni qayta o‘rnatish"
                    onClick={() => {
                      setTimerRunning(false);
                      setSecondsLeft(focusMinutes * 60);
                    }}
                    className="w-10 h-10 rounded-full royal-btn-tactile !min-h-0 flex items-center justify-center text-[var(--royal-ink)] cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
                <span className="text-xs font-mono-num text-[var(--royal-muted)]">
                  Jarayon: {focusProgressPct}% · Yakunlangan: {completedFocusCount} ta
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 rounded-[22px] border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/70 p-5 flex flex-col justify-center gap-2">
              <div className="text-xs font-semibold text-[var(--royal-ink)]">
                Pomodoro usuli bilan o‘qing
              </div>
              <p className="text-xs text-[var(--royal-muted)] leading-relaxed">
                25 daqiqa chalg‘imasdan test yoki konspekt ustida ishlang, so‘ng 5 daqiqa tanaffus qiling. Taymer tugaganda tizim tovushli signal beradi.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
