import { motion } from "motion/react";
import type { LucideIcon } from "lucide-react";

export type StickerTone = "blue" | "emerald" | "amber" | "indigo" | "rose";

interface StickerProps {
  label: string;
  sublabel?: string;
  icon: LucideIcon;
  tone?: StickerTone;
  unlocked?: boolean;
  rotateDeg?: number;
  onClick?: () => void;
  className?: string;
}

const TONE_GRADIENTS: Record<StickerTone, string> = {
  blue: "from-[#007aff] via-[#2563eb] to-[#38bdf8] text-white shadow-[0_12px_26px_-10px_rgba(37,99,235,0.55)]",
  emerald:
    "from-[#10b981] via-[#059669] to-[#34d399] text-white shadow-[0_12px_26px_-10px_rgba(16,185,129,0.52)]",
  amber:
    "from-[#f59e0b] via-[#d97706] to-[#fbbf24] text-white shadow-[0_12px_26px_-10px_rgba(245,158,11,0.5)]",
  indigo:
    "from-[#6366f1] via-[#4f46e5] to-[#8b5cf6] text-white shadow-[0_12px_26px_-10px_rgba(99,102,241,0.52)]",
  rose: "from-[#ec4899] via-[#e11d48] to-[#fb7185] text-white shadow-[0_12px_26px_-10px_rgba(236,72,153,0.48)]",
};

export function Sticker({
  label,
  sublabel,
  icon: Icon,
  tone = "blue",
  unlocked = true,
  rotateDeg = 0,
  onClick,
  className = "",
}: StickerProps) {
  const Tag = onClick ? motion.button : motion.div;

  return (
    <Tag
      {...(onClick ? { type: "button" as const, onClick } : {})}
      initial={{ rotate: rotateDeg }}
      whileHover={{ scale: 1.05, rotate: 0, y: -2 }}
      whileTap={onClick ? { scale: 0.96 } : undefined}
      transition={{ type: "spring", stiffness: 400, damping: 24 }}
      className={`relative inline-flex items-center gap-2.5 px-3.5 py-2 rounded-2xl border-2 select-none ${
        unlocked
          ? `bg-gradient-to-br ${TONE_GRADIENTS[tone]} border-white/75 dark:border-white/25`
          : "bg-white/70 dark:bg-slate-900/55 border-dashed border-[var(--royal-border)] text-[var(--royal-ink)]/75"
      } ${onClick ? "cursor-pointer" : ""} ${className}`}
    >
      <span
        className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 ${
          unlocked
            ? "bg-white/20 backdrop-blur-sm border border-white/30"
            : "bg-[var(--royal-surface)] border border-[var(--royal-border)]"
        }`}
      >
        <Icon className="w-3.5 h-3.5" aria-hidden="true" />
      </span>
      <span className="text-left min-w-0 leading-tight">
        <span className="block text-[11.5px] font-extrabold tracking-tight truncate">
          {label}
        </span>
        {sublabel && (
          <span
            className={`block text-[10px] font-mono-num truncate ${
              unlocked ? "text-white/85" : "text-[var(--royal-muted)]"
            }`}
          >
            {sublabel}
          </span>
        )}
      </span>
    </Tag>
  );
}
