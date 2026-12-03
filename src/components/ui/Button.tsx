import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { Loader2 } from "lucide-react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "glass"
  | "icon"
  | "destructive"
  | "success"
  | "warning"
  | "ghost"
  | "dashboard"
  | "download";

export type ButtonSize = "sm" | "md" | "lg" | "icon";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "royal-btn-primary text-[var(--btn-grad-ink)]",
  secondary: "royal-btn-tactile text-[var(--royal-ink)]",
  outline: "royal-btn-outline text-[var(--royal-ink)]",
  glass: "royal-btn-glass text-[var(--royal-ink)]",
  icon: "royal-btn-icon text-[var(--royal-ink)]",
  destructive: "royal-btn-danger text-white",
  success: "royal-btn-success text-white",
  warning: "royal-btn-warning text-[#0b1120]",
  ghost: "royal-btn-ghost text-[var(--royal-ink)]",
  dashboard: "royal-btn-dashboard text-[var(--royal-ink)]",
  download: "royal-btn-download text-[var(--royal-ink)]",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "!min-h-[34px] px-3 py-1.5 text-xs rounded-xl gap-1.5",
  md: "px-4 py-2.5 text-xs sm:text-[13px] gap-2",
  lg: "!min-h-[48px] px-6 py-3 text-sm gap-2.5",
  icon: "w-10 h-10 p-0 !min-h-0",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "secondary",
      size = "md",
      loading = false,
      disabled,
      leftIcon,
      rightIcon,
      fullWidth = false,
      className = "",
      type = "button",
      children,
      ...rest
    },
    ref
  ) => {
    const isDisabled = Boolean(disabled || loading);

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        className={`inline-flex items-center justify-center font-semibold whitespace-nowrap cursor-pointer select-none focus-visible:outline-none transition-all duration-150 ${
          VARIANT_CLASSES[variant]
        } ${SIZE_CLASSES[size]} ${fullWidth ? "w-full" : ""} ${className}`}
        {...rest}
      >
        {loading ? (
          <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
        ) : (
          leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>
        )}
        {children}
        {!loading && rightIcon && <span className="inline-flex shrink-0">{rightIcon}</span>}
      </button>
    );
  }
);

Button.displayName = "Button";
