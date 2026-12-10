
export const colors = {
  white: "#FFFFFF",
  background: "#FFFFFF",
  surface: "#F8FAFC",
  surfaceHover: "#F1F5F9",

  textPrimary: "#0F172A",
  textSecondary: "#475569",
  textMuted: "#64748B",

  accent: "#2563EB",
  accentHover: "#1D4ED8",
  accentLight: "#EFF6FF",

  border: "#E2E8F0",
  borderStrong: "#CBD5E1",

  success: "#15803D",
  warning: "#B45309",
  error: "#DC2626",

  linkedin: "#0177B5",
  github: "#24292F",
  stackOverflow: "#FF4E00",
} as const;

export const spacing = {
  none: "0",
  xs: "4px",
  sm: "8px",
  md: "16px",
  lg: "24px",
  xl: "32px",
  "2xl": "48px",
  "3xl": "64px",
  "4xl": "96px",
  "5xl": "128px",
  "6xl": "160px",
} as const;

export const typography = {
  baseline: "1.5rem",

  hero: "clamp(2.5rem, 6vw, 5rem)",
  display: "clamp(2.25rem, 5vw, 4rem)",

  h1: "clamp(2rem, 4vw, 2.5rem)",
  h2: "clamp(1.75rem, 3vw, 2.25rem)",
  h3: "1.5rem",
  h4: "1.25rem",
  h5: "1rem",
  h6: "0.875rem",

  lead: "clamp(1.125rem, 2vw, 1.25rem)",
  body: "1rem",
  small: "0.875rem",
  caption: "0.75rem",

  weight: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },

  lineHeight: {
    tight: 1.1,
    heading: 1.2,
    normal: 1.5,
    relaxed: 1.7,
  },

  letterSpacing: {
    tight: "-0.04em",
    heading: "-0.025em",
    normal: "0",
    wide: "0.08em",
  },
} as const;

export const borderRadius = {
  none: "0",
  sm: "4px",
  md: "8px",
  lg: "12px",
  xl: "16px",
  "2xl": "24px",
  pill: "9999px",
  circle: "50%",
} as const;

export const shadows = {
  none: "none",
  sm: "0 1px 2px rgba(15, 23, 42, 0.05)",
  md: "0 4px 12px rgba(15, 23, 42, 0.06)",
  lg: "0 12px 32px rgba(15, 23, 42, 0.08)",
  xl: "0 20px 48px rgba(15, 23, 42, 0.10)",
} as const;

export const layout = {
  maxWidth: "1280px",
  sectionMaxWidth: "1120px",
  contentMaxWidth: "720px",
  headerHeight: "72px",

  sectionSpacing: {
    mobile: "80px",
    desktop: "128px",
  },

  padding: {
    mobile: "24px",
    tablet: "32px",
    landscapeTablet: "48px",
    desktop: "64px",
  },
} as const;

export const viewport = {
  portraitPhone: 320,
  landscapePhone: 480,
  portraitTablet: 600,
  landscapeTablet: 801,
  smallDesktop: 1025,
  desktop: 1281,
} as const;
