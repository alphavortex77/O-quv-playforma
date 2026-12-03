import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  BookOpen,
  Cpu,
  FileText,
  Layers,
  RotateCcw,
  Shield,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";
import { usePlatformConfig } from "../contexts/PlatformConfigContext";
import { MILITARY_ACADEMY_LESSONS } from "../data/learningModules";
import {
  CATEGORY_META,
  CATEGORY_ORDER,
  COMBAT_BRANCH_META,
  COMBAT_BRANCH_ORDER,
  QUESTION_BANK,
} from "../data/questions";
import { WEAPON_DIVISION_META, WEAPON_TICKETS } from "../data/weapons";
import type { SessionUserDto } from "../types/platform";
import type {
  AppView,
  AttemptRecord,
  CategoryId,
  NeonAccent,
  QuizMode,
  ThemeMode,
} from "../types/quiz";
import { computeCadetProfile } from "../utils/gamificationEngine";
import { MILITARY_CURRICULUM_STAGES } from "../utils/learningPathEngine";
import {
  getBestTicketScores,
  getCombatBranchCounts,
  getLastSolvedWeaponTicket,
  TICKET_COUNT,
} from "../utils/quizEngine";
import type { CalendarStore } from "../utils/trainingCalendar";
import { AcademyPieCharts } from "./AcademyPieCharts";
import { AnimatedCounter } from "./AnimatedCounter";
import { SectionHero } from "./SectionHero";
import { ThemeCustomizer } from "./ThemeCustomizer";
import { TiltCard } from "./TiltCard";
import { TrainingCalendar } from "./TrainingCalendar";

interface HomeViewProps {
  totalQuestions: number;
  categoryCounts: Record<CategoryId, number>;
  sessionUser: SessionUserDto | null;
  theme: ThemeMode;
  accent: NeonAccent;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onToggleTheme: () => void;
  onChangeAccent: (accent: NeonAccent) => void;
  history: AttemptRecord[];
  calendarStore: CalendarStore;
  onChangeCalendarStore: (next: CalendarStore) => void;
  completedLessonIds?: readonly string[];
  wrongIdsCount: number;
  savedIdsCount: number;
  hasActiveSession: boolean;
  onResumeSession: () => void;
  onStartTicket: (ticketNum: number, mode?: QuizMode) => void;
  onStartQuickQuiz: () => void;
  onStartCategory: (cat: CategoryId) => void;
  onStartMistakes: () => void;
  onStartSaved: () => void;
  onOpenDocLesson?: (lessonId: string) => void;
  onNavigate: (view: AppView) => void;
}

