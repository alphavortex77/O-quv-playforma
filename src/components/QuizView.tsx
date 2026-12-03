import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Flag,
  Flame,
  Grid3X3,
  Lightbulb,
  LogOut,
  Pause,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
  XCircle,
} from "lucide-react";
import { DTM_SUBJECT_META } from "../data/dtmQuestions";
import {
  CATEGORY_META,
  COMBAT_BRANCH_META,
  DIFFICULTY_LABELS,
  LETTERS,
} from "../data/questions";
import type { QuizMode, QuizSession } from "../types/quiz";
import { computeQuizStreak } from "../utils/gamificationEngine";
import { formatDuration, getRemainingFiftyFifty } from "../utils/quizEngine";

interface QuizViewProps {
  session: QuizSession;
  soundEnabled: boolean;
  savedIds: readonly string[];
  autoAdvancing?: boolean;
  autoAdvanceEnabled?: boolean;
  onToggleAutoAdvance?: () => void;
  onToggleSound: () => void;
  onToggleSave: (questionId: string) => void;
  onSelectOption: (optionIndex: number) => void;
  onToggleMode: (mode: QuizMode) => void;
  onUseFiftyFifty: () => void;
  onToggleFlag: () => void;
  onJump: (delta: number) => void;
  onJumpTo: (index: number) => void;
  onTogglePause: () => void;
  onFinish: () => void;
  onExit: () => void;
}

type MapFilter = "all" | "unanswered" | "flagged";

