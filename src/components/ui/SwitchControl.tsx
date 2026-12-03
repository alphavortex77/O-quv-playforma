import { useId } from "react";

export interface SwitchControlProps {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
}

export function SwitchControl({
  label,
  description,
  checked,
  onChange,
  disabled = false,
  className = "",
}: SwitchControlProps) {
  const switchId = useId();

  return (
    <div
      className={`flex items-center justify-between gap-4 px-4 py-3.5 rounded-[18px] border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/70 transition-colors hover:border-[var(--btn-grad-from)]/35 ${
        disabled ? "opacity-55" : ""
      } ${className}`}
    >
      <label htmlFor={switchId} className="min-w-0 flex-1 cursor-pointer">
        <div className="text-[13.5px] font-semibold text-[var(--royal-ink)]">{label}</div>
        {description && (
          <div className="text-[11.5px] text-[var(--royal-muted)] mt-0.5 leading-snug">
            {description}
          </div>
        )}
      </label>

      <button
        id={switchId}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-[28px] w-[48px] shrink-0 items-center rounded-full border border-transparent transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--btn-grad-from)] disabled:cursor-not-allowed ${
          checked
            ? "bg-[var(--ios-green,#34c759)] shadow-[0_4px_12px_-3px_rgba(52,199,89,0.45)]"
            : "bg-slate-300/75 dark:bg-white/15"
        }`}
      >
        <span
          className={`inline-block h-[22px] w-[22px] transform rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,0.22)] transition-transform duration-200 ${
            checked ? "translate-x-[23px]" : "translate-x-[3px]"
          }`}
        />
      </button>
    </div>
  );
}
