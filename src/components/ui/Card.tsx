import type { HTMLAttributes, ReactNode } from "react";

export type CardVariant = "default" | "interactive" | "window" | "glass";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padded?: boolean;
  children: ReactNode;
}

const CARD_VARIANT_CLASS: Record<CardVariant, string> = {
  default: "royal-card",
  interactive: "royal-card-interactive",
  window: "airly-glass",
  glass:
    "bg-[var(--royal-surface)]/75 backdrop-blur-xl border border-[var(--royal-border)] shadow-[inset_0_1px_0_var(--royal-bevel-top),0_16px_36px_-18px_rgba(2,6,23,0.48)]",
};

export function Card({
  variant = "default",
  padded = true,
  className = "",
  children,
  style,
  ...rest
}: CardProps) {
  return (
    <div
      className={`${CARD_VARIANT_CLASS[variant]} ${padded ? "p-5 sm:p-6" : ""} ${className}`}
      style={{ borderRadius: "var(--platform-card-radius, 22px)", ...style }}
      {...rest}
    >
      {children}
    </div>
  );
}
