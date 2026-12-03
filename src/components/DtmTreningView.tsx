import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Atom,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  GraduationCap,
  Layers,
  Lightbulb,
  Play,
  Shuffle,
  Sliders,
  XCircle,
} from "lucide-react";
import {
  DTM_FACULTY_TRACKS,
  type DtmFacultyGroup,
  type DtmFacultyTrack,
} from "../data/dtmFaculties";
import {
  DTM_QUESTION_BANK,
  DTM_SUBJECT_META,
  DTM_SUBJECT_ORDER,
} from "../data/dtmQuestions";
import { LETTERS } from "../data/questions";
import { GENERAL_ACADEMIC_LESSONS } from "../data/learningModules";
import type {
  AppView,
  AttemptRecord,
  DtmSubjectId,
  StudyLesson,
} from "../types/quiz";
import type { DtmFacultySessionMode } from "../utils/dtmFacultyGenerator";
import { usePlatformConfig } from "../contexts/PlatformConfigContext";
import { evaluateLessonCheck } from "../utils/learningPathEngine";
import {
  computeBallisticKinematics,
  computeOhmsCircuit,
} from "../utils/platformProgress";
import { SectionHero } from "./SectionHero";

interface DtmTreningViewProps {
  history: AttemptRecord[];
  completedLessonIds: readonly string[];
  onToggleLessonComplete: (lessonId: string) => void;
  onStartDtmFaculty: (facultyId: string, mode: DtmFacultySessionMode) => void;
  onStartDtmMandatory: () => void;
  onStartDtmSubject: (subject: DtmSubjectId) => void;
  onNavigate: (view: AppView) => void;
}

const FACULTY_GROUPS: Array<{ id: "all" | DtmFacultyGroup; label: string }> = [
  { id: "all", label: `Barcha fakultetlar (${DTM_FACULTY_TRACKS.length})` },
  { id: "texnika", label: "Texnika & IT" },
  { id: "tibbiyot", label: "Tibbiyot & Tabiiy" },
  { id: "gumanitar", label: "Iqtisod & Gumanitar" },
];

