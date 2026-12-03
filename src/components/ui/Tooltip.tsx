import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";

export type TooltipPlacement = "top" | "bottom" | "right" | "left";

interface TooltipProps {
  content: ReactNode;
  placement?: TooltipPlacement;
  children: ReactNode;
  disabled?: boolean;
  className?: string;
}

const PLACEMENT_CLASSES: Record<TooltipPlacement, string> = {
  top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
  right: "left-full top-1/2 -translate-y-1/2 ml-2.5",
  left: "right-full top-1/2 -translate-y-1/2 mr-2.5",
};

export function Tooltip({
  content,
  placement = "top",
  children,
  disabled = false,
  className = "",
}: TooltipProps) {
  const [open, setOpen] = useState(false);

  if (disabled || !content) {
    return <>{children}</>;
  }

  return (
    <span
      className={`relative inline-flex ${className}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onMouseDown={() => setOpen(false)}
      onFocusCapture={() => setOpen(true)}
      onBlurCapture={() => setOpen(false)}
    >
      {children}
      <AnimatePresence>
        {open && (
          <motion.span
            role="tooltip"
            initial={{ opacity: 0, scale: 0.94, y: placement === "top" ? 3 : placement === "bottom" ? -3 : 0 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.13, ease: [0.16, 1, 0.3, 1] }}
            className={`pointer-events-none absolute z-50 px-2.5 py-1.5 rounded-xl bg-white/95 dark:bg-[#0d1526]/95 backdrop-blur-xl border border-[var(--royal-border)] shadow-xl text-[11px] font-semibold text-[var(--royal-ink)] whitespace-nowrap ${PLACEMENT_CLASSES[placement]}`}
          >
            {content}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
