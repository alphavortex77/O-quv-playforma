import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Clock,
  Cpu,
  Lightbulb,
  Play,
  Search,
  Shield,
  Volume2,
  VolumeX,
  XCircle,
} from "lucide-react";
import { usePlatformConfig } from "../contexts/PlatformConfigContext";
import { MILITARY_ACADEMY_LESSONS } from "../data/learningModules";
import { CATEGORY_META, LETTERS } from "../data/questions";
import { WEAPON_TICKETS } from "../data/weapons";
import type { AppView, CategoryId, StudyLesson } from "../types/quiz";
import { evaluateLessonCheck } from "../utils/learningPathEngine";
import { filterStudyLessons } from "../utils/platformProgress";
import { SectionHero } from "./SectionHero";
import { FloatingInput } from "./ui/FloatingInput";
import { Toolbar, ToolbarGroup } from "./ui/Toolbar";

interface AcademyDocsViewProps {
  initialLessonId?: string | null;
  completedLessonIds: readonly string[];
  onToggleLessonComplete: (lessonId: string) => void;
  onStartCategory: (cat: CategoryId) => void;
  onStartWeaponModule: (ticketNum: number, moduleId?: string) => void;
  onNavigate: (view: AppView) => void;
}

export function AcademyDocsView({
  initialLessonId = null,
  completedLessonIds,
  onToggleLessonComplete,
  onStartCategory,
  onStartWeaponModule,
  onNavigate,
}: AcademyDocsViewProps) {
  const { effectiveConfig } = usePlatformConfig();
  const [tab, setTab] = useState<"docs" | "weapons">("docs");
  const [query, setQuery] = useState("");
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    initialLessonId ?? MILITARY_ACADEMY_LESSONS[0].id
  );
  const [showExample, setShowExample] = useState<boolean>(false);
  const [selectedCheckOpt, setSelectedCheckOpt] = useState<number | null>(null);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  const completedSet = useMemo(
    () => new Set(completedLessonIds),
    [completedLessonIds]
  );

  useEffect(() => {
    if (initialLessonId && MILITARY_ACADEMY_LESSONS.some((l) => l.id === initialLessonId)) {
      setSelectedLessonId(initialLessonId);
      setTab("docs");
    }
  }, [initialLessonId]);

  useEffect(() => {
    setShowExample(false);
    setSelectedCheckOpt(null);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, [selectedLessonId]);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const matchedLessons = useMemo(
    () => filterStudyLessons(MILITARY_ACADEMY_LESSONS, query, "all"),
    [query]
  );

  const activeLesson: StudyLesson = useMemo(() => {
    const inFiltered = matchedLessons.find((l) => l.id === selectedLessonId);
    if (inFiltered) return inFiltered;
    if (matchedLessons.length > 0) return matchedLessons[0];
    return (
      MILITARY_ACADEMY_LESSONS.find((l) => l.id === selectedLessonId) ??
      MILITARY_ACADEMY_LESSONS[0]
    );
  }, [matchedLessons, selectedLessonId]);

  const checkEvaluation = useMemo(
    () => evaluateLessonCheck(activeLesson, selectedCheckOpt),
    [activeLesson, selectedCheckOpt]
  );

  const matchedWeapons = useMemo(() => {
    const norm = query.trim().toLowerCase();
    const allModules = WEAPON_TICKETS.flatMap((ticket) =>
      ticket.modules.map((mod) => ({
        ticketNumber: ticket.number,
        ticketTitle: ticket.title,
        mod,
      }))
    );
    if (!norm) return allModules;
    return allModules.filter(
      ({ ticketTitle, mod }) =>
        mod.name.toLowerCase().includes(norm) ||
        mod.caliberOrType.toLowerCase().includes(norm) ||
        mod.specsSummary.toLowerCase().includes(norm) ||
        mod.manualKeyRule.toLowerCase().includes(norm) ||
        ticketTitle.toLowerCase().includes(norm)
    );
  }, [query]);

  const handleToggleSpeech = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const text = `${activeLesson.title}. ${activeLesson.summary}. ${activeLesson.keyRules.join(". ")}`;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "uz-UZ";
    utter.rate = 0.96;
    utter.onend = () => setIsSpeaking(false);
    utter.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utter);
  };

  const heroCfg = effectiveConfig.heroes["academy-docs"];
  const isCompleted = completedSet.has(activeLesson.id);
  const canSpeak =
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof SpeechSynthesisUtterance !== "undefined";

  return (
    <div className="space-y-6">
      {heroCfg.visible && (
        <SectionHero
          compact
          tiltEnabled={effectiveConfig.design.enableTilt3D}
          titlebarLabel="Akademik Modullar · Huquq va Texnik Qo‘llanma"
          titlebarCounter={`${MILITARY_ACADEMY_LESSONS.length} dars · 60 pasport`}
          titlebarIcon={BookOpen}
          badge={heroCfg.badge}
          title={heroCfg.title}
          description={heroCfg.description}
          stats={[
            { label: "Akademik darslar", value: `${MILITARY_ACADEMY_LESSONS.length}`, accent: "gold" },
            { label: "Texnik pasport", value: "60", accent: "neon" },
            { label: "O‘zlashtirildi", value: `${completedSet.size}`, accent: "ink" },
          ]}
          primaryAction={{
            label: heroCfg.primaryCtaLabel,
            icon: ArrowRight,
            onClick: () => onNavigate("catalog"),
          }}
          secondaryActions={
            <button
              type="button"
              onClick={() => onNavigate("home")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl royal-btn-tactile text-xs font-semibold text-[var(--royal-ink)] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Akademik Modullar</span>
            </button>
          }
          imageUrl={heroCfg.imageUrl}
          imageAlt={heroCfg.imageAlt}
          imageTitle={heroCfg.imageTitle}
          imageSubtitle={heroCfg.imageSubtitle}
          focalX={heroCfg.focalX}
          focalY={heroCfg.focalY}
          imageScale={heroCfg.imageScale}
          overlayOpacity={heroCfg.overlayOpacity}
        />
      )}

      <Toolbar aria-label="Qo‘llanma asboblar paneli">
        <ToolbarGroup
          aria-label="Qo‘llanma bo‘limlari"
          className="p-1 rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/75"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "docs"}
            onClick={() => setTab("docs")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold cursor-pointer transition-all ${
              tab === "docs"
                ? "royal-btn-primary !min-h-0"
                : "text-[var(--royal-ink)] hover:bg-[var(--royal-surface)]"
            }`}
          >
            <Shield className="w-4 h-4" aria-hidden="true" />
            <span>Huquq, Qonunlar va Meros ({MILITARY_ACADEMY_LESSONS.length})</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "weapons"}
            onClick={() => setTab("weapons")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold cursor-pointer transition-all ${
              tab === "weapons"
                ? "royal-btn-primary !min-h-0"
                : "text-[var(--royal-ink)] hover:bg-[var(--royal-surface)]"
            }`}
          >
            <Cpu className="w-4 h-4" aria-hidden="true" />
            <span>Texnik pasportlar (60)</span>
          </button>
        </ToolbarGroup>

        <div className="w-full sm:w-72">
          <FloatingInput
            id="academy-docs-search"
            type="search"
            size="sm"
            label="Qonun, modda yoki texnik modul..."
            leadingIcon={<Search className="w-4 h-4" aria-hidden="true" />}
            clearable
            value={query}
            onClear={() => setQuery("")}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </Toolbar>

      {tab === "docs" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Lesson Selector Column */}
          <aside aria-label="Akademik darslar ro‘yxati" className="lg:col-span-4 space-y-2.5">
            {matchedLessons.length === 0 ? (
              <div className="royal-card rounded-2xl p-6 text-center text-xs text-[var(--royal-muted)]">
                Qidiruv bo‘yicha dars topilmadi.
              </div>
            ) : (
              matchedLessons.map((lesson) => {
                const active = lesson.id === activeLesson.id;
                const done = completedSet.has(lesson.id);
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => setSelectedLessonId(lesson.id)}
                    className={`w-full text-left rounded-2xl p-4 transition-all cursor-pointer border ${
                      active
                        ? "royal-card border-[var(--royal-gold-line)] ring-1 ring-[var(--royal-gold-line)]"
                        : "royal-card-interactive"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono-num">
                      <span className="font-bold uppercase tracking-wider text-[var(--royal-gold)]">
                        {CATEGORY_META[lesson.relatedCategory].shortLabel}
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
                    <p className="text-[11px] text-[var(--royal-muted)] mt-1 line-clamp-2">
                      {lesson.subtitle}
                    </p>
                  </button>
                );
              })
            )}
          </aside>

          {/* Right Interactive Study Reader Column */}
          <article className="lg:col-span-8 airly-glass rounded-[24px] overflow-hidden">
            <div className="px-5 py-3 border-b border-[var(--royal-border)] bg-[var(--royal-surface-2)]/90 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--royal-gold)]">
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Akademik Modullar · Interaktiv O‘quv Studiyasi</span>
              </div>

              <div className="flex items-center gap-2">
                {canSpeak && (
                  <button
                    type="button"
                    onClick={handleToggleSpeech}
                    aria-pressed={isSpeaking}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl royal-btn-tactile !min-h-0 text-[11px] font-bold text-[var(--royal-ink)] cursor-pointer"
                  >
                    {isSpeaking ? (
                      <VolumeX className="w-3.5 h-3.5 text-[var(--royal-bad)]" aria-hidden="true" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5 text-[var(--royal-neon-accent)]" aria-hidden="true" />
                    )}
                    <span>{isSpeaking ? "To‘xtatish" : "O‘qib berish"}</span>
                  </button>
                )}
                <span className="text-xs font-mono-num text-[var(--royal-muted)]">
                  {activeLesson.durationMinutes} daq ·{" "}
                  {isCompleted ? "✓ O‘zlashtirildi" : "Jarayonda"}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-xs font-semibold text-[var(--royal-neon-accent)]">
                  {activeLesson.subtitle}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--royal-ink)] mt-1">
                  {activeLesson.title}
                </h2>
                <p className="text-sm sm:text-[15px] text-[var(--royal-muted)] mt-2.5 leading-relaxed">
                  {activeLesson.summary}
                </p>
              </div>

              {/* Key Articles & Formulas */}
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

              {/* Numbered Key Rules */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--royal-gold)]">
                  Asosiy qoida moddalari va mezonlar
                </h3>
                <ol className="space-y-2 text-sm text-[var(--royal-ink)]">
                  {activeLesson.keyRules.map((rule, rIdx) => (
                    <li
                      key={rule}
                      className="rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/75 px-4 py-3 flex items-start gap-3 leading-relaxed"
                    >
                      <span className="font-mono-num text-xs font-bold text-[var(--royal-gold)] mt-0.5 shrink-0">
                        0{rIdx + 1}
                      </span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Study Tip Callout */}
              {activeLesson.studyTip && (
                <div className="rounded-2xl border border-[#007aff]/25 bg-[#007aff]/8 p-4 flex items-start gap-3">
                  <Lightbulb
                    className="w-4 h-4 text-[#007aff] dark:text-[#60a5fa] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="text-xs sm:text-sm text-[var(--royal-ink)] leading-relaxed">
                    <strong className="text-[#007aff] dark:text-[#60a5fa]">
                      Talaba eslatmasi:{" "}
                    </strong>
                    {activeLesson.studyTip}
                  </div>
                </div>
              )}

              {/* Collapsible Worked Example */}
              <div className="rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/70 p-4 space-y-3">
                <button
                  type="button"
                  onClick={() => setShowExample((v) => !v)}
                  aria-expanded={showExample}
                  className="w-full flex items-center justify-between gap-2 text-left text-xs sm:text-sm font-bold text-[var(--royal-ink)] cursor-pointer"
                >
                  <span>Amaliy vaziyat va tahlil namunasi</span>
                  {showExample ? (
                    <ChevronUp className="w-4 h-4 text-[var(--royal-gold)]" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[var(--royal-gold)]" aria-hidden="true" />
                  )}
                </button>
                {showExample && (
                  <div className="pt-2 border-t border-[var(--royal-border)]/70 space-y-1.5">
                    <p className="text-sm font-semibold text-[var(--royal-ink)]">
                      {activeLesson.workedExample.prompt}
                    </p>
                    <p className="text-xs sm:text-sm text-[var(--royal-muted)] leading-relaxed">
                      {activeLesson.workedExample.solution}
                    </p>
                  </div>
                )}
              </div>

              {/* Interactive Check Question Mini-Quiz */}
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
                        {checkEvaluation.isCorrect ? "To‘g‘ri javob!" : "Qayta ko‘rib chiqing"}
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

              {/* Footer Actions */}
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
                    {isCompleted ? "Dars o‘zlashtirildi ✓" : "Darsni o‘zlashtirdim"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (activeLesson.relatedWeaponTicketNumber) {
                      onStartWeaponModule(activeLesson.relatedWeaponTicketNumber);
                    } else {
                      onStartCategory(activeLesson.relatedCategory);
                    }
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl royal-btn-primary text-xs sm:text-sm font-bold cursor-pointer"
                >
                  <Play className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {activeLesson.relatedWeaponTicketNumber
                      ? `Texnik bilet #${activeLesson.relatedWeaponTicketNumber} testi`
                      : `Mavzu bo‘yicha test yechish`}
                  </span>
                </button>
              </div>
            </div>
          </article>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {matchedWeapons.map(({ ticketNumber, mod }) => (
            <article
              key={`${ticketNumber}-${mod.id}`}
              className="royal-card rounded-2xl p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-mono-num">
                  <span className="font-bold text-[var(--royal-gold)]">
                    Texnik Bilet #{String(ticketNumber).padStart(2, "0")}
                  </span>
                  <span className="text-[var(--royal-neon-accent)]">
                    {mod.caliberOrType}
                  </span>
                </div>

                <h2 className="font-display text-lg font-bold text-[var(--royal-ink)] mt-1.5">
                  {mod.name}
                </h2>
                <p className="text-xs text-[var(--royal-muted)] mt-1.5 leading-relaxed">
                  {mod.specsSummary}
                </p>

                <div className="mt-3 grid grid-cols-3 gap-2 text-[11px] font-mono-num">
                  <div className="rounded-lg border border-[var(--royal-border)] bg-[var(--royal-surface-2)] p-2">
                    <div className="text-[var(--royal-muted)]">Ko‘lam</div>
                    <div className="font-bold text-[var(--royal-ink)] mt-0.5 truncate">
                      {mod.effectiveRange}
                    </div>
                  </div>
                  <div className="rounded-lg border border-[var(--royal-border)] bg-[var(--royal-surface-2)] p-2">
                    <div className="text-[var(--royal-muted)]">Daraja</div>
                    <div className="font-bold text-[var(--royal-ink)] mt-0.5 truncate">
                      {mod.rateOrPower}
                    </div>
                  </div>
                  <div className="rounded-lg border border-[var(--royal-border)] bg-[var(--royal-surface-2)] p-2">
                    <div className="text-[var(--royal-muted)]">Standart</div>
                    <div className="font-bold text-[var(--royal-ink)] mt-0.5 truncate">
                      {mod.weightOrMass}
                    </div>
                  </div>
                </div>

                <p className="mt-2.5 text-xs text-[var(--royal-ok)] leading-relaxed">
                  <strong>Qo‘llanma qoidasi:</strong> {mod.manualKeyRule}
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--royal-border)] flex items-center justify-between">
                <span className="text-xs font-mono-num text-[var(--royal-muted)]">
                  {mod.questionCount} ta maxsus savol
                </span>
                <button
                  type="button"
                  onClick={() => onStartWeaponModule(ticketNumber, mod.id)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl royal-btn-primary text-xs font-bold cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>30 savollik test</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
