import {
  forwardRef,
  useId,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { AlertCircle, AlertTriangle, CheckCircle2, Eye, EyeOff, X } from "lucide-react";

export type InputValidationState = "neutral" | "success" | "error" | "warning";
export type InputSize = "sm" | "md" | "lg";

export interface FloatingInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: string;
  size?: InputSize;
  leadingIcon?: ReactNode;
  trailingSlot?: ReactNode;
  validationState?: InputValidationState;
  helperText?: string;
  errorMessage?: string;
  successMessage?: string;
  warningMessage?: string;
  clearable?: boolean;
  onClear?: () => void;
  showPasswordToggle?: boolean;
  showPasswordStrength?: boolean;
  containerClassName?: string;
}

function computePasswordStrength(password: string): {
  score: number;
  label: string;
  barClass: string;
  textClass: string;
} {
  if (!password) {
    return { score: 0, label: "", barClass: "bg-[var(--royal-border)]", textClass: "text-[var(--royal-muted)]" };
  }
  let score = 0;
  if (password.length >= 6) score += 1;
  if (password.length >= 10) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/[0-9]/.test(password) || /[^a-zA-Z0-9]/.test(password)) score += 1;

  if (score <= 1) {
    return { score: 25, label: "Zaif parol", barClass: "bg-rose-500", textClass: "text-[var(--royal-bad)]" };
  }
  if (score === 2) {
    return { score: 55, label: "O‘rtacha parol", barClass: "bg-amber-400", textClass: "text-[var(--royal-warn)]" };
  }
  if (score === 3) {
    return { score: 80, label: "Yaxshi parol", barClass: "bg-sky-400", textClass: "text-[var(--royal-neon-accent)]" };
  }
  return { score: 100, label: "Kuchli parol", barClass: "bg-emerald-400", textClass: "text-[var(--royal-ok)]" };
}

