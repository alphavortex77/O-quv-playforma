import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, ArrowLeft, Award, BookOpen, Clock, Cpu, Layers, Play, RotateCcw, ShieldCheck } from "lucide-react";
import { usePlatformConfig } from "../contexts/PlatformConfigContext";
import { WEAPON_DIVISION_META, WEAPON_TICKETS } from "../data/weapons";
import type { AppView, AttemptRecord, QuizMode } from "../types/quiz";
import { parseRangeMeters } from "../utils/learningPathEngine";
import {
  formatDuration,
  getBestWeaponTicketScores,
  getLastSolvedWeaponTicket,
} from "../utils/quizEngine";
import { SectionHero } from "./SectionHero";

const WEAPONS_BANNER_IMG = "/src/assets/images/airly_stem_engineering_hero_1795853631326.jpg";
const WEAPON_MASTERY_KEY = "oquv_mastered_stem_v1";
const LEGACY_WEAPON_MASTERY_KEY = "harbiy_mastered_weapons_v1";

function loadMasteredWeapons(): string[] {
  try {
    const raw =
      localStorage.getItem(WEAPON_MASTERY_KEY) ??
      localStorage.getItem(LEGACY_WEAPON_MASTERY_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return [];
}

interface QurollarViewProps {
  history: AttemptRecord[];
  onStartWeaponTicket: (ticketNumber: number, moduleId?: string, mode?: QuizMode) => void;
  onNavigate: (view: AppView) => void;
}

export function QurollarView({
  history,
  onStartWeaponTicket,
  onNavigate,
}: QurollarViewProps) {
  const { effectiveConfig } = usePlatformConfig();
  const lastSolved = getLastSolvedWeaponTicket(history);
  const [selectedNumber, setSelectedNumber] = useState<number>(
    lastSolved?.ticketNumber ?? 1
  );
  const [bannerImgOk, setBannerImgOk] = useState(true);
  const [masteredIds, setMasteredIds] = useState<string[]>(loadMasteredWeapons);
  const manualRef = useRef<HTMLElement | null>(null);

  // Keep the main big spotlight synced to the newest solved ticket when history updates
  useEffect(() => {
    if (lastSolved?.ticketNumber) {
      setSelectedNumber(lastSolved.ticketNumber);
    }
  }, [lastSolved?.id, lastSolved?.ticketNumber]);

  const toggleMasteredWeapon = (moduleId: string) => {
    setMasteredIds((prev) => {
      const next = prev.includes(moduleId)
        ? prev.filter((id) => id !== moduleId)
        : [...prev, moduleId];
      try {
        localStorage.setItem(WEAPON_MASTERY_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const selectedTicket =
    WEAPON_TICKETS.find((t) => t.number === selectedNumber) ?? WEAPON_TICKETS[0];
  const bestScores = getBestWeaponTicketScores(history);
  const selectedBest = bestScores[selectedTicket.number];
  const isShowingLastSolved =
    Boolean(lastSolved) && lastSolved?.ticketNumber === selectedTicket.number;
  const heroCfg = effectiveConfig.heroes.qurollar;
  const maxRangeM = Math.max(
    100,
    ...selectedTicket.modules.map((m) => parseRangeMeters(m.effectiveRangeValue))
  );
  const masteredInSelectedCount = selectedTicket.modules.filter((m) =>
    masteredIds.includes(m.id)
  ).length;

  const handleSelectTicket = (num: number) => {
    setSelectedNumber(num);
    manualRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  return (
    <div className="space-y-8">
      {/* Compact Hero */}
      {heroCfg.visible && (
        <SectionHero
          compact
          tiltEnabled={effectiveConfig.design.enableTilt3D}
          titlebarLabel={`${WEAPON_DIVISION_META.kicker} · ${WEAPON_TICKETS.length} ta bilet`}
          titlebarCounter="1800 ta savol"
          titlebarIcon={Cpu}
          badge={heroCfg.badge}
          title={heroCfg.title}
          description={heroCfg.description}
          stats={[
            { label: "Biletlar", value: `${WEAPON_TICKETS.length} ta`, accent: "ink" },
            { label: "Savollar", value: "1 800", accent: "gold" },
            { label: "Modullar", value: "60 tizim", accent: "neon" },
          ]}
          primaryAction={{
            label: heroCfg.primaryCtaLabel,
            icon: Play,
            onClick: () => onStartWeaponTicket(selectedTicket.number),
          }}
          secondaryActions={
            <div className="flex flex-wrap items-center gap-2">
              {lastSolved && !isShowingLastSolved && lastSolved.ticketNumber && (
                <button
                  type="button"
                  onClick={() => handleSelectTicket(lastSolved.ticketNumber!)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl royal-btn-outline text-xs font-bold text-[var(--royal-gold)] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Oxirgi (#{String(lastSolved.ticketNumber).padStart(2, "0")})</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => onNavigate("home")}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl royal-btn-tactile text-xs font-semibold text-[var(--royal-ink)] cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Akademik Modullar</span>
              </button>
            </div>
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

      {/* Main Large Spotlight Card (Always features Last Solved Ticket by default) */}
      <section
        ref={manualRef}
        aria-live="polite"
        aria-label="Asosiy texnik modul bileti va qo‘llanmasi"
        className="airly-glass rounded-[26px] overflow-hidden"
      >
        {/* Observatory Spotlight Titlebar */}
        <div className="px-4 sm:px-6 py-2.5 border-b border-[var(--royal-border)] bg-[var(--royal-surface-2)]/90 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-[var(--royal-neon-accent)]" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--royal-gold)]">
              {isShowingLastSolved
                ? "Oxirgi yechilgan bilet"
                : "Tanlangan bilet va qo‘llanma"}
            </span>
          </div>

          <span className="text-xs font-mono-num text-[var(--royal-muted)]">
            Bilet #{String(selectedTicket.number).padStart(2, "0")} ·{" "}
            {selectedTicket.plannedQuestions} savol
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedTicket.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Atmospheric Visual Banner Header */}
            <div className="relative min-h-[190px] sm:min-h-[220px] flex flex-col justify-end overflow-hidden border-b border-[var(--royal-border)]">
              {bannerImgOk ? (
                <img
                  src={WEAPONS_BANNER_IMG}
                  alt={selectedTicket.title}
                  referrerPolicy="no-referrer"
                  onError={() => setBannerImgOk(false)}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-sky-100 to-blue-200 dark:from-[#121826] dark:to-[#080a0f]" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/68 via-slate-900/24 to-transparent" />

              <div className="relative z-10 p-5 sm:p-7 flex flex-col lg:flex-row lg:items-end justify-between gap-5 text-white">
                <div className="space-y-2 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-bold uppercase tracking-wider text-[#f2cb77]">
                    <span>
                      {isShowingLastSolved
                        ? `Oxirgi yechilgan · Bilet #${String(selectedTicket.number).padStart(2, "0")}`
                        : `Bilet #${String(selectedTicket.number).padStart(2, "0")}`}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-sky-300">{selectedTicket.topic}</span>
                    {selectedBest && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-num text-emerald-300">
                          Eng yaxshi: {selectedBest.percentage}%
                        </span>
                      </>
                    )}
                  </div>

                  <h2 className="font-display text-2xl sm:text-4xl font-bold leading-tight [text-wrap:balance]">
                    {selectedTicket.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-200 max-w-[65ch] leading-relaxed">
                    {selectedTicket.description}
                  </p>

                  {/* Last Solved Telemetry Strip when showing last solved ticket */}
                  {isShowingLastSolved && lastSolved && (
                    <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono-num text-slate-200">
                      <span className="inline-flex items-center gap-1.5 text-[#f2cb77] font-bold">
                        <Award className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          Natija: {lastSolved.score}/{lastSolved.maxScore} ball (
                          {lastSolved.percentage}%)
                        </span>
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-emerald-300">To‘g‘ri: {lastSolved.correct}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-rose-300">Xato: {lastSolved.wrong}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" aria-hidden="true" />
                        <span>{formatDuration(lastSolved.elapsedSeconds)}</span>
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      onStartWeaponTicket(selectedTicket.number, undefined, "instant")
                    }
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl royal-btn-primary text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Play className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {isShowingLastSolved
                        ? "Qayta yechish (120)"
                        : "120 savollik testni boshlash"}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onStartWeaponTicket(selectedTicket.number, undefined, "exam")
                    }
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl border border-white/30 bg-white/12 backdrop-blur-md text-xs sm:text-sm font-bold text-white shadow-[inset_0_1.5px_0_rgba(255,255,255,0.38),inset_0_-2.5px_0_rgba(0,0,0,0.42),0_10px_22px_-8px_rgba(0,0,0,0.55)] hover:border-[#f2cb77] hover:-translate-y-0.5 active:translate-y-0.5 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#f2cb77]" aria-hidden="true" />
                    <span>Imtihon (90 daq)</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Built-in Manual Modules (4 x 30 questions) */}
            <div className="p-5 sm:p-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold text-[var(--royal-ink)]">
                  <BookOpen className="w-4 h-4 text-[var(--royal-gold)]" aria-hidden="true" />
                  <span>
                    Bilet qo‘llanmasi — {selectedTicket.modules.length} ta bo‘lim (har biri 30
                    savoldan)
                  </span>
                </div>
                <span className="text-xs font-mono-num text-[var(--royal-muted)]">
                  O‘rganildi: <strong className="text-[var(--royal-ok)]">{masteredInSelectedCount}/{selectedTicket.modules.length}</strong> · Jami:{" "}
                  {selectedTicket.modules.reduce((acc, m) => acc + m.questionCount, 0)} savol
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedTicket.modules.map((mod) => {
                  const rangeM = parseRangeMeters(mod.effectiveRangeValue);
                  const rangePct = Math.max(12, Math.min(100, Math.round((rangeM / maxRangeM) * 100)));
                  const isMastered = masteredIds.includes(mod.id);
                  return (
                    <article
                      key={mod.id}
                      className={`rounded-xl border p-4 flex flex-col justify-between gap-3 transition-transform duration-150 hover:-translate-y-0.5 ${
                        isMastered
                          ? "border-[var(--royal-ok)]/60 bg-[var(--royal-ok-bg)]/45"
                          : "border-[var(--royal-border)] bg-[var(--royal-surface-2)]/85 hover:border-[var(--royal-gold-line)]"
                      }`}
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-display text-lg font-bold text-[var(--royal-ink)]">
                              {mod.name}
                            </h3>
                            <p className="text-xs font-mono-num text-[var(--royal-muted)] mt-0.5">
                              {mod.manualCitation}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleMasteredWeapon(mod.id)}
                            aria-pressed={isMastered}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-bold shrink-0 cursor-pointer transition-colors ${
                              isMastered
                                ? "border-[var(--royal-ok)] bg-[var(--royal-ok)] text-white"
                                : "border-[var(--royal-border)] bg-[var(--royal-surface)] text-[var(--royal-muted)] hover:text-[var(--royal-ink)]"
                            }`}
                          >
                            <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                            <span>{isMastered ? "O‘rganildi" : "Belgilash"}</span>
                          </button>
                        </div>

                        <dl className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs pt-2 border-t border-[var(--royal-border)]/70">
                          <div>
                            <dt className="text-[var(--royal-muted)]">Soha / Turi</dt>
                            <dd className="font-semibold text-[var(--royal-ink)]">
                              {mod.caliberOrType || mod.caliber}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[var(--royal-muted)]">Amaliy ko‘lam</dt>
                            <dd className="font-semibold text-[var(--royal-ink)]">
                              {mod.effectiveRange || mod.effectiveRangeValue}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[var(--royal-muted)]">Daraja / Ko‘rsatkich</dt>
                            <dd className="font-semibold text-[var(--royal-ink)]">
                              {mod.rateOrPower || mod.combatRate}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[var(--royal-muted)]">Standart / Modul</dt>
                            <dd className="font-semibold text-[var(--royal-ink)]">
                              {mod.weightOrMass || mod.loadedWeight}
                            </dd>
                          </div>
                        </dl>

                        {/* Comparative Practical Scope Bar */}
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-[11px] font-mono-num text-[var(--royal-muted)]">
                            <span>Amaliy qamrov ko‘rsatkichi</span>
                            <span className="font-bold text-[var(--royal-neon-accent)]">
                              {mod.effectiveRange || mod.effectiveRangeValue}
                            </span>
                          </div>
                          <div className="h-1.5 rounded-full bg-[var(--royal-surface)] border border-[var(--royal-border)]/70 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[var(--btn-grad-from)] to-[var(--royal-neon-accent)]"
                              style={{ width: `${rangePct}%` }}
                            />
                          </div>
                        </div>

                        <p className="text-xs text-[var(--royal-muted)] leading-relaxed pt-1">
                          <strong className="text-[var(--royal-ink)]">Asosiy qoida:</strong>{" "}
                          {mod.manualKeyRule}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-[var(--royal-border)]/70 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono-num text-[var(--royal-muted)] truncate">
                          {mod.capacity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onStartWeaponTicket(selectedTicket.number, mod.id, "instant")
                          }
                          className="px-4 py-2 rounded-2xl royal-btn-tactile border-[var(--royal-gold-line)] text-xs font-bold text-[var(--royal-gold)] whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {mod.questionCount} savollik mashq →
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* All 15 Technical Module Tickets Grid */}
      <section aria-label="Texnik modullar bo‘limi 15 ta bileti">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-[var(--royal-ink)]">
            <Layers className="w-4 h-4 text-[var(--royal-gold)]" aria-hidden="true" />
            <span>Barcha biletlar ro‘yxati (1–15)</span>
          </div>
          <span className="text-xs font-mono-num text-[var(--royal-muted)]">
            15 ta bilet · har biri 120 savol
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {WEAPON_TICKETS.map((ticket) => {
            const isSelected = selectedTicket.id === ticket.id;
            const isLatest = lastSolved?.ticketNumber === ticket.number;
            const best = bestScores[ticket.number];

            return (
              <article
                key={ticket.id}
                className={`royal-card-interactive rounded-xl p-5 flex flex-col justify-between gap-4 hover:-translate-y-0.5 ${
                  isSelected
                    ? "border-[var(--royal-gold-line)] ring-1 ring-[var(--royal-gold-line)]"
                    : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold uppercase tracking-wider text-[var(--royal-gold)]">
                      Bilet #{String(ticket.number).padStart(2, "0")}
                      {isLatest ? " · Oxirgi" : ""}
                    </span>
                    <span className="font-mono-num font-semibold text-[var(--royal-ink)]">
                      {ticket.plannedQuestions} savol
                    </span>
                  </div>

                  <h2 className="font-display text-lg font-bold text-[var(--royal-ink)] mt-2 leading-snug">
                    {ticket.title}
                  </h2>

                  <p className="text-xs font-semibold text-[var(--royal-neon-accent)] mt-1">
                    {ticket.topic}
                  </p>

                  <p className="text-xs text-[var(--royal-muted)] mt-2 leading-relaxed">
                    {ticket.description}
                  </p>

                  <p className="text-[11px] font-mono-num text-[var(--royal-muted)] mt-2.5">
                    Bo‘limlar:{" "}
                    {ticket.modules.map((m) => `${m.name} (${m.questionCount})`).join(" · ")}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--royal-border)] flex items-center justify-between gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleSelectTicket(ticket.number)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl royal-btn-tactile text-xs font-bold text-[var(--royal-ink)] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-[var(--royal-gold)]" aria-hidden="true" />
                    <span>Qo‘llanma</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onStartWeaponTicket(ticket.number, undefined, "instant")}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl royal-btn-primary text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{best ? `Qayta (${best.percentage}%)` : "Test (120)"}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
