import { memo } from "react";
import { motion } from "motion/react";

interface RadialProgressCardProps {
  title: string;
  groupLabel: string;
  percentage: number;
  correct: number;
  total: number;
  attemptsCount: number;
  accentColor: string;
  index?: number;
}

export const RadialProgressCard = memo(function RadialProgressCard({
  title,
  groupLabel,
  percentage,
  correct,
  total,
  attemptsCount,
  accentColor,
  index = 0,
}: RadialProgressCardProps) {
  const clamped = Math.max(0, Math.min(100, percentage));
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (clamped / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.24,
        delay: Math.min(index * 0.03, 0.28),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="royal-card-interactive rounded-2xl p-4 sm:p-5 flex items-center gap-4"
    >
      {/* Animated Radial Progress Ring */}
      <div className="relative w-20 h-20 shrink-0">
        <svg
          viewBox="0 0 84 84"
          className="w-full h-full -rotate-90"
          style={{ filter: clamped > 0 ? `drop-shadow(0 0 6px ${accentColor}44)` : undefined }}
        >
          <circle
            cx="42"
            cy="42"
            r={radius}
            fill="none"
            stroke="var(--royal-border)"
            strokeOpacity="0.48"
            strokeWidth="7.5"
          />
          <motion.circle
            cx="42"
            cy="42"
            r={radius}
            fill="none"
            stroke={accentColor}
            strokeWidth="7.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{
              duration: 0.72,
              delay: Math.min(index * 0.03, 0.24),
              ease: [0.16, 1, 0.3, 1],
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="font-mono-num text-base font-bold text-[var(--royal-ink)] leading-none">
            {clamped}%
          </span>
        </div>
      </div>

      <div className="min-w-0 flex-1 space-y-1">
        <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--royal-gold)] truncate">
          {groupLabel}
        </div>
        <h3 className="font-display text-sm sm:text-base font-bold text-[var(--royal-ink)] leading-snug line-clamp-2">
          {title}
        </h3>
        <p className="text-xs font-mono-num text-[var(--royal-muted)]">
          {total > 0
            ? `Aniqlik: ${correct}/${total} to‘g‘ri · ${attemptsCount} test`
            : "Hali sinov topshirilmagan"}
        </p>
      </div>
    </motion.div>
  );
});