export function QuizView({
  session,
  soundEnabled,
  savedIds,
  autoAdvancing = false,
  autoAdvanceEnabled = true,
  onToggleAutoAdvance,
  onToggleSound,
  onToggleSave,
  onSelectOption,
  onToggleMode,
  onUseFiftyFifty,
  onToggleFlag,
  onJump,
  onJumpTo,
  onTogglePause,
  onFinish,
  onExit,
}: QuizViewProps) {
  const [showMap, setShowMap] = useState(false);
  const [mapFilter, setMapFilter] = useState<MapFilter>("all");
  const [showAllRationales, setShowAllRationales] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [confirmFinish, setConfirmFinish] = useState(false);

  useEffect(() => {
    setShowHint(false);
    setShowAllRationales(false);
  }, [session.idx, session.id]);

  const q = session.questions[session.idx];
  const chosen = session.answers[session.idx];
  const locked = Boolean(session.locked[session.idx]);
  const elim = session.elim[session.idx] ?? [];
  const isFlagged = Boolean(session.flagged[session.idx]);
  const fiftyLeft = getRemainingFiftyFifty(session);
  const answeredCount = session.answers.filter((a) => a !== null).length;
  const flaggedCount = Object.values(session.flagged).filter(Boolean).length;
  const pct = Math.round(((session.idx + 1) / session.questions.length) * 100);
  const catMeta = CATEGORY_META[q.cat];
  const combatBranchMeta = q.combatBranch ? COMBAT_BRANCH_META[q.combatBranch] : null;
  const subjectLabel = q.dtmSubject
    ? DTM_SUBJECT_META[q.dtmSubject].label
    : catMeta.label;
  const questionPoints = q.dtmPoints ?? catMeta.points;

  const remainingSeconds =
    session.durationSeconds !== null
      ? Math.max(0, session.durationSeconds - session.elapsedSeconds)
      : null;

  const timerDisplay =
    remainingSeconds !== null
      ? formatDuration(remainingSeconds)
      : formatDuration(session.elapsedSeconds);

  const isSaved = savedIds.includes(q.id);
  const { currentStreak, bestStreak } = computeQuizStreak(
    session.questions,
    session.answers,
    session.locked,
    session.idx
  );

  const isLowTime = remainingSeconds !== null && remainingSeconds <= 300;

  return (
    <div className="space-y-5">
      {/* Workspace Session Toolbar */}
      <div className="royal-card rounded-2xl p-4 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 min-w-0">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm min-w-0">
            <strong className="font-bold text-[var(--royal-ink)]">
              {session.title}
            </strong>
            <span aria-hidden="true" className="text-[var(--royal-muted)]">·</span>
            <span className="font-mono-num text-[var(--royal-gold)] font-semibold whitespace-nowrap">
              Savol {session.idx + 1}/{session.questions.length}
            </span>
            <span aria-hidden="true" className="text-[var(--royal-muted)]">·</span>
            <span className="font-mono-num text-xs text-[var(--royal-muted)] whitespace-nowrap">
              Javob berilgan: {answeredCount}/{session.questions.length}
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs text-[var(--royal-muted)] shrink-0">
            <span
              className={`inline-flex items-center gap-1.5 font-mono-num font-semibold whitespace-nowrap ${
                isLowTime ? "text-[var(--royal-bad)]" : "text-[var(--royal-ink)]"
              }`}
            >
              <Clock className="w-3.5 h-3.5 text-[var(--royal-gold)] shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">
                {remainingSeconds !== null ? "Qolgan vaqt: " : "Sarflangan vaqt: "}
                {timerDisplay}
              </span>
            </span>
            <button
              type="button"
              onClick={onTogglePause}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--royal-gold)] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              {session.paused ? (
                <>
                  <Play className="w-3 h-3" aria-hidden="true" />
                  <span>Davom ettirish</span>
                </>
              ) : (
                <>
                  <Pause className="w-3 h-3" aria-hidden="true" />
                  <span>Pauza</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pt-2.5 border-t border-[var(--royal-border)]/70">
          {/* Instant vs Exam segmented switcher */}
          <div
            role="group"
            aria-label="Test rejimi"
            className="inline-flex items-center p-0.5 rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)] shadow-[inset_0_1px_2px_rgba(20,36,58,0.06)]"
          >
            <button
              type="button"
              onClick={() => onToggleMode("instant")}
              aria-pressed={session.mode === "instant"}
              className={`px-3 py-1.5 text-xs font-bold rounded-[10px] transition-all whitespace-nowrap cursor-pointer ${
                session.mode === "instant"
                  ? "bg-gradient-to-r from-[var(--btn-grad-from)] to-[var(--btn-grad-to)] text-white shadow-sm"
                  : "text-[var(--royal-muted)] hover:text-[var(--royal-ink)]"
              }`}
            >
              O‘quv rejimi
            </button>
            <button
              type="button"
              onClick={() => onToggleMode("exam")}
              aria-pressed={session.mode === "exam"}
              className={`px-3 py-1.5 text-xs font-bold rounded-[10px] transition-all whitespace-nowrap cursor-pointer ${
                session.mode === "exam"
                  ? "bg-gradient-to-r from-[var(--btn-grad-from)] to-[var(--btn-grad-to)] text-white shadow-sm"
                  : "text-[var(--royal-muted)] hover:text-[var(--royal-ink)]"
              }`}
            >
              Imtihon
            </button>
          </div>

          {session.mode === "instant" && onToggleAutoAdvance && (
            <button
              type="button"
              onClick={onToggleAutoAdvance}
              aria-pressed={autoAdvanceEnabled}
              title="To‘g‘ri javobdan keyin avtomatik o‘tish"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 !min-h-[38px] rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-all ${
                autoAdvanceEnabled
                  ? "royal-btn-tactile !border-[#007aff]/45 text-[#007aff] dark:text-[#60a5fa]"
                  : "royal-btn-tactile text-[var(--royal-muted)]"
              }`}
            >
              <span>{autoAdvanceEnabled ? "Avto-o‘tish: Yoqiq" : "Avto-o‘tish: O‘chiq"}</span>
            </button>
          )}

          {!locked && (
            <button
              type="button"
              onClick={() => setShowHint((v) => !v)}
              aria-pressed={showHint}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 !min-h-[38px] rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-all ${
                showHint
                  ? "royal-btn-tactile !border-[var(--royal-gold-line)] text-[var(--royal-gold)]"
                  : "royal-btn-tactile text-[var(--royal-ink)]"
              }`}
            >
              <Lightbulb className="w-3.5 h-3.5 text-[var(--royal-gold)]" aria-hidden="true" />
              <span>Maslahat</span>
            </button>
          )}

          <button
            type="button"
            disabled={locked || elim.length > 0 || fiftyLeft === 0}
            onClick={onUseFiftyFifty}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 !min-h-[38px] royal-btn-tactile text-xs font-bold text-[var(--royal-ink)] disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[var(--royal-gold)]" aria-hidden="true" />
            <span>50/50 ({fiftyLeft})</span>
          </button>

          <button
            type="button"
            onClick={onToggleFlag}
            aria-pressed={isFlagged}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 !min-h-[38px] rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-all ${
              isFlagged
                ? "royal-btn-warning"
                : "royal-btn-tactile text-[var(--royal-ink)]"
            }`}
          >
            <Flag className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isFlagged ? "Belgilangan" : "Belgilash"}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleSave(q.id)}
            aria-pressed={isSaved}
            aria-label={isSaved ? "Saqlanganlardan olib tashlash" : "Savolni saqlash"}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 !min-h-[38px] rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-all ${
              isSaved
                ? "royal-btn-tactile !border-[var(--royal-neon-accent)]/60 !bg-[var(--royal-neon-accent)]/12 text-[var(--royal-neon-accent)]"
                : "royal-btn-tactile text-[var(--royal-ink)]"
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isSaved ? "Saqlandi" : "Saqlash"}</span>
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? "Tovushni o‘chirish" : "Tovushni yoqish"}
            className="inline-flex items-center justify-center w-[38px] h-[38px] !min-h-[38px] royal-btn-tactile text-xs font-bold text-[var(--royal-ink)] whitespace-nowrap cursor-pointer"
          >
            {soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-[var(--royal-gold)]" aria-hidden="true" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-[var(--royal-muted)]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setShowMap((prev) => !prev)}
            aria-expanded={showMap}
            aria-pressed={showMap}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 !min-h-[38px] rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-all ${
              showMap
                ? "royal-btn-tactile !border-[var(--btn-grad-from)]/55 !bg-[var(--btn-grad-from)]/12 text-[var(--royal-neon-accent)]"
                : "royal-btn-tactile text-[var(--royal-ink)]"
            }`}
          >
            <Grid3X3 className="w-3.5 h-3.5 text-[var(--royal-gold)]" aria-hidden="true" />
            <span>Xarita</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (answeredCount < session.questions.length) {
                setConfirmFinish(true);
              } else {
                onFinish();
              }
            }}
            className="px-4 py-1.5 !min-h-[38px] rounded-xl royal-btn-primary text-xs font-bold whitespace-nowrap cursor-pointer"
          >
            Yakunlash
          </button>
        </div>
      </div>

      {/* Inline Finish Confirmation (no window.confirm) */}
      {confirmFinish && (
        <div
          role="alertdialog"
          aria-labelledby="confirm-finish-title"
          className="royal-card rounded-2xl border-[var(--royal-gold-line)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <AlertCircle
              className="w-5 h-5 text-[var(--royal-gold)] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <p id="confirm-finish-title" className="text-sm font-bold text-[var(--royal-ink)]">
                Hali {session.questions.length - answeredCount} ta savol javobsiz qolgan
              </p>
              <p className="text-xs text-[var(--royal-muted)] mt-0.5">
                Imtihonni yakunlashni tasdiqlaysizmi yoki davom etasizmi?
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setConfirmFinish(false)}
              className="px-3.5 py-2 rounded-lg border border-[var(--royal-border)] bg-[var(--royal-surface-2)] text-xs font-semibold text-[var(--royal-ink)] cursor-pointer"
            >
              Davom etish
            </button>
            <button
              type="button"
              onClick={onFinish}
              className="px-3.5 py-2 rounded-lg bg-[var(--royal-navy)] text-[var(--royal-navy-ink)] text-xs font-bold cursor-pointer"
            >
              Ha, yakunlash
            </button>
          </div>
        </div>
      )}

      {/* Live Combo Streak + Progress Bar */}
      <div className="space-y-2">
        {session.mode === "instant" && currentStreak >= 2 && (
          <motion.div
            key={currentStreak}
            initial={{ opacity: 0, scale: 0.88, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 460, damping: 24 }}
            className="flex items-center justify-between text-xs font-bold text-[var(--royal-gold)]"
          >
            <span className="inline-flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-[var(--royal-gold)]" aria-hidden="true" />
              <span className="font-mono-num">
                ×{currentStreak} ketma-ket to‘g‘ri javob seriyasi!
              </span>
            </span>
            <span className="font-mono-num text-[var(--royal-muted)]">
              Eng uzun seriya: ×{bestStreak}
            </span>
          </motion.div>
        )}

        <div
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Test jarayoni"
          className="h-2 rounded-full bg-[var(--royal-surface-2)] overflow-hidden border border-[var(--royal-border)]"
        >
          <div
            className="h-full bg-gradient-to-r from-[var(--royal-gold-line)] to-[var(--royal-neon-accent)] shadow-[0_0_12px_var(--royal-neon-glow)] transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Question Map Drawer */}
      {showMap && (
        <section
          aria-label="Savollar xaritasi"
          className="royal-card rounded-2xl p-5 space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-bold text-[var(--royal-ink)]">
                Savollar xaritasi
              </h2>
              <p className="text-xs text-[var(--royal-muted)] mt-0.5">
                Belgilangan: {flaggedCount} · Javobsiz:{" "}
                {session.questions.length - answeredCount}
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              {(
                [
                  { id: "all", label: "Barchasi" },
                  { id: "unanswered", label: "Javobsiz" },
                  { id: "flagged", label: "Belgilangan" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMapFilter(tab.id)}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                    mapFilter === tab.id
                      ? "bg-[var(--royal-navy)] text-[var(--royal-navy-ink)]"
                      : "bg-[var(--royal-surface-2)] text-[var(--royal-muted)] hover:text-[var(--royal-ink)]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-10 md:grid-cols-12 lg:grid-cols-15 gap-1.5">
            {session.questions.map((it, qi) => {
              const ans = session.answers[qi];
              const isLocked = Boolean(session.locked[qi]);
              const flag = Boolean(session.flagged[qi]);

              if (mapFilter === "unanswered" && ans !== null) return null;
              if (mapFilter === "flagged" && !flag) return null;

              let statusClass =
                "border-[var(--royal-border)] bg-[var(--royal-surface-2)] text-[var(--royal-ink)]";
              let statusText = "Javobsiz";
              if (ans !== null) {
                if (isLocked) {
                  if (ans === it.c) {
                    statusClass =
                      "bg-[var(--royal-ok)] text-white border-[var(--royal-ok)]";
                    statusText = "To‘g‘ri";
                  } else {
                    statusClass =
                      "bg-[var(--royal-bad)] text-white border-[var(--royal-bad)]";
                    statusText = "Xato";
                  }
                } else {
                  statusClass =
                    "bg-[var(--royal-navy)] text-[var(--royal-navy-ink)] border-[var(--royal-gold-line)]";
                  statusText = "Tanlangan";
                }
              }

              return (
                <button
                  key={it.id}
                  type="button"
                  onClick={() => {
                    onJumpTo(qi);
                    setShowAllRationales(false);
                  }}
                  aria-label={`Savol ${qi + 1}: ${statusText}${flag ? ", belgilangan" : ""}`}
                  className={`relative h-9 rounded-lg border text-xs font-mono-num font-bold transition-transform cursor-pointer ${statusClass} ${
                    qi === session.idx
                      ? "ring-2 ring-[var(--royal-gold-line)] ring-offset-1 ring-offset-[var(--royal-surface)]"
                      : ""
                  }`}
                >
                  <span>{qi + 1}</span>
                  {flag && (
                    <span
                      aria-hidden="true"
                      className="absolute top-0.5 right-1 text-[9px] leading-none text-[var(--royal-gold)]"
                    >
                      ★
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Main Question Stage */}
      <article className="royal-card airly-sheen rounded-2xl p-5 sm:p-7 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={q.id + "-" + session.idx}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Unboxed Metadata Line (Zero-Pill Discipline) */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-[var(--royal-gold)]">
              <span>{subjectLabel}</span>
              {combatBranchMeta && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[var(--royal-neon-accent)]">{combatBranchMeta.label}</span>
                </>
              )}
              {q.weaponTag && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[var(--royal-neon-accent)]">{q.weaponTag}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span className="font-mono-num">{questionPoints.toFixed(1)} ball</span>
              <span aria-hidden="true">·</span>
              <span>{DIFFICULTY_LABELS[q.difficulty]}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[var(--royal-muted)] font-medium">{q.principle}</span>
            </div>

            <h2 className="font-display text-[19px] sm:text-[24px] font-bold text-[var(--royal-ink)] mt-3.5 mb-5 leading-[1.36] tracking-[-0.016em] max-w-[68ch]">
              <span className="font-mono-num text-[var(--royal-gold)] mr-2.5">{session.idx + 1}.</span>
              {q.q}
            </h2>

            {showHint && !locked && (
              <div className="mb-5 rounded-2xl border border-[#007aff]/25 bg-[#007aff]/8 p-4 flex items-start gap-3">
                <Lightbulb
                  className="w-4 h-4 text-[#007aff] dark:text-[#60a5fa] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="text-xs sm:text-sm text-[var(--royal-ink)] leading-relaxed space-y-1">
                  <div>
                    <strong className="text-[#007aff] dark:text-[#60a5fa]">
                      Tayanch tamoyil ({combatBranchMeta ? `${subjectLabel} · ${combatBranchMeta.label}` : subjectLabel}):{" "}
                    </strong>
                    {q.principle}
                  </div>
                  <p className="text-xs text-[var(--royal-muted)]">
                    Avval shartdagi asosiy kalit so‘zni aniqlang va chalg‘ituvchi variantlarni
                    solishtiring. Zarurat bo‘lsa, 50/50 yordamidan foydalanishingiz mumkin.
                  </p>
                </div>
              </div>
            )}

            {/* Pause Curtain */}
            {session.paused ? (
              <div className="rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)] p-8 text-center space-y-3">
                <p className="font-display text-xl font-bold text-[var(--royal-ink)]">
                  Test vaqtincha pauzaga qo‘yildi
                </p>
                <p className="text-sm text-[var(--royal-muted)]">
                  Tayyor bo‘lganingizda davom ettirish tugmasini bosing.
                </p>
                <button
                  type="button"
                  onClick={onTogglePause}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--royal-navy)] text-[var(--royal-navy-ink)] text-sm font-bold cursor-pointer"
                >
                  <Play className="w-4 h-4" aria-hidden="true" />
                  <span>Davom ettirish</span>
                </button>
              </div>
            ) : (
              <>
                {/* 4 Options */}
                <div className="space-y-3" role="group" aria-label="Javob variantlari">
                  {q.a.map((opt, i) => {
                    const isEliminated = elim.includes(i);
                    const isChosen = chosen === i;
                    const isCorrect = i === q.c;

                    let cardStyle =
                      "border-[var(--royal-border)] bg-[var(--royal-surface-2)] hover:border-[var(--royal-gold-line)]";
                    let letterStyle =
                      "border-[var(--royal-border)] bg-[var(--royal-surface)] text-[var(--royal-gold)]";
                    let statusIcon = null;

                    if (isEliminated && !locked) {
                      cardStyle =
                        "border-[var(--royal-border)] bg-[var(--royal-surface-2)] opacity-40 line-through cursor-not-allowed";
                    } else if (!locked && isChosen && session.mode === "exam") {
                      cardStyle =
                        "border-[var(--royal-gold-line)] bg-[var(--royal-surface-2)] ring-1 ring-[var(--royal-gold-line)]";
                      letterStyle =
                        "border-[var(--royal-gold-line)] bg-[var(--royal-navy)] text-[var(--royal-navy-ink)]";
                    } else if (locked) {
                      if (isCorrect) {
                        cardStyle =
                          "border-[var(--royal-ok)] bg-[var(--royal-ok-bg)] animate-correct-pulse";
                        letterStyle =
                          "border-[var(--royal-ok)] bg-[var(--royal-ok)] text-white";
                        statusIcon = (
                          <CheckCircle2
                            className="w-5 h-5 text-[var(--royal-ok)] shrink-0 ml-auto"
                            aria-label="To‘g‘ri javob"
                          />
                        );
                      } else if (isChosen) {
                        cardStyle =
                          "border-[var(--royal-bad)] bg-[var(--royal-bad-bg)] animate-shake";
                        letterStyle =
                          "border-[var(--royal-bad)] bg-[var(--royal-bad)] text-white";
                        statusIcon = (
                          <XCircle
                            className="w-5 h-5 text-[var(--royal-bad)] shrink-0 ml-auto"
                            aria-label="Xato tanlov"
                          />
                        );
                      }
                    }

                    return (
                      <motion.button
                        key={i}
                        type="button"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.18, delay: i * 0.035, ease: [0.16, 1, 0.3, 1] }}
                        disabled={locked || isEliminated}
                        onClick={() => onSelectOption(i)}
                        className={`w-full text-left flex items-start gap-3.5 p-4 sm:p-4.5 rounded-2xl border shadow-[inset_0_1px_0_0_var(--royal-bevel-top),0_6px_14px_-10px_rgba(0,0,0,0.3)] transition-[border-color,background-color,box-shadow,transform] duration-150 enabled:hover:translate-x-0.5 cursor-pointer disabled:cursor-default ${cardStyle}`}
                      >
                        <span
                          className={`w-7 h-7 rounded-lg border inline-flex items-center justify-center font-mono-num text-xs font-bold shrink-0 mt-0.5 ${letterStyle}`}
                        >
                          {LETTERS[i]}
                        </span>
                        <span className="text-[15px] sm:text-[15.5px] font-medium text-[var(--royal-ink)] leading-[1.58] tracking-[-0.004em]">
                          {opt}
                        </span>
                        {statusIcon}
                      </motion.button>
                    );
                  })}
                </div>

                {/* Diagnostic Panel (Instant Mode or Locked Question) */}
                {locked && chosen !== null && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-6 rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)] p-5 space-y-3"
                  >
                <div className="flex flex-wrap items-center justify-between gap-2 font-bold text-sm">
                  {chosen === q.c ? (
                    <>
                      <div className="flex items-center gap-2">
                        <CheckCircle2
                          className="w-5 h-5 text-[var(--royal-ok)] shrink-0"
                          aria-hidden="true"
                        />
                        <span className="text-[var(--royal-ok)]">
                          To‘g‘ri javob (+{questionPoints.toFixed(1)} ball)
                        </span>
                      </div>
                      {autoAdvancing && session.idx < session.questions.length - 1 && (
                        <span className="text-xs font-mono-num text-[var(--royal-neon-accent)]">
                          0.9 soniyadan so‘ng keyingi savolga o‘tiladi...
                        </span>
                      )}
                    </>
                  ) : (
                    <div className="flex items-center gap-2">
                      <XCircle
                        className="w-5 h-5 text-[var(--royal-bad)] shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-[var(--royal-bad)]">
                        Xato tanlov ({LETTERS[chosen]}) — To‘g‘ri javob: {LETTERS[q.c]}
                      </span>
                    </div>
                  )}
                </div>

                {chosen !== q.c && (
                  <div className="rounded-lg border border-[var(--royal-bad)] bg-[var(--royal-bad-bg)] p-3.5 text-sm text-[var(--royal-ink)]">
                    <strong className="text-[var(--royal-bad)]">
                      Tanlangan tuzoq ({LETTERS[chosen]}):
                    </strong>{" "}
                    {q.rationales[chosen]}
                  </div>
                )}

                <p className="text-sm text-[var(--royal-ink)] leading-relaxed">
                  <strong className="text-[var(--royal-ok)]">
                    To‘g‘ri javob asosi ({LETTERS[q.c]}):
                  </strong>{" "}
                  {q.rationales[q.c]}
                </p>

                <p className="text-sm text-[var(--royal-muted)] leading-relaxed">
                  <strong className="text-[var(--royal-ink)]">Professor xulosasi:</strong>{" "}
                  {q.explanation}
                </p>

                <div className="pt-2 border-t border-[var(--royal-border)]">
                  <button
                    type="button"
                    onClick={() => setShowAllRationales((prev) => !prev)}
                    aria-expanded={showAllRationales}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--royal-gold)] hover:underline cursor-pointer"
                  >
                    {showAllRationales ? (
                      <>
                        <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Barcha 4 variant tahlilini yopish</span>
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Barcha 4 variant tahlilini ko‘rish</span>
                      </>
                    )}
                  </button>

                  {showAllRationales && (
                    <ul className="mt-3 space-y-2 text-xs">
                      {q.rationales.map((rat, ri) => (
                        <li
                          key={ri}
                          className="rounded-lg border border-[var(--royal-border)] bg-[var(--royal-surface)] p-3"
                        >
                          <strong
                            className={
                              ri === q.c
                                ? "text-[var(--royal-ok)]"
                                : "text-[var(--royal-gold)]"
                            }
                          >
                            {LETTERS[ri]} ({ri === q.c ? "To‘g‘ri" : "Tuzoq"}):
                          </strong>{" "}
                          <span className="text-[var(--royal-ink)]">{rat}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                  </motion.div>
                )}
              </>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Footer Controls */}
        <div className="mt-6 pt-5 border-t border-[var(--royal-border)] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={session.idx === 0}
              onClick={() => {
                setShowAllRationales(false);
                onJump(-1);
              }}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 royal-btn-tactile text-sm font-semibold text-[var(--royal-ink)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Oldingi</span>
            </button>

            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 royal-btn-outline text-xs font-semibold text-[var(--royal-muted)] hover:text-[var(--royal-ink)] cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Chiqish</span>
            </button>
          </div>

          <div className="hidden sm:block text-xs text-[var(--royal-muted)] font-mono-num">
            Klaviatura: 1–4 (A–D) · ← / →
          </div>

          {session.idx < session.questions.length - 1 ? (
            <button
              type="button"
              onClick={() => {
                setShowAllRationales(false);
                onJump(1);
              }}
              className="inline-flex items-center gap-1.5 px-6 py-3 rounded-2xl royal-btn-primary text-sm font-bold cursor-pointer"
            >
              <span>Keyingi savol</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onFinish}
              className="inline-flex items-center gap-1.5 px-6 py-3 rounded-2xl royal-btn-primary text-sm font-bold cursor-pointer"
            >
              <span>Natijani ko‘rish</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </article>
    </div>
  );
}
