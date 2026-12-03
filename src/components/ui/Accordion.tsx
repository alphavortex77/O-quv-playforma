import { useId, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";

export interface AccordionEntry {
  id: string;
  title: ReactNode;
  subtitle?: ReactNode;
  icon?: ReactNode;
  content: ReactNode;
}

interface AccordionItemProps {
  title: ReactNode;
  subtitle?: ReactNode;
  icon?: ReactNode;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
  className?: string;
}

export function AccordionItem({
  title,
  subtitle,
  icon,
  open,
  onToggle,
  children,
  className = "",
}: AccordionItemProps) {
  const panelId = useId();

  return (
    <div
      className={`rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface)]/85 overflow-hidden transition-colors ${
        open ? "border-[var(--btn-grad-from)]/45 shadow-sm" : ""
      } ${className}`}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
        className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[var(--royal-surface-2)]/65 transition-colors cursor-pointer"
      >
        <span className="flex items-center gap-2.5 min-w-0">
          {icon && (
            <span className="w-8 h-8 rounded-xl bg-[var(--btn-grad-from)]/12 text-[var(--royal-neon-accent)] flex items-center justify-center shrink-0">
              {icon}
            </span>
          )}
          <span className="min-w-0">
            <span className="block text-xs sm:text-sm font-bold text-[var(--royal-ink)]">
              {title}
            </span>
            {subtitle && (
              <span className="block text-[11px] text-[var(--royal-muted)] mt-0.5">
                {subtitle}
              </span>
            )}
          </span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`w-4 h-4 text-[var(--royal-muted)] shrink-0 transition-transform duration-200 ${
            open ? "rotate-180 text-[var(--royal-neon-accent)]" : ""
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 pt-1 border-t border-[var(--royal-border)]/60 text-xs sm:text-[13px] text-[var(--royal-muted)] leading-relaxed">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface AccordionGroupProps {
  items: readonly AccordionEntry[];
  allowMultiple?: boolean;
  defaultOpenIds?: readonly string[];
  className?: string;
}

export function AccordionGroup({
  items,
  allowMultiple = false,
  defaultOpenIds = [],
  className = "",
}: AccordionGroupProps) {
  const [openIds, setOpenIds] = useState<string[]>(() => [...defaultOpenIds]);

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const exists = prev.includes(id);
      if (allowMultiple) {
        return exists ? prev.filter((item) => item !== id) : [...prev, id];
      }
      return exists ? [] : [id];
    });
  };

  return (
    <div className={`space-y-2.5 ${className}`}>
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          title={item.title}
          subtitle={item.subtitle}
          icon={item.icon}
          open={openIds.includes(item.id)}
          onToggle={() => toggle(item.id)}
        >
          {item.content}
        </AccordionItem>
      ))}
    </div>
  );
}
