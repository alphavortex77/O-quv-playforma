import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";

interface PopoverProps {
  trigger: (open: boolean) => ReactNode;
  title?: ReactNode;
  children: ReactNode | ((close: () => void) => ReactNode);
  align?: "left" | "right";
  widthClass?: string;
}

export function Popover({
  trigger,
  title,
  children,
  align = "right",
  widthClass = "w-72",
}: PopoverProps) {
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
      <div onClick={() => setOpen((o) => !o)} className="inline-flex">
        {trigger(open)}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            data-testid="popover-panel"
            initial={{ opacity: 0.88, y: 4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 3, scale: 0.98 }}
            transition={{ duration: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute ${
              align === "right" ? "right-0" : "left-0"
            } top-full mt-2 ${widthClass} max-w-[calc(100vw-2rem)] z-50 rounded-2xl bg-white/[0.98] dark:bg-[#0d1526]/[0.98] backdrop-blur-2xl border border-[var(--royal-border)] shadow-[0_20px_50px_-14px_rgba(15,23,42,0.22)] dark:shadow-[0_26px_64px_-14px_rgba(2,6,23,0.85)] overflow-hidden`}
          >
            {title && (
              <div className="px-4 py-2.5 border-b border-[var(--royal-border)] bg-[var(--royal-surface-2)]/80 text-xs font-bold text-[var(--royal-ink)]">
                {title}
              </div>
            )}
            <div className="p-3.5">
              {typeof children === "function" ? children(() => setOpen(false)) : children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
