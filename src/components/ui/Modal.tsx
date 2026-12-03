import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  eyebrow?: ReactNode;
  icon?: ReactNode;
  maxWidthClass?: string;
  children: ReactNode;
  ariaLabelledBy?: string;
}

export function Modal({
  open,
  onClose,
  title,
  eyebrow,
  icon,
  maxWidthClass = "max-w-lg",
  children,
  ariaLabelledBy = "sapphire-modal-title",
}: ModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) {
      if (
        previousFocusRef.current &&
        typeof previousFocusRef.current.focus === "function"
      ) {
        previousFocusRef.current.focus();
        previousFocusRef.current = null;
      }
      return;
    }

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby={title ? ariaLabelledBy : undefined}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#060913]/68 backdrop-blur-md p-0 sm:p-4 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className={`airly-glass w-full ${maxWidthClass} rounded-t-[28px] sm:rounded-[28px] overflow-hidden shadow-2xl sm:my-auto max-h-[92vh] sm:max-h-[90vh] overflow-y-auto`}
          >
            {/* iPhone Sheet Handle on mobile */}
            <div className="sm:hidden flex justify-center pt-2.5 pb-0.5" aria-hidden="true">
              <span className="w-10 h-1 rounded-full bg-[var(--royal-muted)]/35" />
            </div>

            {(eyebrow || title) && (
              <div className="px-5 py-3.5 border-b border-[var(--royal-border)] bg-[var(--royal-surface-2)]/70 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  {icon && (
                    <span className="text-[var(--royal-neon-accent)] shrink-0">{icon}</span>
                  )}
                  <div className="min-w-0">
                    {eyebrow && (
                      <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--royal-neon-accent)] truncate">
                        {eyebrow}
                      </div>
                    )}
                    {title && (
                      <h2
                        id={ariaLabelledBy}
                        className="font-display text-base font-bold text-[var(--royal-ink)] truncate"
                      >
                        {title}
                      </h2>
                    )}
                  </div>
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Yopish"
                  className="w-8 h-8 rounded-full bg-[var(--royal-surface-2)] border border-[var(--royal-border)] flex items-center justify-center text-[var(--royal-muted)] hover:text-[var(--royal-ink)] cursor-pointer shrink-0 transition-transform active:scale-95"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}

            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
