import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { Check, ChevronDown, Search, X } from "lucide-react";
import type { InputSize, InputValidationState } from "./FloatingInput";

export interface SelectOption {
  value: string;
  label: string;
  description?: string;
}

export interface FloatingSelectProps {
  label: string;
  value: string;
  options: readonly SelectOption[];
  onChange: (value: string) => void;
  size?: InputSize;
  leadingIcon?: ReactNode;
  searchable?: boolean;
  clearable?: boolean;
  validationState?: InputValidationState;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  required?: boolean;
  containerClassName?: string;
}

export function FloatingSelect({
  label,
  value,
  options,
  onChange,
  size = "md",
  leadingIcon,
  searchable = false,
  clearable = false,
  validationState = "neutral",
  helperText,
  errorMessage,
  disabled = false,
  required = false,
  containerClassName = "",
}: FloatingSelectProps) {
  const triggerId = useId();
  const listboxId = `${triggerId}-listbox`;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlightedIdx, setHighlightedIdx] = useState(0);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === value) ?? null,
    [options, value]
  );

  const filteredOptions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (opt) =>
        opt.label.toLowerCase().includes(q) ||
        (opt.description && opt.description.toLowerCase().includes(q))
    );
  }, [options, query]);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  const effectiveState: InputValidationState = errorMessage ? "error" : validationState;
  const statusMessage = errorMessage || helperText;
  const isActive = open || Boolean(selectedOption);

  const heightCls =
    size === "sm" ? "min-h-[46px]" : size === "lg" ? "min-h-[58px]" : "min-h-[54px]";

  const handleSelect = (optValue: string) => {
    onChange(optValue);
    setOpen(false);
    setQuery("");
  };

  return (
    <div ref={wrapRef} className={`relative space-y-1.5 ${containerClassName}`}>
      <div
        className={`floating-input-shell ${heightCls} ${open ? "is-focused" : ""} ${
          isActive ? "is-active" : ""
        } ${effectiveState !== "neutral" ? `state-${effectiveState}` : ""} ${
          disabled ? "is-disabled opacity-55 cursor-not-allowed" : ""
        }`}
      >
        {leadingIcon && (
          <span
            aria-hidden="true"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--royal-muted)] pointer-events-none"
          >
            {leadingIcon}
          </span>
        )}

        <label
          htmlFor={triggerId}
          className={`floating-input-label truncate max-w-[calc(100%-3.5rem)] ${
            leadingIcon ? "left-10" : "left-3.5"
          } ${isActive ? "top-1.5 text-[10.5px]" : "top-3.5 text-[13.5px]"}`}
        >
          {label}
          {required && <span className="ml-0.5 text-[var(--royal-bad)]">*</span>}
        </label>

        <button
          id={triggerId}
          type="button"
          role="combobox"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-haspopup="listbox"
          disabled={disabled}
          onClick={() => {
            if (disabled) return;
            setOpen((prev) => !prev);
            setHighlightedIdx(0);
          }}
          onKeyDown={(e) => {
            if (disabled) return;
            if (e.key === "ArrowDown") {
              e.preventDefault();
              if (!open) setOpen(true);
              else setHighlightedIdx((i) => Math.min(filteredOptions.length - 1, i + 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setHighlightedIdx((i) => Math.max(0, i - 1));
            } else if (e.key === "Enter" && open && filteredOptions[highlightedIdx]) {
              e.preventDefault();
              handleSelect(filteredOptions[highlightedIdx].value);
            }
          }}
          className={`w-full text-left flex items-center justify-between bg-transparent cursor-pointer outline-none ${
            leadingIcon ? "pl-10" : "pl-3.5"
          } pr-10 pt-5 pb-1.5 text-[13.5px] text-[var(--royal-ink)] min-h-[inherit]`}
        >
          <span className="truncate font-medium">
            {selectedOption ? selectedOption.label : "\u00A0"}
          </span>
        </button>

        <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
          {clearable && selectedOption && !disabled && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onChange("");
              }}
              aria-label="Tanlovni tozalash"
              className="p-1 rounded-lg text-[var(--royal-muted)] hover:text-[var(--royal-ink)] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <ChevronDown
            className={`w-4 h-4 text-[var(--royal-muted)] transition-transform duration-150 pointer-events-none ${
              open ? "rotate-180 text-[var(--royal-neon-accent)]" : ""
            }`}
            aria-hidden="true"
          />
        </div>
      </div>

      {open && (
        <div
          id={listboxId}
          role="listbox"
          className="absolute left-0 right-0 top-full mt-1.5 z-50 rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface)] backdrop-blur-xl shadow-2xl overflow-hidden"
        >
          {searchable && (
            <div className="p-2 border-b border-[var(--royal-border)]/70">
              <div className="relative flex items-center">
                <Search className="w-3.5 h-3.5 text-[var(--royal-muted)] absolute left-2.5 pointer-events-none" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setHighlightedIdx(0);
                  }}
                  placeholder="Qidirish..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-[var(--royal-surface-2)] border border-[var(--royal-border)] text-xs text-[var(--royal-ink)] outline-none focus:border-[var(--btn-grad-from)]"
                />
              </div>
            </div>
          )}

          <div className="max-h-60 overflow-y-auto p-1.5 space-y-0.5">
            {filteredOptions.length === 0 ? (
              <div className="px-3 py-3 text-xs text-[var(--royal-muted)] text-center">
                Mos variant topilmadi
              </div>
            ) : (
              filteredOptions.map((opt, idx) => {
                const isSelected = opt.value === value;
                const isHighlighted = idx === highlightedIdx;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => setHighlightedIdx(idx)}
                    onClick={() => handleSelect(opt.value)}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left text-xs transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[var(--btn-grad-from)]/16 text-[var(--royal-ink)] font-semibold border border-[var(--btn-grad-from)]/35"
                        : isHighlighted
                          ? "bg-[var(--royal-surface-2)] text-[var(--royal-ink)]"
                          : "text-[var(--royal-ink)]/90 hover:bg-[var(--royal-surface-2)]"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="truncate">{opt.label}</div>
                      {opt.description && (
                        <div className="text-[10.5px] text-[var(--royal-muted)] truncate">
                          {opt.description}
                        </div>
                      )}
                    </div>
                    {isSelected && (
                      <Check
                        className="w-3.5 h-3.5 text-[var(--royal-neon-accent)] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}

      {statusMessage && (
        <p
          className={`px-1 text-[11.5px] ${
            effectiveState === "error"
              ? "text-[var(--royal-bad)] font-medium"
              : "text-[var(--royal-muted)]"
          }`}
        >
          {statusMessage}
        </p>
      )}
    </div>
  );
}