export function HomeView({
  totalQuestions,
  categoryCounts,
  sessionUser,
  theme,
  accent,
  soundEnabled,
  onToggleSound,
  onToggleTheme,
  onChangeAccent,
  history,
  calendarStore,
  onChangeCalendarStore,
  completedLessonIds = [],
  wrongIdsCount,
  savedIdsCount,
  hasActiveSession,
  onResumeSession,
  onStartTicket,
  onStartQuickQuiz,
  onStartCategory,
  onStartMistakes,
  onStartSaved,
  onOpenDocLesson,
  onNavigate,
}: HomeViewProps) {
  const { effectiveConfig } = usePlatformConfig();
  const bestTickets = getBestTicketScores(history);
  const lastWeaponTicket = getLastSolvedWeaponTicket(history);
  const combatBranchCounts = getCombatBranchCounts(QUESTION_BANK);
  const profile = computeCadetProfile(history);
  const heroCfg = effectiveConfig.heroes.home;
  const completedSet = new Set(completedLessonIds);

  return (
    <div className="space-y-10">
      {/* Department Breadcrumb & Internal Academy Sub-Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--royal-border)]">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <button
            type="button"
            onClick={() => onNavigate("platform")}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl royal-btn-tactile text-[var(--royal-ink)] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[var(--royal-gold)]" aria-hidden="true" />
            <span>O‘quv platformasi</span>
          </button>
          <span aria-hidden="true" className="text-[var(--royal-muted)]">›</span>
          <span className="text-[var(--royal-gold)] uppercase tracking-wider font-bold">
            Akademik Modullar bo‘limi
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface)]/90 backdrop-blur-md">
          <button
            type="button"
            onClick={() => onNavigate("tickets")}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 !min-h-[34px] rounded-xl royal-btn-ghost text-xs font-bold text-[var(--royal-ink)] cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-[var(--royal-gold)]" aria-hidden="true" />
            <span>10 Bilet</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate("qurollar")}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 !min-h-[34px] rounded-xl royal-btn-ghost text-xs font-bold text-[var(--royal-ink)] cursor-pointer"
          >
            <Cpu className="w-3.5 h-3.5 text-[var(--royal-neon-accent)]" aria-hidden="true" />
            <span>15 STEM bileti</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate("academy-docs")}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 !min-h-[34px] rounded-xl royal-btn-ghost text-xs font-bold text-[var(--royal-ink)] cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-[var(--royal-gold)]" aria-hidden="true" />
            <span>Huquq va Konspektlar</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate("catalog")}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 !min-h-[34px] rounded-xl royal-btn-ghost text-xs font-bold text-[var(--royal-ink)] cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-[var(--royal-gold)]" aria-hidden="true" />
            <span>2500 Katalog</span>
          </button>
        </div>
      </div>

      {/* Flagship Akademik Modullar SectionHero */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--royal-gold)]">
            {sessionUser ? `${sessionUser.fullName} · ` : ""}Akademik Modullar Bo‘limi
          </div>
          <ThemeCustomizer
            theme={theme}
            accent={accent}
            onToggleTheme={onToggleTheme}
            onChangeAccent={onChangeAccent}
          />
        </div>

        <SectionHero
          titlebarLabel="Akademik Modullar · O‘quv Paneli"
          titlebarCounter="700 asosiy · 1800 STEM"
          titlebarIcon={Shield}
          badge={heroCfg.badge}
          title={heroCfg.title}
          description={heroCfg.description}
          stats={[
            { label: "Asosiy baza", value: `${totalQuestions} savol`, accent: "gold" },
            { label: "Fan & Texnologiya", value: "1800 savol", accent: "neon" },
            { label: "Biletlar", value: "10 + 15 ta", accent: "ink" },
          ]}
          primaryAction={{
            label: heroCfg.primaryCtaLabel,
            icon: ArrowRight,
            onClick: () => onStartTicket(1, "instant"),
          }}
          secondaryActions={
            <>
              <button
                type="button"
                data-testid="quick-quiz-btn"
                aria-label="Tezkor Mashq — tasodifiy fandan 10 ta savol"
                onClick={onStartQuickQuiz}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl royal-btn-outline text-xs font-bold text-[var(--royal-ink)] whitespace-nowrap cursor-pointer"
              >
                <Zap className="w-4 h-4 text-[var(--royal-neon-accent)]" aria-hidden="true" />
                <span>Tezkor Mashq (10 savol)</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate("qurollar")}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl royal-btn-tactile text-xs font-bold text-[var(--royal-ink)] whitespace-nowrap cursor-pointer"
              >
                <Cpu className="w-4 h-4 text-[var(--royal-gold)]" aria-hidden="true" />
                <span>
                  {lastWeaponTicket
                    ? `STEM (#${String(lastWeaponTicket.ticketNumber).padStart(2, "0")})`
                    : "Fan va Texnologiya"}
                </span>
              </button>
              <button
                type="button"
                onClick={onToggleSound}
                aria-pressed={soundEnabled}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-[13px] royal-btn-tactile text-xs font-bold text-[var(--royal-ink)] whitespace-nowrap cursor-pointer"
              >
                {soundEnabled ? (
                  <Volume2 className="w-4 h-4 text-[var(--royal-gold)]" aria-hidden="true" />
                ) : (
                  <VolumeX className="w-4 h-4 text-[var(--royal-muted)]" aria-hidden="true" />
                )}
                <span>{soundEnabled ? "Tovush faol" : "Tovush o‘chiq"}</span>
              </button>
            </>
          }
          imageUrl={heroCfg.imageUrl}
          imageAlt={heroCfg.imageAlt}
          imageTitle={heroCfg.imageTitle}
          imageSubtitle={heroCfg.imageSubtitle}
          focalX={heroCfg.focalX}
          focalY={heroCfg.focalY}
          imageScale={heroCfg.imageScale}
          overlayOpacity={heroCfg.overlayOpacity}
          onImageClick={() => onStartTicket(1, "instant")}
        />

        {/* Tactical Cadet Rank & XP Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="royal-card rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl border border-[var(--royal-gold-line)]/60 bg-[var(--royal-surface-2)] flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-[var(--royal-gold)]" aria-hidden="true" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs">
                <span className="font-bold uppercase tracking-wider text-[var(--royal-gold)]">
                  Akademik daraja · {profile.rank.badgeCode}
                </span>
                <span aria-hidden="true" className="text-[var(--royal-muted)]">·</span>
                <span className="font-mono-num text-[var(--royal-neon-accent)] font-bold">
                  <AnimatedCounter value={profile.xp} suffix=" XP" />
                </span>
              </div>
              <div className="font-display text-lg font-bold text-[var(--royal-ink)] mt-0.5">
                {profile.rank.title}
              </div>
            </div>
          </div>

          <div className="flex-1 max-w-md space-y-1.5">
            <div className="flex items-center justify-between text-xs text-[var(--royal-muted)] font-mono-num">
              <span>
                {profile.nextRank
                  ? `Keyingi daraja: ${profile.nextRank.title}`
                  : "Eng yuqori akademik daraja!"}
              </span>
              <span className="font-bold text-[var(--royal-ink)]">
                {profile.progressToNextPct}%
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-[var(--royal-surface-2)] border border-[var(--royal-border)] overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.max(4, profile.progressToNextPct)}%` }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-[var(--royal-gold-line)] to-[var(--royal-neon-accent)] shadow-[0_0_12px_var(--royal-neon-glow)]"
              />
            </div>
          </div>
        </motion.div>

        {/* Contextual Continuation / Mistake & Saved Drill Bar */}
        {(hasActiveSession || wrongIdsCount > 0 || savedIdsCount > 0) && (
          <div className="mt-5 pt-5 border-t border-[var(--royal-border)] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              {hasActiveSession && (
                <button
                  type="button"
                  onClick={onResumeSession}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl royal-btn-tactile border-[var(--royal-gold-line)] text-xs font-bold text-[var(--royal-gold)] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Joriy testni davom ettirish</span>
                </button>
              )}
              {wrongIdsCount > 0 && (
                <span className="text-[var(--royal-muted)]">
                  Xatolar fondida{" "}
                  <strong className="font-mono-num text-[var(--royal-ink)]">
                    {wrongIdsCount}
                  </strong>{" "}
                  ta savol
                </span>
              )}
              {savedIdsCount > 0 && (
                <span className="text-[var(--royal-muted)]">
                  Saqlanganlar:{" "}
                  <strong className="font-mono-num text-[var(--royal-neon-accent)]">
                    {savedIdsCount}
                  </strong>{" "}
                  ta
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {savedIdsCount > 0 && (
                <button
                  type="button"
                  onClick={onStartSaved}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl royal-btn-tactile text-xs font-bold text-[var(--royal-neon-accent)] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Saqlanganlar mashqi ({savedIdsCount})</span>
                </button>
              )}
              {wrongIdsCount > 0 && (
                <button
                  type="button"
                  onClick={onStartMistakes}
                  className="px-5 py-2.5 rounded-2xl royal-btn-tactile border-[var(--royal-gold-line)] text-xs font-bold text-[var(--royal-gold)] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Xatolar ustida ishlash ({Math.min(40, wrongIdsCount)})
                </button>
              )}
            </div>
          </div>
        )}
      </section>

      {/* 4 Animated KPI Summary Strip */}
      <section
        aria-label="Asosiy ko‘rsatkichlar"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {[
          {
            label: "Jami baza",
            value: <AnimatedCounter value={totalQuestions} />,
            sub: "Takrorlanmas tahliliy savol",
            accentClass: "text-[var(--royal-gold)]",
          },
          {
            label: "Jangovor / Ma’naviy",
            value: (
              <>
                <AnimatedCounter value={categoryCounts.combat} /> /{" "}
                <AnimatedCounter value={categoryCounts.moral} />
              </>
            ),
            sub: "1.2 va 1.1 ball · 5 ta jangovor yo‘nalish",
            accentClass: "text-[var(--royal-ink)]",
          },
          {
            label: "Mantiq / STEM",
            value: (
              <>
                <AnimatedCounter value={categoryCounts.logic} /> /{" "}
                <AnimatedCounter value={categoryCounts.math + categoryCounts.physics} />
              </>
            ),
            sub: `Matematika ${categoryCounts.math} · Fizika ${categoryCounts.physics}`,
            accentClass: "text-[var(--royal-ink)]",
          },
          {
            label: "Imtihon & Modullar",
            value: (
              <>
                <AnimatedCounter value={10} /> + <AnimatedCounter value={15} />
              </>
            ),
            sub: "100 savolli biletlar va 1800 STEM",
            accentClass: "text-[var(--royal-neon-accent)]",
          },
        ].map((kpi, idx) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.3,
              delay: 0.05 * idx,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="modern-bento-card airly-sheen rounded-2xl p-5 flex flex-col justify-between gap-1"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[var(--royal-muted)]">{kpi.label}</span>
              <span className="h-[2px] w-5 rounded-full bg-gradient-to-r from-[var(--btn-grad-from)] to-[var(--royal-neon-accent)] opacity-70" aria-hidden="true" />
            </div>
            <div className={`font-mono-num text-3xl font-bold mt-1 ${kpi.accentClass}`}>
              {kpi.value}
            </div>
            <div className="text-xs text-[var(--royal-muted)] mt-0.5">{kpi.sub}</div>
          </motion.div>
        ))}
      </section>

      {/* 5-Branch Jangovor Composition Strip */}
      <section aria-labelledby="combat-branches-heading" className="space-y-3.5">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--royal-neon-accent)]">
              Jangovor Tayyorgarlik · 8×5 Stratifikatsiya
            </div>
            <h2
              id="combat-branches-heading"
              className="font-display text-xl sm:text-2xl font-bold text-[var(--royal-ink)] mt-0.5"
            >
              Har bir biletda 5 ta jangovor yo‘nalishdan 8 tadan (40 savol)
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onStartCategory("combat")}
            className="px-4 py-2 rounded-2xl royal-btn-tactile text-xs font-bold text-[var(--royal-gold)] whitespace-nowrap shrink-0 cursor-pointer"
          >
            40 savolli mashq →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {COMBAT_BRANCH_ORDER.map((branch, idx) => {
            const meta = COMBAT_BRANCH_META[branch];
            const count = combatBranchCounts[branch];
            return (
              <motion.button
                key={branch}
                type="button"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, delay: idx * 0.035, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => onStartCategory("combat")}
                className="modern-bento-card airly-sheen text-left rounded-2xl p-4 flex flex-col justify-between gap-2.5 cursor-pointer group"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono-num font-bold text-[var(--royal-gold)]">
                    <span>0{idx + 1}. {meta.shortLabel}</span>
                    <span className="text-[var(--royal-neon-accent)]">8 / bilet</span>
                  </div>
                  <h3 className="font-display text-sm font-bold text-[var(--royal-ink)] group-hover:text-[var(--royal-neon-accent)] transition-colors">
                    {meta.label}
                  </h3>
                  <p className="text-xs text-[var(--royal-muted)] leading-relaxed line-clamp-2">
                    {meta.description}
                  </p>
                </div>
                <div className="pt-2 border-t border-[var(--royal-border)]/70 flex items-center justify-between text-[11px] font-mono-num text-[var(--royal-muted)]">
                  <span>Bazada: {count} ta</span>
                  <span className="font-semibold text-[var(--royal-ink)]">1.2 ball</span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* D3.js Interactive Subject Pie / Donut Charts */}
      <div id="academy-analytics-section" className="scroll-mt-20">
        <AcademyPieCharts
          history={history}
          categoryCounts={categoryCounts}
          onPracticeCategory={onStartCategory}
          onOpenQurollar={() => onNavigate("qurollar")}
        />
      </div>

      {/* Interactive Training Calendar (Mashg‘ulotlar taqvimi) */}
      <div id="academy-calendar-section" className="scroll-mt-20">
        <TrainingCalendar
          history={history}
          store={calendarStore}
          onChangeStore={onChangeCalendarStore}
          onQuickStartPractice={() => onStartTicket(1, "instant")}
        />
      </div>

      {/* Akademik Modullar 3-Stage Curriculum Roadmap */}
      <section aria-labelledby="akademik-roadmap-heading" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--royal-gold)]">
              Tizimli Talaba Tayyorgarligi
            </div>
            <h2
              id="akademik-roadmap-heading"
              className="font-display text-2xl font-bold text-[var(--royal-ink)] mt-0.5"
            >
              Akademik Modullar O‘quv Yo‘l Xaritasi
            </h2>
          </div>
          <span className="text-xs font-mono-num text-[var(--royal-muted)]">
            {MILITARY_ACADEMY_LESSONS.filter((l) => completedSet.has(l.id)).length}/
            {MILITARY_ACADEMY_LESSONS.length} ta dars o‘zlashtirildi
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {MILITARY_CURRICULUM_STAGES.map((stage) => {
            const doneCount = stage.lessonIds.filter((id) => completedSet.has(id)).length;
            const totalCount = stage.lessonIds.length;
            const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
            const stageLessons = MILITARY_ACADEMY_LESSONS.filter((l) =>
              stage.lessonIds.includes(l.id)
            );
            return (
              <article
                key={stage.id}
                className="royal-card rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono-num">
                    <span className="font-bold text-[var(--royal-neon-accent)]">
                      Bosqich {stage.order}/3
                    </span>
                    <span className="font-bold text-[var(--royal-gold)]">
                      {doneCount}/{totalCount} dars ({pct}%)
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[var(--royal-ink)] leading-snug">
                    {stage.title}
                  </h3>
                  <p className="text-xs text-[var(--royal-muted)] leading-relaxed">
                    {stage.subtitle}
                  </p>
                  <div className="h-1.5 rounded-full bg-[var(--royal-surface-2)] overflow-hidden border border-[var(--royal-border)]/70">
                    <div
                      className="h-full bg-gradient-to-r from-[var(--btn-grad-from)] to-[var(--royal-neon-accent)] transition-all duration-300"
                      style={{ width: `${Math.max(4, pct)}%` }}
                    />
                  </div>
                  {stageLessons.length > 0 && (
                    <div className="pt-1 space-y-1 text-[11px] text-[var(--royal-ink)]">
                      {stageLessons.map((sl) => (
                        <div key={sl.id} className="truncate font-medium">
                          {completedSet.has(sl.id) ? "✓ " : "• "}
                          {sl.title}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-[var(--royal-border)] flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (onOpenDocLesson && stage.lessonIds[0]) {
                        onOpenDocLesson(stage.lessonIds[0]);
                      } else {
                        onNavigate("academy-docs");
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl royal-btn-primary text-xs font-bold cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Darsni o‘qish</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      stage.targetView === "qurollar"
                        ? onNavigate("qurollar")
                        : onStartTicket(1, "instant")
                    }
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl royal-btn-tactile text-xs font-bold text-[var(--royal-ink)] cursor-pointer"
                  >
                    <span>Mashq qilish →</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Complex Exam Tickets 1-10 */}
      <section aria-labelledby="quick-tickets-heading">
        <div className="flex items-baseline justify-between gap-4 mb-4">
          <div>
            <h2
              id="quick-tickets-heading"
              className="font-display text-2xl font-bold text-[var(--royal-ink)]"
            >
              Kompleks Imtihon Biletlari (1–10)
            </h2>
            <p className="text-sm text-[var(--royal-muted)] mt-0.5">
              Har bir bilet 100 savol · 40 jangovor (8×5 yo‘nalish) · 20 ma’naviy-ma’rifiy · 20 mantiq · 10 mat · 10 fiz
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("tickets")}
            className="px-4 py-2 rounded-2xl royal-btn-tactile text-xs font-bold text-[var(--royal-gold)] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Batafsil rejimlar →
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {Array.from({ length: TICKET_COUNT }, (_, i) => i + 1).map((num, idx) => {
            const best = bestTickets[num];
            return (
              <motion.button
                key={num}
                type="button"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.025, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => onStartTicket(num, "instant")}
                className="modern-bento-card airly-sheen text-left rounded-2xl p-4 cursor-pointer"
              >
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--royal-gold)]">
                  Bilet #{String(num).padStart(2, "0")}
                </div>
                <div className="font-mono-num text-sm font-bold text-[var(--royal-ink)] mt-1">
                  100 savol · 110 b.
                </div>
                <div className="text-xs text-[var(--royal-muted)] mt-1.5 font-mono-num">
                  {best
                    ? `Eng yaxshi: ${best.score} b. (${best.percentage}%)`
                    : "Hali topshirilmagan"}
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* Subject Practice Modes + Qurollar Division + Catalog */}
      <section aria-labelledby="practice-modes-heading">
        <h2
          id="practice-modes-heading"
          className="font-display text-2xl font-bold text-[var(--royal-ink)] mb-4"
        >
          Bo‘limlar va yo‘nalishlar
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Qurollar Division Card */}
          <button
            type="button"
            onClick={() => onNavigate("qurollar")}
            className="royal-card-interactive text-left rounded-2xl border-[var(--royal-gold-line)]/60 p-5 cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--royal-neon-accent)] flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {WEAPON_DIVISION_META.kicker} · {WEAPON_TICKETS.length} ta bilet
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-[var(--royal-ink)] mt-1.5">
                {WEAPON_DIVISION_META.label}
              </h3>
              <p className="text-sm text-[var(--royal-muted)] mt-2 leading-relaxed">
                {lastWeaponTicket
                  ? `Oxirgi yechilgan: Bilet #${String(lastWeaponTicket.ticketNumber).padStart(2, "0")} (${lastWeaponTicket.percentage}%). ${WEAPON_DIVISION_META.description}`
                  : WEAPON_DIVISION_META.description}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[var(--royal-border)] flex items-center justify-between text-xs font-semibold text-[var(--royal-neon-accent)]">
              <span>15 ta bilet · 1800 savol</span>
              <span>Qo‘llanma va testlar →</span>
            </div>
          </button>

          {CATEGORY_ORDER.map((cat) => {
            const meta = CATEGORY_META[cat];
            const sessionSize = cat === "combat" ? 40 : 20;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onStartCategory(cat)}
                className="royal-card-interactive text-left rounded-2xl p-5 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[var(--royal-gold)]">
                    {meta.kicker} · {meta.points.toFixed(1)} ball
                  </div>
                  <h3 className="font-display text-xl font-bold text-[var(--royal-ink)] mt-1.5">
                    {meta.label} ({sessionSize})
                  </h3>
                  <p className="text-sm text-[var(--royal-muted)] mt-2 leading-relaxed">
                    {meta.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[var(--royal-border)] flex items-center justify-between text-xs font-semibold text-[var(--royal-gold)]">
                  <span>Baza: {categoryCounts[cat]} ta savol</span>
                  <span>Mashqni boshlash →</span>
                </div>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => onNavigate("academy-docs")}
            className="royal-card-interactive text-left rounded-2xl border-[var(--royal-gold-line)]/50 p-5 cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--royal-gold)] flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Huquqiy Qo‘llanmalar</span>
              </div>
              <h3 className="font-display text-xl font-bold text-[var(--royal-ink)] mt-1.5">
                Konstitutsiya, Qonunlar va 60 Texnik Pasport
              </h3>
              <p className="text-sm text-[var(--royal-muted)] mt-2 leading-relaxed">
                Huquqiy asoslar, ta’lim qonunchiligi, tarixiy-ilmiy meros hamda 60 ta
                texnik tizim pasportlari yagona qo‘llanma bo‘limida.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[var(--royal-border)] flex items-center justify-between text-xs font-semibold text-[var(--royal-gold)]">
              <span>6 ta dars · 60 texnik pasport</span>
              <span>Qo‘llanmani ochish →</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("catalog")}
            className="royal-card-interactive text-left rounded-2xl bg-[var(--royal-surface-2)] p-5 cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--royal-gold)] flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Bilimlar xazinasi</span>
              </div>
              <h3 className="font-display text-xl font-bold text-[var(--royal-ink)] mt-1.5">
                Katalog ({totalQuestions + 1800} savol)
              </h3>
              <p className="text-sm text-[var(--royal-muted)] mt-2 leading-relaxed">
                Barcha savollar, tamoyillar va 4 variantli mantiqiy tahlillar bo‘yicha tezkor
                qidiruv.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[var(--royal-border)] flex items-center justify-between text-xs font-semibold text-[var(--royal-ink)]">
              <span className="inline-flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-[var(--royal-gold)]" aria-hidden="true" />
                <span>To‘liq tahlil bazasi</span>
              </span>
              <span>Ochish →</span>
            </div>
          </button>
        </div>
      </section>
    </div>
  );
}
