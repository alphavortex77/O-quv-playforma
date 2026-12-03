import { useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { ArrowRight, Shield, type LucideIcon } from "lucide-react";
import { TiltCard } from "./TiltCard";

export interface SectionHeroStat {
  label: string;
  value: string;
  accent?: "gold" | "neon" | "ink";
}

export interface SectionHeroProps {
  titlebarLabel: string;
  titlebarCounter?: string;
  titlebarIcon?: LucideIcon;
  badge: string;
  title: string;
  description: string;
  stats?: SectionHeroStat[];
  primaryAction?: {
    label: string;
    icon?: LucideIcon;
    onClick: () => void;
  };
  secondaryActions?: ReactNode;
  imageUrl: string;
  imageAlt: string;
  imageTitle: string;
  imageSubtitle: string;
  focalX?: number;
  focalY?: number;
  imageScale?: number;
  overlayOpacity?: number;
  onImageClick?: () => void;
  compact?: boolean;
  tiltEnabled?: boolean;
}

export function SectionHero({
  titlebarLabel,
  titlebarCounter,
  titlebarIcon: TitleIcon = Shield,
  badge,
  title,
  description,
  stats = [],
  primaryAction,
  secondaryActions,
  imageUrl,
  imageAlt,
  imageTitle,
  imageSubtitle,
  focalX = 50,
  focalY = 50,
  imageScale = 102,
  overlayOpacity = 74,
  onImageClick,
  compact = false,
  tiltEnabled = true,
}: SectionHeroProps) {
  const [imgOk, setImgOk] = useState(true);
  const PrimaryIcon = primaryAction?.icon;

  const content = (
    <motion.div
      initial={{ opacity: 0.88, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      className="airly-glass airly-sheen overflow-hidden relative"
      style={{ borderRadius: "var(--platform-card-radius, 28px)" }}
    >
      {/* Unified Airly Titlebar */}
      <div className="relative px-4 sm:px-6 py-3 border-b border-[var(--royal-border)]/75 bg-[var(--royal-surface-2)]/75 flex items-center justify-between gap-3">
        <div className="architectural-hairline absolute inset-x-0 top-0 opacity-60 pointer-events-none" aria-hidden="true" />
        <div className="flex items-center gap-2.5 min-w-0">
          <TitleIcon className="w-4 h-4 text-[var(--royal-neon-accent)] shrink-0" aria-hidden="true" />
          <span className="text-xs font-mono-num font-bold tracking-wide text-[var(--royal-ink)] truncate">
            {titlebarLabel}
          </span>
        </div>
        {titlebarCounter && (
          <span className="text-xs font-mono-num text-[var(--royal-gold)] font-bold shrink-0">
            {titlebarCounter}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Composition */}
        <div
          className={`lg:col-span-7 flex flex-col justify-between gap-5 ${
            compact ? "p-5 sm:p-6" : "p-6 sm:p-8 lg:p-9"
          }`}
        >
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--royal-neon-accent)] mb-2.5">
              <span className="inline-block w-5 h-[2px] rounded-full bg-gradient-to-r from-[var(--btn-grad-from)] to-[var(--royal-gold-line)]" aria-hidden="true" />
              <span>{badge}</span>
            </div>

            <h2
              className={`font-display font-bold tracking-[-0.024em] text-[var(--royal-ink)] leading-[1.16] [text-wrap:balance] ${
                compact ? "text-xl sm:text-2xl" : "text-2xl sm:text-[32px]"
              }`}
            >
              {title}
            </h2>

            <p className="mt-3 text-sm sm:text-[15px] text-[var(--royal-muted)] leading-[1.68] max-w-[60ch]">
              {description}
            </p>

            {stats.length > 0 && (
              <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-2.5 font-mono-num">
                {stats.map((st, idx) => {
                  const colorCls =
                    st.accent === "gold"
                      ? "text-[var(--royal-gold)]"
                      : st.accent === "neon"
                        ? "text-[var(--royal-neon-accent)]"
                        : "text-[var(--royal-ink)]";
                  return (
                    <motion.div
                      key={st.label}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.24, delay: 0.05 + idx * 0.045, ease: [0.16, 1, 0.3, 1] }}
                      className="min-w-0 rounded-[18px] border border-[var(--royal-border)]/80 bg-[var(--royal-surface-2)]/85 px-2.5 py-2.5 sm:px-3 sm:py-3 shadow-[inset_0_1px_0_var(--royal-bevel-top)] transition-colors hover:border-[var(--btn-grad-from)]/40"
                    >
                      <div className="text-[10px] sm:text-[11px] font-sans font-medium leading-tight text-[var(--royal-muted)]">
                        {st.label}
                      </div>
                      <div
                        className={`text-xs sm:text-[13px] xl:text-[14px] tracking-tight font-bold mt-1 whitespace-nowrap ${colorCls}`}
                        title={st.value}
                      >
                        {st.value}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>

          {(primaryAction || secondaryActions) && (
            <div className="space-y-3 pt-1">
              {primaryAction && (
                <div>
                  <button
                    type="button"
                    onClick={primaryAction.onClick}
                    className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-[14px] royal-btn-primary text-sm font-semibold whitespace-nowrap cursor-pointer"
                  >
                    {PrimaryIcon && <PrimaryIcon className="w-4 h-4" aria-hidden="true" />}
                    <span>{primaryAction.label}</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              )}

              {secondaryActions && (
                <div className="flex flex-wrap items-center gap-2.5">{secondaryActions}</div>
              )}
            </div>
          )}
        </div>

        {/* Right Art-Directed Image Frame */}
        <div
          onClick={onImageClick}
          role={onImageClick ? "button" : undefined}
          tabIndex={onImageClick ? 0 : undefined}
          onKeyDown={
            onImageClick
              ? (e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onImageClick();
                  }
                }
              : undefined
          }
          className={`lg:col-span-5 relative bg-[#eef4fc] dark:bg-[#0b1326] overflow-hidden group border-t lg:border-t-0 lg:border-l border-[var(--royal-border)]/80 ${
            compact ? "min-h-[210px]" : "min-h-[260px] lg:min-h-full"
          } ${onImageClick ? "cursor-pointer" : ""}`}
        >
          {imgOk ? (
            <img
              src={imageUrl}
              alt={imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgOk(false)}
              style={{
                objectPosition: `${focalX}% ${focalY}%`,
                transform: `scale(${Math.max(1, imageScale / 100)})`,
              }}
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-[#eef4fc] dark:bg-[#0b1224]">
              <TitleIcon className="w-16 h-16 text-[var(--royal-gold)] opacity-45" />
            </div>
          )}
          <div className="hidden lg:block absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#f6f9ff]/28 dark:from-[#070d1a]/70 to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent pointer-events-none" />
          {/* Architectural Corner Ticks */}
          <span aria-hidden="true" className="absolute top-3 left-3 w-3 h-3 border-t border-l border-white/45 pointer-events-none" />
          <span aria-hidden="true" className="absolute top-3 right-3 w-3 h-3 border-t border-r border-white/45 pointer-events-none" />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `linear-gradient(to top, rgba(7, 13, 26, ${
                Math.max(0.74, Math.min(0.86, overlayOpacity / 100 + 0.34))
              }) 0%, rgba(15, 23, 42, 0.32) 45%, transparent 100%)`,
            }}
          />
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#bae6fd] drop-shadow-sm group-hover:translate-x-1 transition-transform duration-200">
              {imageTitle}
            </div>
            <div className="text-xs text-slate-100 mt-1 leading-relaxed drop-shadow-sm">{imageSubtitle}</div>
          </div>
        </div>
      </div>
    </motion.div>
  );

  return tiltEnabled ? <TiltCard>{content}</TiltCard> : content;
}
