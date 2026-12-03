import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from "lucide-react";

export type ToastVariant = "success" | "error" | "warning" | "info";

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant: ToastVariant;
}

interface ToastContextValue {
  pushToast: (input: {
    title: string;
    description?: string;
    variant?: ToastVariant;
    durationMs?: number;
  }) => void;
  dismissToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const VARIANT_STYLES: Record<
  ToastVariant,
  { border: string; iconColor: string; Icon: typeof Info }
> = {
  success: {
    border: "border-[var(--royal-ok)]/55",
    iconColor: "text-[var(--royal-ok)]",
    Icon: CheckCircle2,
  },
  error: {
    border: "border-[var(--royal-bad)]/60",
    iconColor: "text-[var(--royal-bad)]",
    Icon: XCircle,
  },
  warning: {
    border: "border-[var(--royal-warn)]/60",
    iconColor: "text-[var(--royal-warn)]",
    Icon: AlertTriangle,
  },
  info: {
    border: "border-[var(--btn-grad-from)]/60",
    iconColor: "text-[var(--royal-neon-accent)]",
    Icon: Info,
  },
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    ({
      title,
      description,
      variant = "info",
      durationMs = 3800,
    }: {
      title: string;
      description?: string;
      variant?: ToastVariant;
      durationMs?: number;
    }) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, title, description, variant }]);
      if (durationMs > 0 && typeof window !== "undefined") {
        window.setTimeout(() => dismissToast(id), durationMs);
      }
    },
    [dismissToast]
  );

  const value = useMemo(
    () => ({ pushToast, dismissToast }),
    [pushToast, dismissToast]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="false"
        className="fixed bottom-20 lg:bottom-4 right-4 z-[60] flex flex-col gap-2 w-[calc(100vw-2rem)] max-w-sm pointer-events-none no-print"
      >
        <AnimatePresence>
          {toasts.map((item) => {
            const cfg = VARIANT_STYLES[item.variant];
            const Icon = cfg.Icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                role="status"
                className={`pointer-events-auto airly-glass rounded-[20px] p-3.5 border ${cfg.border} shadow-2xl flex items-start gap-3`}
              >
                <Icon
                  className={`w-4.5 h-4.5 mt-0.5 shrink-0 ${cfg.iconColor}`}
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold text-[var(--royal-ink)]">
                    {item.title}
                  </div>
                  {item.description && (
                    <p className="text-[11px] text-[var(--royal-muted)] mt-0.5 leading-snug">
                      {item.description}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => dismissToast(item.id)}
                  aria-label="Bildirishnomani yopish"
                  className="p-1 rounded-lg text-[var(--royal-muted)] hover:text-[var(--royal-ink)] cursor-pointer shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    return {
      pushToast: () => undefined,
      dismissToast: () => undefined,
    };
  }
  return ctx;
}
