import { forwardRef, useId, useState, type TextareaHTMLAttributes } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import type { InputValidationState } from "./FloatingInput";

export interface FloatingTextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  validationState?: InputValidationState;
  helperText?: string;
  errorMessage?: string;
  successMessage?: string;
  showCharCount?: boolean;
  containerClassName?: string;
}

export const FloatingTextarea = forwardRef<HTMLTextAreaElement, FloatingTextareaProps>(
  function FloatingTextarea(
    {
      label,
      validationState = "neutral",
      helperText,
      errorMessage,
      successMessage,
      showCharCount = false,
      containerClassName = "",
      className = "",
      value,
      defaultValue,
      maxLength,
      disabled,
      required,
      id,
      rows = 3,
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

    const stringVal =
      value !== undefined ? String(value) : defaultValue !== undefined ? String(defaultValue) : "";
    const isFilled = stringVal.length > 0;
    const isActive = focused || isFilled;

    const effectiveState: InputValidationState = errorMessage
      ? "error"
      : successMessage
        ? "success"
        : validationState;

    const statusMessage = errorMessage || successMessage || helperText;

    return (
      <div className={`space-y-1.5 ${containerClassName}`}>
        <div
          className={`floating-input-shell ${focused ? "is-focused" : ""} ${
            isActive ? "is-active" : ""
          } ${effectiveState !== "neutral" ? `state-${effectiveState}` : ""} ${
            disabled ? "is-disabled opacity-55 cursor-not-allowed" : ""
          }`}
        >
          <label
            htmlFor={inputId}
            className={`floating-input-label left-3.5 truncate max-w-[calc(100%-2.5rem)] ${
              isActive ? "top-1.5 text-[10.5px]" : "top-3.5 text-[13.5px]"
            }`}
          >
            {label}
            {required && <span className="ml-0.5 text-[var(--royal-bad)]">*</span>}
          </label>

          <textarea
            ref={ref}
            id={inputId}
            rows={rows}
            value={value}
            defaultValue={defaultValue}
            maxLength={maxLength}
            disabled={disabled}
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
            className={`w-full bg-transparent text-[var(--royal-ink)] text-[13.5px] leading-relaxed outline-none resize-y px-3.5 pt-6 pb-2.5 pr-9 placeholder:text-transparent disabled:cursor-not-allowed ${className}`}
            {...rest}
          />

          {effectiveState === "error" && (
            <AlertCircle
              className="w-4 h-4 text-[var(--royal-bad)] absolute right-3 top-3.5 pointer-events-none"
              aria-hidden="true"
            />
          )}
          {effectiveState === "success" && (
            <CheckCircle2
              className="w-4 h-4 text-[var(--royal-ok)] absolute right-3 top-3.5 pointer-events-none"
              aria-hidden="true"
            />
          )}
        </div>

        {(statusMessage || (showCharCount && maxLength)) && (
          <div className="px-1 flex items-center justify-between gap-2 text-[11.5px]">
            <span
              id={messageId}
              role={effectiveState === "error" ? "alert" : undefined}
              className={
                effectiveState === "error"
                  ? "text-[var(--royal-bad)] font-medium"
                  : effectiveState === "success"
                    ? "text-[var(--royal-ok)] font-medium"
                    : "text-[var(--royal-muted)]"
              }
            >
              {statusMessage || ""}
            </span>
            {showCharCount && maxLength && (
              <span className="font-mono-num text-[11px] text-[var(--royal-muted)] shrink-0">
                {stringVal.length}/{maxLength}
              </span>
            )}
          </div>
        )}
      </div>
    );
  }
);