export function DtmTreningView({
  history,
  completedLessonIds,
  onToggleLessonComplete,
  onStartDtmFaculty,
  onStartDtmMandatory,
  onStartDtmSubject,
  onNavigate,
}: DtmTreningViewProps) {
  const [activeTab, setActiveTab] = useState<"tests" | "lessons">("tests");
  const [groupFilter, setGroupFilter] = useState<"all" | DtmFacultyGroup>("all");
  const [selectedFacultyId, setSelectedFacultyId] = useState<string>(
    DTM_FACULTY_TRACKS[0].id
  );
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    GENERAL_ACADEMIC_LESSONS[0].id
  );
  const [selectedCheckOpt, setSelectedCheckOpt] = useState<number | null>(null);

  useEffect(() => {
    setSelectedCheckOpt(null);
  }, [selectedLessonId]);

  // Interactive Physics Simulator state
  const [velocityMs, setVelocityMs] = useState(120);
  const [angleDeg, setAngleDeg] = useState(45);
  const [voltageV, setVoltageV] = useState(24);
  const [resistanceOhm, setResistanceOhm] = useState(6);

  const completedSet = useMemo(
    () => new Set(completedLessonIds),
    [completedLessonIds]
  );

  const filteredFaculties = useMemo(
    () =>
      groupFilter === "all"
        ? DTM_FACULTY_TRACKS
        : DTM_FACULTY_TRACKS.filter((f) => f.group === groupFilter),
    [groupFilter]
  );

  const activeFaculty: DtmFacultyTrack = useMemo(
    () =>
      DTM_FACULTY_TRACKS.find((f) => f.id === selectedFacultyId) ??
      DTM_FACULTY_TRACKS[0],
    [selectedFacultyId]
  );

  const facultyStats = useMemo(() => {
    const map = new Map<string, { attempts: number; bestPct: number; bestScore: number }>();
    for (const rec of history) {
      if (rec.kind !== "dtm" || !rec.facultyId) continue;
      const prev = map.get(rec.facultyId);
      if (!prev) {
        map.set(rec.facultyId, {
          attempts: 1,
          bestPct: rec.percentage,
          bestScore: rec.score,
        });
      } else {
        map.set(rec.facultyId, {
          attempts: prev.attempts + 1,
          bestPct: Math.max(prev.bestPct, rec.percentage),
          bestScore: Math.max(prev.bestScore, rec.score),
        });
      }
    }
    return map;
  }, [history]);

  const activeLesson: StudyLesson = useMemo(
    () =>
      GENERAL_ACADEMIC_LESSONS.find((l) => l.id === selectedLessonId) ??
      GENERAL_ACADEMIC_LESSONS[0],
    [selectedLessonId]
  );

  const checkEvaluation = useMemo(
    () => evaluateLessonCheck(activeLesson, selectedCheckOpt),
    [activeLesson, selectedCheckOpt]
  );

  const isCompleted = completedSet.has(activeLesson.id);

  const subjectCounts = useMemo(() => {
    const counts: Record<DtmSubjectId, number> = {
      onatili: 0,
      tarix: 0,
      matematika: 0,
      fizika: 0,
      ingliz: 0,
    };
    for (const q of DTM_QUESTION_BANK) {
      if (q.dtmSubject) counts[q.dtmSubject] += 1;
    }
    return counts;
  }, []);

  const ballistics = useMemo(
    () => computeBallisticKinematics(velocityMs, angleDeg),
    [velocityMs, angleDeg]
  );

  const circuit = useMemo(
    () => computeOhmsCircuit(voltageV, resistanceOhm),
    [voltageV, resistanceOhm]
  );

  const svgPolyline = useMemo(() => {
    const maxX = Math.max(1, ballistics.rangeM);
    const maxY = Math.max(1, ballistics.maxHeightM * 1.18);
    return ballistics.trajectoryPoints
      .map((pt) => {
        const sx = 24 + (pt.x / maxX) * 352;
        const sy = 152 - (pt.y / maxY) * 124;
        return `${sx.toFixed(1)},${sy.toFixed(1)}`;
      })
      .join(" ");
  }, [ballistics]);

  const { effectiveConfig } = usePlatformConfig();
  const dtmHero = effectiveConfig.heroes.dtm;
  const activeFacultyStat = facultyStats.get(activeFaculty.id);

  return (
    <div className="space-y-8">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--royal-border)]">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <button
            type="button"
            onClick={() => onNavigate("platform")}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl royal-btn-tactile text-[var(--royal-ink)] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[var(--royal-gold)]" aria-hidden="true" />
            <span>Platformaga qaytish</span>
          </button>
          <span aria-hidden="true" className="text-[var(--royal-muted)]">›</span>
          <span className="text-[var(--royal-gold)] uppercase tracking-wider font-bold">
            DTM Trening Markazi
          </span>
        </div>
        <span className="text-xs font-mono-num text-[var(--royal-muted)]">
          {DTM_FACULTY_TRACKS.length} fakultet · 6 000 savol
        </span>
      </div>

      {/* Bespoke SectionHero */}
      {dtmHero.visible && (
        <SectionHero
          titlebarLabel="DTM Trening · 189.0 ballik Standart"
          titlebarCounter="12 Fakultet × 500 savol"
          titlebarIcon={GraduationCap}
          badge={dtmHero.badge}
          title={dtmHero.title}
          description={dtmHero.description}
          stats={[
            { label: "Fakultetlar", value: `${DTM_FACULTY_TRACKS.length} ta`, accent: "gold" },
            { label: "Savollar fondi", value: "6 000 ta", accent: "neon" },
            { label: "Maksimal ball", value: "189.0 b.", accent: "ink" },
          ]}
          primaryAction={{
            label: dtmHero.primaryCtaLabel,
            icon: Play,
            onClick: () => onStartDtmFaculty(activeFaculty.id, "dtm90"),
          }}
          secondaryActions={
            <button
              type="button"
              onClick={onStartDtmMandatory}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[13px] royal-btn-tactile text-xs font-bold text-[var(--royal-ink)] cursor-pointer"
            >
              <span>Majburiy blok (30 savol)</span>
            </button>
          }
          imageUrl={dtmHero.imageUrl}
          imageAlt={dtmHero.imageAlt}
          imageTitle={dtmHero.imageTitle}
          imageSubtitle={dtmHero.imageSubtitle}
          focalX={dtmHero.focalX}
          focalY={dtmHero.focalY}
          imageScale={dtmHero.imageScale}
          overlayOpacity={dtmHero.overlayOpacity}
        />
      )}

      {/* Mode Switcher */}
      <div
        id="dtm-workspace-section"
        role="tablist"
        aria-label="DTM Trening bo‘limlari"
        className="scroll-mt-20 flex flex-wrap gap-2.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "tests"}
          onClick={() => setActiveTab("tests")}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold cursor-pointer ${
            activeTab === "tests"
              ? "royal-btn-primary"
              : "royal-btn-tactile text-[var(--royal-ink)]"
          }`}
        >
          <Layers className="w-4 h-4" aria-hidden="true" />
          <span>12 ta OTM Fakulteti (6 000 savol)</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "lessons"}
          onClick={() => setActiveTab("lessons")}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold cursor-pointer ${
            activeTab === "lessons"
              ? "royal-btn-primary"
              : "royal-btn-tactile text-[var(--royal-ink)]"
          }`}
        >
          <Atom className="w-4 h-4" aria-hidden="true" />
          <span>Fan Darslari va Fizika Simulyatori ({GENERAL_ACADEMIC_LESSONS.length})</span>
        </button>
      </div>

      {activeTab === "tests" ? (
        <div className="space-y-8">
          {/* Active Faculty Launcher Window */}
          <motion.section
            key={activeFaculty.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="airly-glass rounded-[26px] overflow-hidden"
          >
            <div className="px-5 py-3 border-b border-[var(--royal-border)] bg-[var(--royal-surface-2)]/90 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--royal-gold)]">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
                <span>
                  {activeFaculty.code} · {activeFaculty.groupLabel} · 500 ta ixtisoslashtirilgan savol
                </span>
              </div>
              <span className="text-xs font-mono-num text-[var(--royal-neon-accent)] font-bold">
                189.0 ballik DTM standarti
              </span>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
                <div className="space-y-2 max-w-2xl">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--royal-ink)]">
                    {activeFaculty.title}
                  </h2>
                  <p className="text-xs font-semibold text-[var(--royal-neon-accent)]">
                    OTMlar: {activeFaculty.universities}
                  </p>
                  <p className="text-sm text-[var(--royal-muted)] leading-relaxed">
                    {activeFaculty.description} To‘plam: 30 ta Majburiy fan (1.1 b.) +{" "}
                    {activeFaculty.primarySubjectName} + {activeFaculty.secondarySubjectName}.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onStartDtmFaculty(activeFaculty.id, "dtm90")}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl royal-btn-primary text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer"
                  >
                    <Play className="w-4 h-4" aria-hidden="true" />
                    <span>90 savollik DTM Imtihon (189.0 b.)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onStartDtmFaculty(activeFaculty.id, "mix100")}
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl royal-btn-tactile border-[var(--royal-gold-line)] text-xs sm:text-sm font-bold text-[var(--royal-gold)] whitespace-nowrap cursor-pointer"
                  >
                    <Shuffle className="w-4 h-4" aria-hidden="true" />
                    <span>Yangi 100 talik mashq</span>
                  </button>
                </div>
              </div>

              {/* 500 Qs in 5 Sequential 100-Q Blocks + Personal Stat */}
              <div className="pt-4 border-t border-[var(--royal-border)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-[var(--royal-muted)] mr-1">
                    500 talik bloklar:
                  </span>
                  {([1, 2, 3, 4, 5] as const).map((blk) => (
                    <button
                      key={blk}
                      type="button"
                      onClick={() => onStartDtmFaculty(activeFaculty.id, blk)}
                      className="px-3.5 py-2 rounded-xl royal-btn-tactile text-xs font-mono-num font-bold text-[var(--royal-ink)] hover:border-[var(--royal-gold-line)] cursor-pointer"
                    >
                      {(blk - 1) * 100 + 1}–{blk * 100}
                    </button>
                  ))}
                </div>

                <div className="text-xs font-mono-num text-[var(--royal-muted)]">
                  {activeFacultyStat ? (
                    <span>
                      Eng yaxshi natija:{" "}
                      <strong className="text-[var(--royal-ok)]">
                        {activeFacultyStat.bestScore} b. ({activeFacultyStat.bestPct}%)
                      </strong>
                    </span>
                  ) : (
                    <span>Hali ushbu fakultet testi topshirilmagan</span>
                  )}
                </div>
              </div>
            </div>
          </motion.section>

          {/* All 12 Uzbekistan OTM Faculty Grid */}
          <section
            id="dtm-faculties-section"
            aria-labelledby="dtm-faculties-heading"
            className="scroll-mt-20 space-y-4"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <h2
                  id="dtm-faculties-heading"
                  className="font-display text-2xl font-bold text-[var(--royal-ink)]"
                >
                  O‘zbekiston OTM Fakultet Yo‘nalishlari (har biri 500 savol)
                </h2>
                <p className="text-xs sm:text-sm text-[var(--royal-muted)] mt-0.5">
                  O‘zingiz hujjat topshirayotgan yo‘nalishni tanlang — yuqoridagi DTM imtihon bloki darhol moslashadi.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {FACULTY_GROUPS.map((grp) => (
                  <button
                    key={grp.id}
                    type="button"
                    onClick={() => setGroupFilter(grp.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer ${
                      groupFilter === grp.id
                        ? "royal-btn-primary"
                        : "royal-btn-tactile text-[var(--royal-ink)]"
                    }`}
                  >
                    {grp.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredFaculties.map((fac, idx) => {
                const isSelected = fac.id === activeFaculty.id;
                const st = facultyStats.get(fac.id);
                return (
                  <motion.button
                    key={fac.id}
                    type="button"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.22,
                      delay: Math.min(idx * 0.025, 0.25),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    onClick={() => setSelectedFacultyId(fac.id)}
                    className={`royal-card-interactive animate-smooth-entrance text-left rounded-2xl p-5 flex flex-col justify-between gap-3.5 cursor-pointer ${
                      isSelected
                        ? "border-[var(--royal-gold-line)] ring-1 ring-[var(--royal-gold-line)]"
                        : ""
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono-num">
                        <span className="font-bold text-[var(--royal-gold)]">
                          {fac.code} · {fac.groupLabel}
                        </span>
                        <span className="text-[var(--royal-neon-accent)] font-bold">
                          500 savol
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-[var(--royal-ink)] mt-1.5 leading-snug">
                        {fac.title}
                      </h3>
                      <p className="text-xs text-[var(--royal-muted)] mt-1.5 leading-relaxed line-clamp-2">
                        {fac.universities}
                      </p>
                    </div>
                    <div className="pt-2.5 border-t border-[var(--royal-border)] flex items-center justify-between text-xs font-mono-num">
                      <span className="text-[var(--royal-muted)]">
                        {st ? `Eng yaxshi: ${st.bestPct}%` : "90 savol · 189.0 b."}
                      </span>
                      <span className="font-bold text-[var(--royal-gold)]">
                        {isSelected ? "Tanlangan ✓" : "Tanlash →"}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </section>

          {/* Mandatory Core Block + 5 Subject Drills */}
          <section
            id="dtm-subjects-section"
            className="scroll-mt-20 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
          >
            <article className="lg:col-span-4 royal-card rounded-2xl p-6 flex flex-col justify-between gap-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--royal-neon-accent)]">
                  Majburiy fanlar majmuasi
                </div>
                <h2 className="font-display text-xl font-bold text-[var(--royal-ink)] mt-1.5">
                  30 savollik Majburiy Blok
                </h2>
                <p className="text-xs sm:text-sm text-[var(--royal-muted)] mt-2 leading-relaxed">
                  Har qanday OTM yo‘nalishi uchun majburiy: 10 ta Ona tili, 10 ta O‘zbekiston
                  tarixi va 10 ta Matematika savoli (1.1 balldan = 33.0 ball).
                </p>
              </div>
              <button
                type="button"
                onClick={onStartDtmMandatory}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl royal-btn-tactile border-[var(--royal-gold-line)] text-xs sm:text-sm font-bold text-[var(--royal-gold)] cursor-pointer"
              >
                <Play className="w-4 h-4" aria-hidden="true" />
                <span>Majburiy blokni yechish (30)</span>
              </button>
            </article>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {DTM_SUBJECT_ORDER.map((subj) => {
                const meta = DTM_SUBJECT_META[subj];
                return (
                  <button
                    key={subj}
                    type="button"
                    onClick={() => onStartDtmSubject(subj)}
                    className="royal-card-interactive text-left rounded-2xl p-4 flex flex-col justify-between gap-3 cursor-pointer"
                  >
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--royal-gold)]">
                        {meta.kicker}
                      </div>
                      <h3 className="font-display text-base font-bold text-[var(--royal-ink)] mt-1">
                        {meta.label}
                      </h3>
                    </div>
                    <div className="pt-2 border-t border-[var(--royal-border)] flex items-center justify-between text-xs font-semibold text-[var(--royal-gold)] font-mono-num">
                      <span>{subjectCounts[subj]} tezkor savol</span>
                      <span>Boshlash →</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      ) : (
        /* Civilian Academic Lessons & Physics Simulators */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <aside aria-label="Akademik darslar" className="lg:col-span-4 space-y-2.5">
            {GENERAL_ACADEMIC_LESSONS.map((lesson) => {
              const active = lesson.id === activeLesson.id;
              const done = completedSet.has(lesson.id);
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => setSelectedLessonId(lesson.id)}
                  className={`w-full text-left rounded-2xl p-4 transition-all cursor-pointer border ${
                    active
                      ? "royal-card border-[var(--royal-gold-line)] shadow-[0_0_0_1px_var(--royal-gold-line)]"
                      : "royal-card-interactive"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono-num">
                    <span className="font-bold uppercase tracking-wider text-[var(--royal-gold)]">
                      {lesson.relatedDtmSubject
                        ? DTM_SUBJECT_META[lesson.relatedDtmSubject].shortLabel
                        : "DTM Strategiya"}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[var(--royal-muted)]">
                      <Clock className="w-3 h-3" aria-hidden="true" />
                      <span>{lesson.durationMinutes} daq</span>
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-start justify-between gap-2">
                    <h2 className="font-display text-base font-bold text-[var(--royal-ink)] leading-snug">
                      {lesson.title}
                    </h2>
                    {done ? (
                      <CheckCircle2
                        className="w-4 h-4 text-[var(--royal-ok)] shrink-0 mt-0.5"
                        aria-label="O‘zlashtirilgan"
                      />
                    ) : (
                      <Circle
                        className="w-4 h-4 text-[var(--royal-muted)]/50 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </aside>

          <motion.article
            key={activeLesson.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:col-span-8 airly-glass rounded-[24px] overflow-hidden"
          >
            <div className="px-5 py-3 border-b border-[var(--royal-border)] bg-[var(--royal-surface-2)]/90 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--royal-gold)]">
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>DTM O‘quv Moduli</span>
              </div>
              <span className="text-xs font-mono-num text-[var(--royal-muted)]">
                {activeLesson.durationMinutes} daqiqa ·{" "}
                {isCompleted ? "✓ Yakunlangan" : "O‘rganish jarayonida"}
              </span>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-xs font-semibold text-[var(--royal-neon-accent)]">
                  {activeLesson.subtitle}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--royal-ink)] mt-1">
                  {activeLesson.title}
                </h2>
                <p className="text-sm sm:text-[15px] text-[var(--royal-muted)] mt-3 leading-relaxed">
                  {activeLesson.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {activeLesson.formulasOrArticles.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)] p-3.5"
                  >
                    <div className="text-[11px] font-medium text-[var(--royal-muted)]">
                      {item.label}
                    </div>
                    <div className="font-mono-num text-sm font-bold text-[var(--royal-gold)] mt-1">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>

              {activeLesson.simulatorType === "ballistics" && (
                <section
                  aria-label="Parabolik harakat simulyatori"
                  className="rounded-2xl border border-[var(--royal-gold-line)]/60 bg-[var(--royal-surface-2)] p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--royal-neon-accent)]">
                      <Sliders className="w-4 h-4" aria-hidden="true" />
                      <span>Interaktiv Fizika Simulyatori · Parabolik harakat</span>
                    </div>
                    <span className="text-xs font-mono-num text-[var(--royal-ok)] font-bold">
                      Interaktiv fizika laboratoriyasi · g = 9.81 m/s²
                    </span>
                  </div>

                  <div className="rounded-xl border border-[var(--royal-border)] bg-sky-50/95 dark:bg-[#0b1220] p-3">
                    <svg
                      viewBox="0 0 400 170"
                      className="w-full h-44"
                      role="img"
                      aria-label="Parabolik trayektoriya grafigi"
                    >
                      <line x1="24" y1="152" x2="384" y2="152" stroke="var(--royal-border)" strokeWidth="1.5" />
                      <line x1="24" y1="18" x2="24" y2="152" stroke="var(--royal-border)" strokeWidth="1.5" />
                      <line x1="24" y1="85" x2="384" y2="85" stroke="var(--royal-border)" strokeOpacity="0.45" strokeDasharray="4 4" />
                      <polyline
                        fill="none"
                        stroke="#007aff"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        points={svgPolyline}
                      />
                      <circle cx="200" cy="46" r="4" fill="#d97706" />
                      <text x="32" y="28" fill="var(--royal-ink)" fontSize="10" fontFamily="monospace">
                        H max = {ballistics.maxHeightM} m
                      </text>
                      <text x="278" y="144" fill="#007aff" fontSize="10" fontFamily="monospace" fontWeight="bold">
                        L = {ballistics.rangeM} m
                      </text>
                    </svg>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-semibold text-[var(--royal-ink)]">
                        <span>Boshlang‘ich tezlik (v₀):</span>
                        <span className="font-mono-num text-[var(--royal-gold)]">
                          {velocityMs} m/s
                        </span>
                      </div>
                      <input
                        type="range"
                        min={20}
                        max={300}
                        step={5}
                        value={velocityMs}
                        onChange={(e) => setVelocityMs(Number(e.target.value))}
                        className="w-full accent-[var(--royal-gold-line)] cursor-pointer"
                      />
                    </label>

                    <label className="block space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-semibold text-[var(--royal-ink)]">
                        <span>Otish burchagi (α):</span>
                        <span className="font-mono-num text-[var(--royal-neon-accent)]">
                          {angleDeg}°
                        </span>
                      </div>
                      <input
                        type="range"
                        min={10}
                        max={80}
                        step={1}
                        value={angleDeg}
                        onChange={(e) => setAngleDeg(Number(e.target.value))}
                        className="w-full accent-[var(--royal-neon-accent)] cursor-pointer"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-3 gap-3 text-center font-mono-num">
                    <div className="rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface)] p-2.5">
                      <div className="text-[11px] text-[var(--royal-muted)]">Uchish vaqti (t)</div>
                      <div className="text-base font-bold text-[var(--royal-ink)] mt-0.5">
                        {ballistics.flightTimeSec} s
                      </div>
                    </div>
                    <div className="rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface)] p-2.5">
                      <div className="text-[11px] text-[var(--royal-muted)]">Balandlik (H)</div>
                      <div className="text-base font-bold text-[var(--royal-gold)] mt-0.5">
                        {ballistics.maxHeightM} m
                      </div>
                    </div>
                    <div className="rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface)] p-2.5">
                      <div className="text-[11px] text-[var(--royal-muted)]">Masofa (L)</div>
                      <div className="text-base font-bold text-[var(--royal-neon-accent)] mt-0.5">
                        {ballistics.rangeM} m
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {activeLesson.simulatorType === "circuit" && (
                <section
                  aria-label="Om qonuni elektr zanjiri simulyatori"
                  className="rounded-2xl border border-[var(--royal-gold-line)]/60 bg-[var(--royal-surface-2)] p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--royal-neon-accent)]">
                      <Sliders className="w-4 h-4" aria-hidden="true" />
                      <span>Interaktiv Fizika Simulyatori · Om qonuni (I = U / R)</span>
                    </div>
                    <span
                      className={`text-xs font-mono-num font-bold ${
                        circuit.safetyStatus === "nominal"
                          ? "text-[var(--royal-ok)]"
                          : circuit.safetyStatus === "elevated"
                            ? "text-[var(--royal-gold)]"
                            : "text-[var(--royal-bad)]"
                      }`}
                    >
                      {circuit.safetyStatus === "nominal" ? "● " : "▲ "}
                      {circuit.statusLabel}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-semibold text-[var(--royal-ink)]">
                        <span>Manba kuchlanishi (U):</span>
                        <span className="font-mono-num text-[var(--royal-gold)]">
                          {voltageV} V
                        </span>
                      </div>
                      <input
                        type="range"
                        min={6}
                        max={120}
                        step={2}
                        value={voltageV}
                        onChange={(e) => setVoltageV(Number(e.target.value))}
                        className="w-full accent-[var(--royal-gold-line)] cursor-pointer"
                      />
                    </label>

                    <label className="block space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-semibold text-[var(--royal-ink)]">
                        <span>Zanjir qarshiligi (R):</span>
                        <span className="font-mono-num text-[var(--royal-neon-accent)]">
                          {resistanceOhm} Ω
                        </span>
                      </div>
                      <input
                        type="range"
                        min={2}
                        max={60}
                        step={1}
                        value={resistanceOhm}
                        onChange={(e) => setResistanceOhm(Number(e.target.value))}
                        className="w-full accent-[var(--royal-neon-accent)] cursor-pointer"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-center font-mono-num">
                    <div className="rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface)] p-3">
                      <div className="text-[11px] text-[var(--royal-muted)]">Tok kuchi (I = U/R)</div>
                      <div className="text-xl font-bold text-[var(--royal-neon-accent)] mt-0.5">
                        {circuit.currentA} A
                      </div>
                    </div>
                    <div className="rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface)] p-3">
                      <div className="text-[11px] text-[var(--royal-muted)]">Ajralgan quvvat (P = U·I)</div>
                      <div className="text-xl font-bold text-[var(--royal-gold)] mt-0.5">
                        {circuit.powerW} W
                      </div>
                    </div>
                  </div>
                </section>
              )}

              <div className="space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--royal-gold)]">
                  Asosiy qoidalar va tayanch fikrlar
                </h3>
                <ul className="space-y-2 text-sm text-[var(--royal-ink)]">
                  {activeLesson.keyRules.map((rule) => (
                    <li
                      key={rule}
                      className="rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/70 px-4 py-2.5 leading-relaxed"
                    >
                      {rule}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[var(--royal-ok)]/50 bg-[var(--royal-ok-bg)] p-4 space-y-1.5">
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--royal-ok)]">
                  Amaliy masala va yechim namunasi
                </div>
                <p className="text-sm font-semibold text-[var(--royal-ink)]">
                  {activeLesson.workedExample.prompt}
                </p>
                <p className="text-xs sm:text-sm text-[var(--royal-muted)] leading-relaxed">
                  {activeLesson.workedExample.solution}
                </p>
              </div>

              {activeLesson.studyTip && (
                <div className="rounded-2xl border border-[#007aff]/25 bg-[#007aff]/8 p-4 flex items-start gap-3">
                  <Lightbulb
                    className="w-4 h-4 text-[#007aff] dark:text-[#60a5fa] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-xs sm:text-sm text-[var(--royal-ink)] leading-relaxed">
                    <strong className="text-[#007aff] dark:text-[#60a5fa]">
                      Imtihon maslahati:{" "}
                    </strong>
                    {activeLesson.studyTip}
                  </p>
                </div>
              )}

              {activeLesson.checkQuestion && (
                <section
                  aria-label="Mavzuni mustahkamlash mini-savoli"
                  className="rounded-2xl border border-[var(--royal-gold-line)]/50 bg-[var(--royal-surface-2)]/85 p-5 space-y-3.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider text-[var(--royal-gold)]">
                    <span>O‘zini tekshirish · Mini-savol</span>
                    {checkEvaluation.answered && (
                      <span
                        className={
                          checkEvaluation.isCorrect
                            ? "text-[var(--royal-ok)]"
                            : "text-[var(--royal-bad)]"
                        }
                      >
                        {checkEvaluation.isCorrect ? "To‘g‘ri javob!" : "Qayta urinib ko‘ring"}
                      </span>
                    )}
                  </div>

                  <p className="text-sm sm:text-base font-bold text-[var(--royal-ink)] leading-snug">
                    {activeLesson.checkQuestion.q}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeLesson.checkQuestion.a.map((opt, oi) => {
                      const picked = selectedCheckOpt === oi;
                      const isRight = oi === activeLesson.checkQuestion!.c;
                      let optClass =
                        "border-[var(--royal-border)] bg-[var(--royal-surface)] text-[var(--royal-ink)] hover:border-[var(--royal-gold-line)]";
                      if (checkEvaluation.answered) {
                        if (isRight) {
                          optClass =
                            "border-[var(--royal-ok)] bg-[var(--royal-ok-bg)] text-[var(--royal-ink)]";
                        } else if (picked) {
                          optClass =
                            "border-[var(--royal-bad)] bg-[var(--royal-bad-bg)] text-[var(--royal-ink)]";
                        }
                      }
                      return (
                        <button
                          key={oi}
                          type="button"
                          onClick={() => setSelectedCheckOpt(oi)}
                          className={`text-left p-3 rounded-xl border text-xs sm:text-sm font-medium flex items-start gap-2.5 cursor-pointer transition-colors ${optClass}`}
                        >
                          <span className="font-mono-num font-bold text-[var(--royal-gold)] shrink-0">
                            {LETTERS[oi]}
                          </span>
                          <span className="flex-1">{opt}</span>
                          {checkEvaluation.answered && isRight && (
                            <CheckCircle2
                              className="w-4 h-4 text-[var(--royal-ok)] shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          {checkEvaluation.answered && picked && !isRight && (
                            <XCircle
                              className="w-4 h-4 text-[var(--royal-bad)] shrink-0"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {checkEvaluation.answered && (
                    <p className="text-xs sm:text-sm text-[var(--royal-muted)] pt-1 leading-relaxed">
                      <strong className="text-[var(--royal-ink)]">Izoh: </strong>
                      {checkEvaluation.explanation}
                    </p>
                  )}
                </section>
              )}

              <div className="pt-4 border-t border-[var(--royal-border)] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onToggleLessonComplete(activeLesson.id)}
                  aria-pressed={isCompleted}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold cursor-pointer ${
                    isCompleted
                      ? "royal-btn-tactile border-[var(--royal-ok)] text-[var(--royal-ok)]"
                      : "royal-btn-tactile text-[var(--royal-ink)]"
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {isCompleted
                      ? "O‘zlashtirildi (bekor qilish)"
                      : "O‘zlashtirildi deb belgilash"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onStartDtmSubject(activeLesson.relatedDtmSubject ?? "matematika")
                  }
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl royal-btn-primary text-xs sm:text-sm font-bold cursor-pointer"
                >
                  <Play className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {activeLesson.relatedDtmSubject
                      ? `${DTM_SUBJECT_META[activeLesson.relatedDtmSubject].shortLabel} DTM testini boshlash`
                      : "Matematika DTM testini boshlash"}
                  </span>
                </button>
              </div>
            </div>
          </motion.article>
        </div>
      )}
    </div>
  );
}
