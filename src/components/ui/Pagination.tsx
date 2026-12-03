import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { buildPaginationItems } from "../../utils/pagination";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  summaryText?: string;
  layoutKey?: string;
  className?: string;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  summaryText,
  layoutKey = "pagination",
  className = "",
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const safeCurrent = Math.min(totalPages, Math.max(1, currentPage));
  const items = buildPaginationItems(safeCurrent, totalPages, 1);

  return (
    <nav
      aria-label="Sahifalash"
      className={`airly-glass rounded-2xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-3 ${className}`}
    >
      {summaryText ? (
        <span className="text-xs font-mono-num text-[var(--royal-muted)]">
          {summaryText}
        </span>
      ) : (
        <span className="text-xs font-mono-num text-[var(--royal-muted)]">
          Sahifa {safeCurrent} / {totalPages}
        </span>
      )}

      <div className="flex items-center gap-1 flex-wrap">
        <button
          type="button"
          disabled={safeCurrent <= 1}
          onClick={() => onPageChange(safeCurrent - 1)}
          aria-label="Oldingi sahifa"
          className="inline-flex items-center gap-1 px-2.5 h-8 rounded-xl royal-btn-ghost border border-[var(--royal-border)]/70 text-xs font-semibold text-[var(--royal-ink)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">Oldingi</span>
        </button>

        {items.map((item) => {
          if (item === "ellipsis-left" || item === "ellipsis-right") {
            return (
              <span
                key={item}
                aria-hidden="true"
                className="w-8 h-8 inline-flex items-center justify-center text-[var(--royal-muted)]"
              >
                <MoreHorizontal className="w-3.5 h-3.5" />
              </span>
            );
          }

          const active = item === safeCurrent;
          return (
            <button
              key={item}
              type="button"
              onClick={() => onPageChange(item)}
              aria-current={active ? "page" : undefined}
              className={`relative min-w-8 h-8 px-2 rounded-xl font-mono-num text-xs font-bold transition-colors cursor-pointer ${
                active
                  ? "text-white"
                  : "text-[var(--royal-muted)] hover:text-[var(--royal-ink)] hover:bg-[var(--royal-surface-2)]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId={`active-page-${layoutKey}`}
                  transition={{ type: "spring", stiffness: 450, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#007aff] to-[#4f46e5] shadow-[0_6px_16px_-4px_rgba(37,99,235,0.55)]"
                />
              )}
              <span className="relative z-10">{item}</span>
            </button>
          );
        })}

        <button
          type="button"
          disabled={safeCurrent >= totalPages}
          onClick={() => onPageChange(safeCurrent + 1)}
          aria-label="Keyingi sahifa"
          className="inline-flex items-center gap-1 px-2.5 h-8 rounded-xl royal-btn-ghost border border-[var(--royal-border)]/70 text-xs font-semibold text-[var(--royal-ink)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <span className="hidden sm:inline">Keyingi</span>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
