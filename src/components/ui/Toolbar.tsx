import type { ReactNode } from "react";

interface ToolbarProps {
  children: ReactNode;
  sticky?: boolean;
  className?: string;
  "aria-label"?: string;
}

export function Toolbar({
  children,
  sticky = false,
  className = "",
  "aria-label": ariaLabel = "Asboblar paneli",
}: ToolbarProps) {
  return (
    <div
      role="toolbar"
      aria-label={ariaLabel}
      className={`relative z-30 airly-glass rounded-2xl px-3 py-2.5 flex flex-wrap items-center justify-between gap-2.5 ${
        sticky ? "sticky top-20 z-30" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

interface ToolbarGroupProps {
  children: ReactNode;
  className?: string;
}

export function ToolbarGroup({ children, className = "" }: ToolbarGroupProps) {
  return <div className={`flex flex-wrap items-center gap-1.5 ${className}`}>{children}</div>;
}

export function ToolbarDivider() {
  return (
    <span
      aria-hidden="true"
      className="hidden sm:inline-block h-5 w-px bg-[var(--royal-border)]/80 mx-0.5"
    />
  );
}