export const FloatingInput = forwardRef<HTMLInputElement, FloatingInputProps>(
  function FloatingInput(
    {
      label,
      size = "md",
      type = "text",
      leadingIcon,
      trailingSlot,
      validationState = "neutral",
      helperText,
      errorMessage,
      successMessage,
      warningMessage,
      clearable = false,
      onClear,
      showPasswordToggle = type === "password",
      showPasswordStrength = false,
      containerClassName = "",
      className = "",
      value,
      defaultValue,
      disabled,
      readOnly,
      required,
      id,
      onFocus,
      onBlur,
      ...rest
    },
    ref
  ) {
    const autoId = useId();
    const inputId = id || autoId;
    const messageId = `${inputId}-msg`;
    const [focused, setFocused] = useState(false);
    const [revealed, setRevealed] = useState(false);

    const stringVal = value !== undefined ? String(value) : defaultValue !== undefined ? String(defaultValue) : "";
    const isDateOrTime = type === "date" || type === "time" || type === "datetime-local";
    const isFilled = stringVal.length > 0;
    const isActive = focused || isFilled || isDateOrTime;

    const effectiveState: InputValidationState = errorMessage
      ? "error"
      : warningMessage
        ? "warning"
        : successMessage
          ? "success"
          : validationState;

    const statusMessage = errorMessage || warningMessage || successMessage || helperText;

    const sizeConfig =
      size === "sm"
        ? {
            height: "min-h-[46px]",
            inputPad: `${leadingIcon ? "pl-9" : "pl-3.5"} pt-4.5 pb-1.5 text-[13px]`,
            labelRest: `${leadingIcon ? "left-9" : "left-3.5"} top-3 text-[13px]`,
            labelFloat: `${leadingIcon ? "left-9" : "left-3.5"} top-1 text-[10.5px]`,
            iconPos: "left-3 top-1/2 -translate-y-1/2",
          }
        : size === "lg"
          ? {
              height: "min-h-[58px]",
              inputPad: `${leadingIcon ? "pl-11" : "pl-4"} pt-6 pb-2 text-[15px]`,
              labelRest: `${leadingIcon ? "left-11" : "left-4"} top-4 text-[14.5px]`,
              labelFloat: `${leadingIcon ? "left-11" : "left-4"} top-1.5 text-[11px]`,
              iconPos: "left-3.5 top-1/2 -translate-y-1/2",
            }
          : {
              height: "min-h-[54px]",
              inputPad: `${leadingIcon ? "pl-10" : "pl-3.5"} pt-5 pb-1.5 text-[13.5px]`,
              labelRest: `${leadingIcon ? "left-10" : "left-3.5"} top-3.5 text-[13.5px]`,
              labelFloat: `${leadingIcon ? "left-10" : "left-3.5"} top-1.5 text-[10.5px]`,
              iconPos: "left-3 top-1/2 -translate-y-1/2",
            };

    const resolvedType = type === "password" && revealed ? "text" : type;
    const hasTrailingClear = clearable && isFilled && !disabled && !readOnly;
    const hasTrailingControls =
      hasTrailingClear || showPasswordToggle || Boolean(trailingSlot) || effectiveState !== "neutral";

    const rightPad = hasTrailingControls ? "pr-11" : "pr-3.5";
    const strength = showPasswordStrength ? computePasswordStrength(stringVal) : null;

    return (
      <div className={`space-y-1.5 ${containerClassName}`}>
        <div
          className={`floating-input-shell ${sizeConfig.height} ${
            focused ? "is-focused" : ""
          } ${isActive ? "is-active" : ""} ${
            effectiveState !== "neutral" ? `state-${effectiveState}` : ""
          } ${disabled ? "is-disabled opacity-55 cursor-not-allowed" : ""}`}
        >
          {leadingIcon && (
            <span
              aria-hidden="true"
              className={`absolute ${sizeConfig.iconPos} pointer-events-none flex items-center justify-center ${
                focused
                  ? "text-[var(--royal-neon-accent)]"
                  : effectiveState === "error"
                    ? "text-[var(--royal-bad)]"
                    : effectiveState === "success"
                      ? "text-[var(--royal-ok)]"
                      : "text-[var(--royal-muted)]"
              } transition-colors`}
            >
              {leadingIcon}
            </span>
          )}

          <label
            htmlFor={inputId}
            className={`floating-input-label truncate max-w-[calc(100%-3rem)] ${
              isActive ? sizeConfig.labelFloat : sizeConfig.labelRest
            }`}
          >
            {label}
            {required && <span className="ml-0.5 text-[var(--royal-bad)]">*</span>}
          </label>

          <input
            ref={ref}
            id={inputId}
            type={resolvedType}
            value={value}
            defaultValue={defaultValue}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
            aria-invalid={effectiveState === "error"}
            aria-describedby={statusMessage ? messageId : undefined}
            onFocus={(e) => {
              setFocused(true);
              onFocus?.(e);
            }}
            onBlur={(e) => {
              setFocused(false);
              onBlur?.(e);
            }}
            placeholder=" "
            className={`w-full bg-transparent text-[var(--royal-ink)] outline-none placeholder:text-transparent disabled:cursor-not-allowed ${sizeConfig.inputPad} ${rightPad} ${className}`}
            {...rest}
          />

          {hasTrailingControls && (
            <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
              {hasTrailingClear && onClear && (
                <button
                  type="button"
                  onClick={onClear}
                  aria-label="Tozalash"
                  className="p-1.5 rounded-lg text-[var(--royal-muted)] hover:text-[var(--royal-ink)] hover:bg-[var(--royal-surface)]/80 transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}

              {showPasswordToggle && type === "password" && (
                <button
                  type="button"
                  onClick={() => setRevealed((r) => !r)}
                  aria-label={revealed ? "Parolni yashirish" : "Parolni ko‘rsatish"}
                  className="p-1.5 rounded-lg text-[var(--royal-muted)] hover:text-[var(--royal-ink)] hover:bg-[var(--royal-surface)]/80 transition-colors cursor-pointer"
                >
                  {revealed ? (
                    <EyeOff className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Eye className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              )}

              {trailingSlot}

              {effectiveState === "success" && (
                <CheckCircle2
                  className="w-4 h-4 text-[var(--royal-ok)] shrink-0"
                  aria-hidden="true"
                />
              )}
              {effectiveState === "error" && (
                <AlertCircle
                  className="w-4 h-4 text-[var(--royal-bad)] shrink-0"
                  aria-hidden="true"
                />
              )}
              {effectiveState === "warning" && (
                <AlertTriangle
                  className="w-4 h-4 text-[var(--royal-warn)] shrink-0"
                  aria-hidden="true"
                />
              )}
            </div>
          )}
        </div>

        {showPasswordStrength && isFilled && strength && (
          <div className="px-1 space-y-1">
            <div className="h-1.5 w-full rounded-full bg-[var(--royal-surface-2)] overflow-hidden border border-[var(--royal-border)]/50">
              <div
                className={`h-full rounded-full transition-all duration-300 ${strength.barClass}`}
                style={{ width: `${strength.score}%` }}
              />
            </div>
            <div className={`text-[11px] font-medium ${strength.textClass}`}>
              {strength.label}
            </div>
          </div>
        )}

        {statusMessage && (
          <p
            id={messageId}
            role={effectiveState === "error" ? "alert" : undefined}
            className={`px-1 flex items-center gap-1.5 text-[11.5px] leading-snug ${
              effectiveState === "error"
                ? "text-[var(--royal-bad)] font-medium animate-shake"
                : effectiveState === "success"
                  ? "text-[var(--royal-ok)] font-medium"
                  : effectiveState === "warning"
                    ? "text-[var(--royal-warn)] font-medium"
                    : "text-[var(--royal-muted)]"
            }`}
          >
            <span>{statusMessage}</span>
          </p>
        )}
      </div>
    );
  }
);
