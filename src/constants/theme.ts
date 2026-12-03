/**
 * Unified Design System Tokens for O'quv Platforma
 * Maps CSS custom properties defined in src/index.css into strongly typed TypeScript tokens.
 */

export const THEME_COLORS = {
  bg: "var(--royal-bg)",
  surface: "var(--royal-surface)",
  surfaceAlt: "var(--royal-surface-2)",
  border: "var(--royal-border)",
  bevelTop: "var(--royal-bevel-top)",
  ink: "var(--royal-ink)",
  muted: "var(--royal-muted)",
  primary: "var(--royal-navy)",
  primaryInk: "var(--royal-navy-ink)",
  gold: "var(--royal-gold)",
  goldLine: "var(--royal-gold-line)",
  neonAccent: "var(--royal-neon-accent)",
  neonGlow: "var(--royal-neon-glow)",
  neonSecondaryGlow: "var(--royal-neon-secondary-glow)",
  success: "var(--royal-ok)",
  successBg: "var(--royal-ok-bg)",
  warning: "var(--royal-warn)",
  warningBg: "var(--royal-warn-bg)",
  danger: "var(--royal-bad)",
  dangerBg: "var(--royal-bad-bg)",
  gradientFrom: "var(--btn-grad-from)",
  gradientVia: "var(--btn-grad-via)",
  gradientTo: "var(--btn-grad-to)",
  gradientBorder: "var(--btn-grad-border)",
  gradientInk: "var(--btn-grad-ink)",
} as const;

export const THEME_SPACING = {
  xs: "0.25rem", // 4px
  sm: "0.5rem", // 8px
  md: "1rem", // 16px
  lg: "1.5rem", // 24px
  xl: "2rem", // 32px
  "2xl": "3rem", // 48px
  sidebarExpandedPx: 268,
  sidebarCollapsedPx: 78,
  calendarPanelWidthPx: 300,
  headerHeightPx: 64,
} as const;

export const THEME_RADII = {
  sm: "10px",
  md: "13px",
  lg: "16px",
  xl: "var(--platform-card-radius, 22px)",
  full: "9999px",
} as const;

export const THEME_TYPOGRAPHY = {
  fontFamilySans: '"Poppins", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  fontFamilyMono: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
  scaleCssVar: "var(--platform-font-scale, 1)",
  weights: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },
} as const;

export const THEME_SHADOWS = {
  card: "0 16px 38px -18px rgba(2, 6, 23, 0.56)",
  interactiveHover: "0 18px 36px -16px var(--royal-neon-glow)",
  window: "0 26px 58px -22px rgba(2, 6, 23, 0.68)",
  focusRing: "0 0 0 3px color-mix(in srgb, var(--btn-grad-from) 24%, transparent)",
} as const;

export const THEME_MOTION = {
  easeSnappy: [0.16, 1, 0.3, 1] as const,
  durationFast: 0.16,
  durationNormal: 0.22,
  durationSlow: 0.34,
} as const;

export const THEME_TOKENS = {
  colors: THEME_COLORS,
  spacing: THEME_SPACING,
  radii: THEME_RADII,
  typography: THEME_TYPOGRAPHY,
  shadows: THEME_SHADOWS,
  motion: THEME_MOTION,
} as const;

export type ThemeTokens = typeof THEME_TOKENS;
