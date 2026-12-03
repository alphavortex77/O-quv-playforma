import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { Check } from "lucide-react";

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: ReactNode;
  description?: ReactNode;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, description, checked, disabled, className = "", id, ...rest }, ref) => {
    return (
      <label
        htmlFor={id}
        className={`inline-flex items-start gap-2.5 select-none ${
          disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
        } ${className}`}
      >
        <span className="relative inline-flex items-center justify-center mt-0.5 shrink-0">
          <input
            ref={ref}
            id={id}
            type="checkbox"
            checked={checked}
            disabled={disabled}
            className="peer sr-only"
            {...rest}
          />
          <span
            aria-hidden="true"
            className={`w-[18px] h-[18px] rounded-[6px] border flex items-center justify-center transition-all duration-150 ${
              checked
                ? "bg-gradient-to-br from-[var(--btn-grad-from)] to-[var(--btn-grad-to)] border-transparent text-white shadow-[0_4px_12px_-4px_var(--royal-neon-glow)]"
                : "bg-[var(--royal-surface-2)] border-[var(--royal-border)] hover:border-[var(--btn-grad-from)]/70"
            } peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--btn-grad-from)] peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-[var(--royal-surface)]`}
          >
            {checked && <Check className="w-3 h-3 stroke-[3]" />}
          </span>
        </span>
        {(label || description) && (
          <span className="flex flex-col min-w-0">
            {label && (
              <span className="text-xs sm:text-[13px] font-medium text-[var(--royal-ink)] leading-snug">
                {label}
              </span>
            )}
            {description && (
              <span className="text-[11px] text-[var(--royal-muted)] leading-snug">
                {description}
              </span>
            )}
          </span>
        )}
      </label>
    );
  }
);

Checkbox.displayName = "Checkbox";
