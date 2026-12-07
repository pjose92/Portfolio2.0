
import type { ReactNode } from "react";
import { ThemeProvider } from "styled-components";

import GlobalStyles from "./GlobalStyles";
import theme from "./theme";

interface GlobalThemeProps {
  children: ReactNode;
}

const GlobalTheme = ({ children }: GlobalThemeProps) => {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      {children}
    </ThemeProvider>
  );
};

export default GlobalTheme;
