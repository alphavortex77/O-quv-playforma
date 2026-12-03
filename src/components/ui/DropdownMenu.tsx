import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";

export interface DropdownMenuItem {
  id: string;
  label: string;
  description?: string;
  icon?: ReactNode;
  badge?: string;
  danger?: boolean;
  disabled?: boolean;
  onSelect: () => void;
}

interface DropdownMenuProps {
  trigger: (open: boolean) => ReactNode;
  items: readonly DropdownMenuItem[];
  align?: "left" | "right";
  widthClass?: string;
  label?: string;
}

export function DropdownMenu({
  trigger,
  items,
  align = "right",
  widthClass = "w-64",
  label = "Menyu",
}: DropdownMenuProps) {
  const [open, setOpen] = useState(false);
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (hostRef.current && !hostRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  return (
    <div ref={hostRef} className="relative inline-block">
      <div
        onClick={() => setOpen((o) => !o)}
        className="inline-flex"
      >
        {trigger(open)}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            aria-label={label}
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute ${
              align === "right" ? "right-0" : "left-0"
            } top-full mt-2 ${widthClass} max-w-[calc(100vw-2rem)] z-50 rounded-2xl bg-white/[0.98] dark:bg-[#0d1526]/[0.98] backdrop-blur-2xl border border-[var(--royal-border)] shadow-[0_20px_50px_-14px_rgba(15,23,42,0.22)] dark:shadow-[0_26px_64px_-14px_rgba(2,6,23,0.85)] p-1.5 space-y-0.5`}
          >
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                role="menuitem"
                disabled={item.disabled}
                onClick={() => {
                  setOpen(false);
                  item.onSelect();
                }}
                className={`w-full flex items-center justify-between gap-2.5 px-3 py-2 rounded-xl text-left transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                  item.danger
                    ? "text-[var(--royal-bad)] hover:bg-[var(--royal-bad-bg)]/60"
                    : "text-[var(--royal-ink)] hover:bg-[var(--royal-surface-2)]"
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  {item.icon && <span className="shrink-0">{item.icon}</span>}
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold truncate">
                      {item.label}
                    </span>
                    {item.description && (
                      <span className="block text-[10.5px] text-[var(--royal-muted)] truncate">
                        {item.description}
                      </span>
                    )}
                  </span>
                </span>
                {item.badge && (
                  <span className="px-1.5 py-0.5 rounded-md font-mono-num text-[10px] font-bold bg-[var(--btn-grad-from)]/12 text-[var(--royal-neon-accent)] shrink-0">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
