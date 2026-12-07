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
} as const;

export const typography = {
  baseline: "1.3rem",
  h1: "2rem",
  h2: "1.5rem",
  h3: "1.25rem",
  h4: "1rem",
  h5: "0.875rem",
  h6: "0.8rem",
  body: "1rem",
  small: "0.875rem",
} as const;

export const borderRadius = {
  none: "0",
  sm: "4px",
  md: "8px",
  lg: "12px",
  xl: "16px",
  pill: "9999px",
  circle: "50%",
} as const;

export const layout = {
  maxWidth: "1500px",
  sectionMaxWidth: "1000px",
  padding: {
    mobile: "30px",
    tablet: "50px",
    landscapeTablet: "100px",
    desktop: "80px",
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
