
import { createGlobalStyle } from "styled-components";
import { normalize } from "styled-normalize";

const GlobalStyles = createGlobalStyle`
  ${normalize};

  :root {
    color-scheme: light;
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  ::selection {
    background-color: ${({ theme }) =>
      theme.colors.accentLight};

    color: ${({ theme }) =>
      theme.colors.textPrimary};
  }

  html {
    min-height: 100%;

    font-size: 16px;

    scroll-behavior: smooth;

    scroll-padding-top: ${({ theme }) =>
      theme.layout.headerHeight};

    scrollbar-width: thin;

    scrollbar-color:
      ${({ theme }) => theme.colors.borderStrong}
      ${({ theme }) => theme.colors.background};

    background-color: ${({ theme }) =>
      theme.colors.background};

    -webkit-font-smoothing: antialiased;

    text-rendering: optimizeLegibility;
  }

  body {
    width: 100%;
    min-height: 100vh;

    margin: 0;

    font-family: ${({ theme }) =>
      theme.fonts.main};

    font-size: ${({ theme }) =>
      theme.typography.body};

    font-weight: ${({ theme }) =>
      theme.typography.weight.normal};

    line-height: ${({ theme }) =>
      theme.typography.lineHeight.normal};

    background-color: ${({ theme }) =>
      theme.colors.background};

    color: ${({ theme }) =>
      theme.colors.textPrimary};
  }

  #__next,
  #__next > div {
    min-height: 100vh;
  }

  /* Next.js font variables live on the app wrapper. */
  #__next > div {
    font-family: ${({ theme }) =>
      theme.fonts.main};
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    margin: 0 0 ${({ theme }) =>
      theme.spacing.md};

    font-family: ${({ theme }) =>
      theme.fonts.title};

    font-weight: ${({ theme }) =>
      theme.typography.weight.bold};

    line-height: ${({ theme }) =>
      theme.typography.lineHeight.heading};

    letter-spacing: ${({ theme }) =>
      theme.typography.letterSpacing.heading};

    color: ${({ theme }) =>
      theme.colors.textPrimary};
  }

  h1 {
    font-size: ${({ theme }) =>
      theme.typography.h1};
  }

  h2 {
    font-size: ${({ theme }) =>
      theme.typography.h2};
  }

  h3 {
    font-size: ${({ theme }) =>
      theme.typography.h3};
  }

  h4 {
    font-size: ${({ theme }) =>
      theme.typography.h4};
  }

  h5 {
    font-size: ${({ theme }) =>
      theme.typography.h5};
  }

  h6 {
    font-size: ${({ theme }) =>
      theme.typography.h6};
  }

  p {
    font-size: ${({ theme }) =>
      theme.typography.body};

    font-weight: ${({ theme }) =>
      theme.typography.weight.normal};

    line-height: ${({ theme }) =>
      theme.typography.lineHeight.relaxed};

    color: ${({ theme }) =>
      theme.colors.textSecondary};
  }

  button,
  input,
  textarea,
  select {
    font: inherit;
  }

  button:not(:disabled) {
    cursor: pointer;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  :focus-visible {
    outline: 2px solid ${({ theme }) =>
      theme.colors.accent};

    outline-offset: 4px;
  }

  svg {
    vertical-align: middle;
  }

  img {
    max-width: 100%;
    border: 0;
  }

  code,
  pre,
  kbd,
  samp {
    font-family: ${({ theme }) =>
      theme.fonts.mono};
  }

  /* Respect the user's motion preferences. */
  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }

    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;

      transition-duration: 0.01ms !important;
      transition-delay: 0ms !important;
    }
  }
`;

export default GlobalStyles;
