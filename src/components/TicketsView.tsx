import { motion } from "motion/react";
import { ArrowLeft, Clock, Layers, Zap } from "lucide-react";
import { usePlatformConfig } from "../contexts/PlatformConfigContext";
import { COMBAT_BRANCH_META, COMBAT_BRANCH_ORDER } from "../data/questions";
import type { AppView, AttemptRecord, QuizMode } from "../types/quiz";
import { getBestTicketScores, TICKET_COUNT } from "../utils/quizEngine";
import { SectionHero } from "./SectionHero";

interface TicketsViewProps {
  history: AttemptRecord[];
  onStartTicket: (ticketNum: number, mode: QuizMode) => void;
  onNavigate: (view: AppView) => void;
}

export function TicketsView({ history, onStartTicket, onNavigate }: TicketsViewProps) {
  const { effectiveConfig } = usePlatformConfig();
  const bestTickets = getBestTicketScores(history);
  const heroCfg = effectiveConfig.heroes.tickets;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-[var(--royal-border)]">
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl royal-btn-tactile text-xs font-bold text-[var(--royal-ink)] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[var(--royal-gold)]" aria-hidden="true" />
          <span>Akademik Modullarga qaytish</span>
        </button>
        <span className="text-xs font-mono-num text-[var(--royal-muted)]">
          10 bilet · 100 savol · 110 ball standarti
        </span>
      </div>

      {heroCfg.visible && (
        <SectionHero
          compact
          titlebarLabel="Akademik Modullar · 10 Kompleks Bilet"
          titlebarCounter="100 Savol · 90 Daqiqa"
          titlebarIcon={Layers}
          badge={heroCfg.badge}
          title={heroCfg.title}
          description={heroCfg.description}
          primaryAction={{
            label: heroCfg.primaryCtaLabel,
            icon: Zap,
            onClick: () => onStartTicket(1, "instant"),
          }}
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

      {/* Per-Ticket 100-Question Stratified Blueprint */}
      <section
        aria-label="Har bir bilet tarkibi"
        className="royal-card airly-sheen rounded-2xl p-4 sm:p-5 space-y-2.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold uppercase tracking-[0.14em] text-[var(--royal-neon-accent)]">
            Har bir bilet tarkibi (100 savol · 110.0 ball)
          </span>
          <span className="font-mono-num text-[var(--royal-muted)]">
            8 × 5 jangovor + 20 ma’naviy-ma’rifiy + 20 mantiq + 10 mat + 10 fiz
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[var(--royal-ink)]">
          <span className="font-semibold text-[var(--royal-gold)]">Jangovor tayyorgarlik (40 ta):</span>
          {COMBAT_BRANCH_ORDER.map((branch, idx) => (
            <span key={branch} className="inline-flex items-center gap-2 font-medium">
              {idx > 0 && <span aria-hidden="true" className="text-[var(--royal-muted)]">·</span>}
              <span>{COMBAT_BRANCH_META[branch].label} (8)</span>
            </span>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: TICKET_COUNT }, (_, i) => i + 1).map((num, idx) => {
          const best = bestTickets[num];
          return (
            <motion.article
              key={num}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.26, delay: idx * 0.03, ease: [0.16, 1, 0.3, 1] }}
              className="modern-bento-card airly-sheen rounded-2xl p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[var(--royal-muted)]">
                  <span className="font-bold uppercase tracking-wider text-[var(--royal-gold)]">
                    Bilet #{String(num).padStart(2, "0")}
                  </span>
                  <span className="font-mono-num">100 savol · 110 ball</span>
                </div>

                <h2 className="font-display text-xl font-bold text-[var(--royal-ink)] mt-2">
                  {num}-raqamli kompleks imtihon
                </h2>

                <p className="text-xs text-[var(--royal-muted)] mt-2 leading-relaxed">
                  40 jangovor (8×5 yo‘nalish) · 20 ma’naviy-ma’rifiy · 20 mantiqiy · 10 matematika · 10 fizika
                </p>

                <div className="mt-3 pt-3 border-t border-[var(--royal-border)] space-y-2 text-xs font-mono-num">
                  {best ? (
                    <>
                      <span className="block text-[var(--royal-ok)] font-semibold">
                        Eng yaxshi natija: {best.score} / {best.maxScore} ball ({best.percentage}%)
                      </span>
                      <div className="h-1.5 rounded-full bg-[var(--royal-surface-2)] overflow-hidden border border-[var(--royal-border)]/70">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[var(--royal-ok)] to-[var(--royal-neon-accent)] transition-all duration-300"
                          style={{ width: `${Math.max(4, best.percentage)}%` }}
                        />
                      </div>
                    </>
                  ) : (
                    <span className="text-[var(--royal-muted)]">
                      Hali topshirilmagan
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => onStartTicket(num, "instant")}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-3 rounded-2xl royal-btn-primary text-xs font-bold whitespace-nowrap cursor-pointer"
                >
                  <Zap className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>O‘quv rejimi</span>
                </button>
                <button
                  type="button"
                  onClick={() => onStartTicket(num, "exam")}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-3 rounded-2xl royal-btn-tactile text-xs font-bold text-[var(--royal-ink)] whitespace-nowrap cursor-pointer"
                >
                  <Clock className="w-3.5 h-3.5 text-[var(--royal-gold)]" aria-hidden="true" />
                  <span>Imtihon rejimi</span>
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
