import { useState } from "react";
import { motion } from "motion/react";
import { BookOpen, ArrowRight, CheckCircle2, CircleDashed, Download, Flag, Printer, RotateCcw, Target, XCircle } from "lucide-react";
import { DTM_SUBJECT_META, DTM_SUBJECT_ORDER } from "../data/dtmQuestions";
import { STUDY_LESSONS } from "../data/learningModules";
import {
  ALL_CATEGORIES,
  CATEGORY_META,
  COMBAT_BRANCH_META,
  COMBAT_BRANCH_ORDER,
  LETTERS,
} from "../data/questions";
import type { AppView, CombatBranchId, DtmSubjectId, QuizSession } from "../types/quiz";
import { buildWeakCategoryStudyPlan } from "../utils/learningPathEngine";
import { formatDuration, scoreQuizSession } from "../utils/quizEngine";
import { buildSessionAuditHtml, triggerHtmlDownload } from "../utils/htmlReportExporter";
import { AnimatedCounter, MasteryRing } from "./AnimatedCounter";

interface ResultViewProps {
  session: QuizSession;
  onRetrySame: () => void;
  onStartMistakesFromSession: (wrongIds: string[]) => void;
  onNavigate: (view: AppView) => void;
}

type ReviewFilter = "all" | "wrong" | "flagged" | "correct" | "blank";

