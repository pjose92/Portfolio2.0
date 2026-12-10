
import {
  colors,
  spacing,
  typography,
  borderRadius,
  shadows,
  layout,
  viewport,
} from "./tokens";

const theme = {
  fonts: {
    title: "var(--font-geist), Arial, sans-serif",
    main: "var(--font-geist), Arial, sans-serif",
    mono: "var(--font-geist-mono), monospace",
  },

  colors,
  spacing,
  typography,
  borderRadius,
  shadows,
  layout,
  viewport,
};

export type AppTheme = typeof theme;

export default theme;
