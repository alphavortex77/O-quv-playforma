import { Moon, Palette, Sun } from "lucide-react";
import type { NeonAccent, ThemeMode } from "../types/quiz";

interface ThemeCustomizerProps {
  theme: ThemeMode;
  accent: NeonAccent;
  onToggleTheme: () => void;
  onChangeAccent: (accent: NeonAccent) => void;
}

const ACCENTS: Array<{
  id: NeonAccent;
  label: string;
  swatchStyle: string;
  ringStyle: string;
}> = [
  {
    id: "cyan",
    label: "Moviy",
    swatchStyle: "linear-gradient(135deg, #38bdf8 0%, #2563eb 100%)",
    ringStyle: "rgba(37, 99, 235, 0.45)",
  },
  {
    id: "emerald",
    label: "Zumrad",
    swatchStyle: "linear-gradient(135deg, #34d399 0%, #059669 100%)",
    ringStyle: "rgba(16, 185, 129, 0.45)",
  },
  {
    id: "rgb",
    label: "Indigo",
    swatchStyle: "linear-gradient(135deg, #818cf8 0%, #4f46e5 100%)",
    ringStyle: "rgba(99, 102, 241, 0.45)",
  },
  {
    id: "gold",
    label: "Oltin",
    swatchStyle: "linear-gradient(135deg, #fbbf24 0%, #d97706 100%)",
    ringStyle: "rgba(245, 158, 11, 0.45)",
  },
];

export function ThemeCustomizer({
  theme,
  accent,
  onToggleTheme,
  onChangeAccent,
}: ThemeCustomizerProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 max-w-full">
      {/* Light / Dark Mode Switch */}
      <button
        type="button"
        onClick={onToggleTheme}
        aria-label={
          theme === "dark" ? "Yorug‘ rejimga o‘tish" : "Tungi rejimga o‘tish"
        }
        className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-2 !min-h-[38px] rounded-xl royal-btn-tactile text-xs font-bold text-[var(--royal-ink)] whitespace-nowrap shrink-0 cursor-pointer"
      >
        {theme === "dark" ? (
          <>
            <Sun className="w-4 h-4 text-[var(--royal-gold)]" aria-hidden="true" />
            <span>Yorug‘ rejim</span>
          </>
        ) : (
          <>
            <Moon className="w-4 h-4 text-[var(--royal-gold)]" aria-hidden="true" />
            <span>Tungi rejim</span>
          </>
        )}
      </button>

      {/* Academic Accent Preset Selector */}
      <div
        role="group"
        aria-label="Rang va yorug‘lik palitrasi"
        className="inline-flex flex-wrap items-center gap-1 p-1 rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface)] shadow-[0_2px_8px_-3px_rgba(20,36,58,0.08)] dark:shadow-[inset_0_1px_0_var(--royal-bevel-top)] max-w-full"
      >
        <span className="px-1.5 text-[var(--royal-muted)]" aria-hidden="true">
          <Palette className="w-3.5 h-3.5" />
        </span>
        {ACCENTS.map((item) => {
          const active = accent === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeAccent(item.id)}
              aria-pressed={active}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-all duration-150 ${
                active
                  ? "royal-btn-primary !min-h-[30px] !rounded-xl !py-1"
                  : "royal-btn-ghost !min-h-[30px] text-[var(--royal-muted)] hover:text-[var(--royal-ink)]"
              }`}
            >
              <span
                aria-hidden="true"
                className="w-2.5 h-2.5 rounded-full shrink-0 ring-1 ring-black/10 dark:ring-white/25"
                style={{
                  background: item.swatchStyle,
                  boxShadow: active ? `0 0 8px ${item.ringStyle}` : "none",
                }}
              />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