export function ResultView({
  session,
  onRetrySame,
  onStartMistakesFromSession,
  onNavigate,
}: ResultViewProps) {
  const [filter, setFilter] = useState<ReviewFilter>("all");
  const summary = scoreQuizSession(session.questions, session.answers);

  const wrongIdsInSession: string[] = [];
  session.questions.forEach((q, i) => {
    if (session.answers[i] !== null && session.answers[i] !== q.c) {
      wrongIdsInSession.push(q.id);
    }
  });

  const activeCategories = ALL_CATEGORIES.filter(
    (cat) => summary.byCategory[cat].total > 0
  );
  const remediationPlan = buildWeakCategoryStudyPlan(
    summary.byCategory,
    STUDY_LESSONS
  );

  const isDtmSession = session.kind === "dtm";
  const isCertSession = session.kind === "sertifikat";
  const dtmBreakdown = isDtmSession
    ? DTM_SUBJECT_ORDER.map((subj) => {
        const items = session.questions
          .map((q, idx) => ({ q, idx }))
          .filter(({ q }) => q.dtmSubject === subj);
        let correct = 0;
        let score = 0;
        let maxScore = 0;
        for (const { q, idx } of items) {
          const pts = q.dtmPoints ?? DTM_SUBJECT_META[subj].defaultPoints;
          maxScore += pts;
          if (session.answers[idx] === q.c) {
            correct += 1;
            score += pts;
          }
        }
        return {
          subj,
          label: DTM_SUBJECT_META[subj].label,
          total: items.length,
          correct,
          score: Number(score.toFixed(1)),
          maxScore: Number(maxScore.toFixed(1)),
        };
      }).filter((row) => row.total > 0)
    : [];

  const combatBranchBreakdown = !isDtmSession && !isCertSession
    ? COMBAT_BRANCH_ORDER.map((branch: CombatBranchId) => {
        const items = session.questions
          .map((q, idx) => ({ q, idx }))
          .filter(({ q }) => q.cat === "combat" && q.combatBranch === branch);
        const correct = items.filter(({ q, idx }) => session.answers[idx] === q.c).length;
        return {
          branch,
          label: COMBAT_BRANCH_META[branch].label,
          total: items.length,
          correct,
          pct: items.length > 0 ? Math.round((correct / items.length) * 100) : 0,
        };
      }).filter((row) => row.total > 0)
    : [];

  const handleDownloadReport = () => {
    const html = buildSessionAuditHtml(session);
    triggerHtmlDownload(`natija-${session.kind}-${summary.percentage}pct.html`, html);
  };

  const filteredItems = session.questions
    .map((q, idx) => ({
      q,
      idx,
      answer: session.answers[idx],
      flagged: Boolean(session.flagged[idx]),
    }))
    .filter(({ q, answer, flagged }) => {
      if (filter === "wrong") return answer !== null && answer !== q.c;
      if (filter === "correct") return answer === q.c;
      if (filter === "blank") return answer === null;
      if (filter === "flagged") return flagged;
      return true;
    });

  return (
    <div className="space-y-8">
      {/* Main Scoreboard Card */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        className="royal-card relative overflow-hidden rounded-2xl p-6 sm:p-8 space-y-6"
      >
        {summary.passed && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,var(--royal-neon-glow),transparent_58%)] opacity-25 no-print"
          />
        )}
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <MasteryRing percentage={summary.percentage} passed={summary.passed} size={108} />
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--royal-gold)]">
                Yakuniy hisobot · {session.title}
              </p>
              <h1 className="font-mono-num text-2xl sm:text-4xl font-bold text-[var(--royal-ink)] mt-2">
                {summary.score} / {summary.maxScore} ball (
                <AnimatedCounter value={summary.percentage} suffix="%" />)
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--royal-muted)]">
                <span
                  className={`inline-flex items-center gap-1.5 font-semibold ${
                    summary.passed ? "text-[var(--royal-ok)]" : "text-[var(--royal-bad)]"
                  }`}
                >
                  {summary.passed ? (
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <XCircle className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>{summary.gradeLabel}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-num">
                  Vaqt: {formatDuration(session.elapsedSeconds)}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 no-print">
            {wrongIdsInSession.length > 0 && (
              <button
                type="button"
                onClick={() => onStartMistakesFromSession(wrongIdsInSession)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl royal-btn-primary text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Target className="w-4 h-4" aria-hidden="true" />
                <span>Xatolarni qayta ishlash ({wrongIdsInSession.length})</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleDownloadReport}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl royal-btn-tactile border-[var(--royal-gold-line)]/70 text-xs sm:text-sm font-bold text-[var(--royal-ink)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4 text-[var(--royal-gold)]" aria-hidden="true" />
              <span>HTML yuklab olish</span>
            </button>
            <button
              type="button"
              onClick={onRetrySame}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl royal-btn-tactile text-xs sm:text-sm font-semibold text-[var(--royal-ink)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-[var(--royal-gold)]" aria-hidden="true" />
              <span>Qayta topshirish</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl royal-btn-tactile text-xs sm:text-sm font-semibold text-[var(--royal-ink)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-4 h-4 text-[var(--royal-gold)]" aria-hidden="true" />
              <span>Chop etish</span>
            </button>
            <button
              type="button"
              onClick={() =>
                onNavigate(isDtmSession ? "dtm" : isCertSession ? "sertifikat" : "home")
              }
              className="px-5 py-2.5 rounded-2xl royal-btn-tactile text-xs sm:text-sm font-semibold text-[var(--royal-ink)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isDtmSession
                ? "DTM Trening"
                : isCertSession
                  ? "Milliy Sertifikat"
                  : "Akademik Modullar"}
            </button>
          </div>
        </div>

        {/* Summary Counters + Category Breakdown */}
        <div className="pt-5 border-t border-[var(--royal-border)] grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 grid grid-cols-3 gap-3">
            <div className="rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-ok-bg)] p-3.5">
              <div className="text-xs font-semibold text-[var(--royal-ok)] flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>To‘g‘ri</span>
              </div>
              <div className="font-mono-num text-2xl font-bold text-[var(--royal-ink)] mt-1">
                {summary.correct}
              </div>
            </div>
            <div className="rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-bad-bg)] p-3.5">
              <div className="text-xs font-semibold text-[var(--royal-bad)] flex items-center gap-1">
                <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Xato</span>
              </div>
              <div className="font-mono-num text-2xl font-bold text-[var(--royal-ink)] mt-1">
                {summary.wrong}
              </div>
            </div>
            <div className="rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)] p-3.5">
              <div className="text-xs font-semibold text-[var(--royal-muted)] flex items-center gap-1">
                <CircleDashed className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Bo‘sh</span>
              </div>
              <div className="font-mono-num text-2xl font-bold text-[var(--royal-ink)] mt-1">
                {summary.blank}
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-2.5">
            {isDtmSession && dtmBreakdown.length > 0
              ? dtmBreakdown.map((row: { subj: DtmSubjectId; label: string; total: number; correct: number; score: number; maxScore: number }) => {
                  const pctSubj =
                    row.total > 0 ? Math.round((row.correct / row.total) * 100) : 0;
                  return (
                    <div key={row.subj} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[var(--royal-ink)]">
                          {row.label}
                        </span>
                        <span className="font-mono-num text-[var(--royal-muted)]">
                          {row.correct}/{row.total} to‘g‘ri · {row.score}/{row.maxScore} b. (
                          {pctSubj}%)
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-[var(--royal-surface-2)] overflow-hidden">
                        <div
                          className="h-full bg-[var(--royal-gold-line)] transition-all duration-300"
                          style={{ width: `${pctSubj}%` }}
                        />
                      </div>
                    </div>
                  );
                })
              : activeCategories.map((cat) => {
                  const st = summary.byCategory[cat];
                  const pctCat = st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0;
                  return (
                    <div key={cat} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[var(--royal-ink)]">
                          {CATEGORY_META[cat].label}
                        </span>
                        <span className="font-mono-num text-[var(--royal-muted)]">
                          {st.correct}/{st.total} to‘g‘ri · {st.score}/{st.maxScore} b. ({pctCat}%)
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-[var(--royal-surface-2)] overflow-hidden">
                        <div
                          className="h-full bg-[var(--royal-gold-line)] transition-all duration-300"
                          style={{ width: `${pctCat}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
          </div>
        </div>

        {combatBranchBreakdown.length > 0 && (
          <div className="pt-5 border-t border-[var(--royal-border)]/75 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold uppercase tracking-[0.14em] text-[var(--royal-neon-accent)]">
                Jangovor tayyorgarlik — 5 yo‘nalish kesimida
              </span>
              <span className="font-mono-num text-[var(--royal-muted)]">
                {combatBranchBreakdown.reduce((s, r) => s + r.correct, 0)}/
                {combatBranchBreakdown.reduce((s, r) => s + r.total, 0)} to‘g‘ri
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {combatBranchBreakdown.map((row) => (
                <div
                  key={row.branch}
                  className="rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/80 p-3 space-y-1.5"
                >
                  <div className="text-[11px] font-semibold text-[var(--royal-ink)] truncate">
                    {row.label}
                  </div>
                  <div className="flex items-center justify-between text-xs font-mono-num">
                    <span className="font-bold text-[var(--royal-gold)]">
                      {row.correct}/{row.total}
                    </span>
                    <span className="text-[var(--royal-muted)]">{row.pct}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[var(--royal-surface)] overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[var(--btn-grad-from)] to-[var(--royal-neon-accent)] transition-all duration-300"
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </motion.section>

      {/* Personalized Study Remediation Plan */}
      <section
        aria-label="Shaxsiy o‘quv tavsiyanomasi"
        className="airly-glass rounded-[24px] p-5 sm:p-6 space-y-4 border border-[#007aff]/20"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#007aff] dark:text-[#60a5fa]">
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>Shaxsiy O‘quv Tavsiyanomasi</span>
          </div>
          <span className="text-xs font-mono-num text-[var(--royal-muted)]">
            {remediationPlan.length > 0
              ? `${remediationPlan.length} ta mustahkamlash mavzusi`
              : "Barcha yo‘nalishlar ≥ 80%"}
          </span>
        </div>

        {remediationPlan.length === 0 ? (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-sm font-medium text-[var(--royal-ink)]">
              A’lo natija! Barcha yechilgan fanlar bo‘yicha ko‘rsatkichingiz 80% dan yuqori — keyingi
              murakkab bosqichga o‘tishingiz mumkin.
            </p>
            <button
              type="button"
              onClick={() => onNavigate("qurollar")}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl royal-btn-tactile text-xs font-bold text-[var(--royal-ink)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Fan va Texnologiya</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {remediationPlan.map((item) => (
              <div
                key={item.category}
                className="rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface)]/90 p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono-num">
                    <span className="font-bold text-[var(--royal-ink)]">{item.label}</span>
                    <span className="font-bold text-[var(--royal-bad)]">
                      {item.accuracyPct}% ({item.solvedCount} savol)
                    </span>
                  </div>
                  <p className="text-xs text-[var(--royal-muted)] leading-relaxed">
                    {item.recommendedLesson
                      ? `Tavsiya: «${item.recommendedLesson.title}» konspektini qayta o‘qing.`
                      : "Ushbu yo‘nalish bo‘yicha nazariy qoidalarni takrorlang."}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(item.targetView)}
                  className="inline-flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl royal-btn-tactile text-xs font-bold text-[var(--royal-gold)] cursor-pointer"
                >
                  <span>{item.actionLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Filterable Question-by-Question Audit */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-bold text-[var(--royal-ink)]">
            Savollar bo‘yicha tahlil
          </h2>

          <div
            role="group"
            aria-label="Natijalarni filtrlash"
            className="flex flex-wrap items-center gap-1.5 no-print"
          >
            {(
              [
                { id: "all", label: `Barchasi (${session.questions.length})` },
                { id: "wrong", label: `Xatolar (${summary.wrong})` },
                { id: "correct", label: `To‘g‘ri (${summary.correct})` },
                { id: "blank", label: `Bo‘sh (${summary.blank})` },
                {
                  id: "flagged",
                  label: `Belgilangan (${Object.values(session.flagged).filter(Boolean).length})`,
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 rounded-2xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.id
                    ? "royal-btn-primary"
                    : "royal-btn-tactile text-[var(--royal-muted)] hover:text-[var(--royal-ink)]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="royal-card rounded-2xl p-8 text-center text-sm text-[var(--royal-muted)]">
            Tanlangan filtr bo‘yicha savollar topilmadi.
          </div>
        ) : (
          <div className="space-y-3">
            {filteredItems.map(({ q, idx, answer, flagged }) => {
              const isCorrect = answer === q.c;
              const isBlank = answer === null;
              return (
                <article
                  key={q.id}
                  className="royal-card rounded-2xl p-5 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-2 text-[var(--royal-muted)]">
                      <span className="font-mono-num font-bold text-[var(--royal-gold)]">
                        #{idx + 1}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {q.dtmSubject
                          ? DTM_SUBJECT_META[q.dtmSubject].label
                          : CATEGORY_META[q.cat].label}
                      </span>
                      {q.combatBranch && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[var(--royal-neon-accent)] font-medium">
                            {COMBAT_BRANCH_META[q.combatBranch].label}
                          </span>
                        </>
                      )}
                      <span aria-hidden="true">·</span>
                      <span>{q.principle}</span>
                      {flagged && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-[var(--royal-gold)] font-semibold">
                            <Flag className="w-3 h-3" aria-hidden="true" />
                            <span>Belgilangan</span>
                          </span>
                        </>
                      )}
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 font-semibold ${
                        isCorrect
                          ? "text-[var(--royal-ok)]"
                          : isBlank
                            ? "text-[var(--royal-muted)]"
                            : "text-[var(--royal-bad)]"
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>To‘g‘ri</span>
                        </>
                      ) : isBlank ? (
                        <>
                          <CircleDashed className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Bo‘sh</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Xato ({LETTERS[answer!]})</span>
                        </>
                      )}
                    </span>
                  </div>

                  <p className="text-base font-bold text-[var(--royal-ink)] leading-snug">
                    {q.q}
                  </p>

                  {!isCorrect && !isBlank && answer !== null && (
                    <p className="text-xs text-[var(--royal-bad)] bg-[var(--royal-bad-bg)] rounded-lg p-3">
                      <strong>Sizning tanlovingiz ({LETTERS[answer]}):</strong> {q.a[answer]} —{" "}
                      {q.rationales[answer]}
                    </p>
                  )}

                  <p className="text-sm text-[var(--royal-ok)]">
                    <strong>To‘g‘ri javob ({LETTERS[q.c]}):</strong> {q.a[q.c]}
                  </p>

                  <p className="text-xs text-[var(--royal-muted)] leading-relaxed">
                    <strong>Izoh:</strong> {q.explanation}
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
