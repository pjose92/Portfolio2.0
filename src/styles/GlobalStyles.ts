import { createGlobalStyle } from "styled-components";
import { normalize } from "styled-normalize";
import breakpoints from "./breakpoints";
import { transitionAll } from "./transitions";

const GlobalStyles = createGlobalStyle`
  ${normalize};

  :root {
    --baseline: ${({ theme }) => theme.typography.baseline};
    --h1: ${({ theme }) => theme.typography.h1};
    --h2: ${({ theme }) => theme.typography.h2};
    --h3: ${({ theme }) => theme.typography.h3};
    --h4: ${({ theme }) => theme.typography.h4};
    --h5: ${({ theme }) => theme.typography.h5};
    --h6: ${({ theme }) => theme.typography.h6};
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
    padding: 0;
  }

  ::selection {
    background-color: ${({ theme }) =>
      theme.colors.selection_background};
    color: ${({ theme }) => theme.colors.selection_color};
  }

  html {
    height: 100%;
    scroll-behavior: smooth;
    scrollbar-width: thin;
    scrollbar-color: ${({ theme }) => theme.colors.scrollbar}
      ${({ theme }) => theme.colors.background};
    background-color: ${({ theme }) => theme.colors.background};
    font-size: 16px;
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;

    /* Fluid typography based on viewport width. */
    @media ${breakpoints.media_screens.portrait_phone} {
      font-size: calc(
        14px + (18 - 14) * ((100vw - 320px) / (1600 - 320))
      );
    }
  }

  body {
    font-family: ${({ theme }) => theme.fonts.main};
    line-height: 1.3;
    padding: 0;
    margin: 0 auto;
    cursor: default;
    width: 100%;
    min-height: 100%;
    overflow-x: hidden;
    background-color: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};

    &::-webkit-scrollbar {
      width: 12px;
    }

    &::-webkit-scrollbar-thumb {
      background-color: ${({ theme }) => theme.colors.scrollbar};
      border: 3px solid ${({ theme }) => theme.colors.background};
      border-radius: 10px;
    }

    &::-webkit-scrollbar-track {
      background: ${({ theme }) => theme.colors.background};
    }
  }

  #__next {
    min-height: 100vh;
    display: grid;
    grid-template-rows: 1fr auto;
    grid-template-columns: 100%;

    &.blur {
      overflow: hidden;

      #wrapper > * {
        filter: blur(12px) brightness(0.7);
        transition: ${transitionAll};
        pointer-events: none;
        user-select: none;
      }
    }
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    font-family: ${({ theme }) => theme.fonts.title};
    color: ${({ theme }) => theme.colors.text};
    font-weight: 600;
    margin-bottom: var(--baseline);
  }

  h1 {
    font-size: var(--h1);
    line-height: 1.1;
  }

  h2 {
    font-size: var(--h2);
    line-height: 1.1;
  }

  h3 {
    font-size: var(--h3);
    line-height: 1.1;
  }

  h4 {
    font-size: var(--h4);
    line-height: 1.1;
  }

  h5 {
    font-size: var(--h5);
    line-height: 1.1;
  }

  button {
    font-family: ${({ theme }) => theme.fonts.mono};
  }

  a {
    text-decoration: none;
  }

  li {
    list-style: none;
  }

  svg {
    fill: currentColor;
    vertical-align: middle;

    &:not(:root) {
      overflow: hidden;
    }
  }

  img {
    border: 0;
  }

  p {
    font-weight: 300;
    line-height: 1.6;
    font-size: ${({ theme }) => theme.typography.body};
  }

  .githubButton:hover::before {
    box-shadow: 0 0 15px ${({ theme }) => theme.colors.githubButton};
  }

  .githubButton:hover {
    svg {
      fill: ${({ theme }) => theme.colors.githubButton};
    }

    box-shadow: 0 0 15px ${({ theme }) => theme.colors.githubButton};
    text-shadow: 0 0 15px ${({ theme }) => theme.colors.githubButton};
  }

  .githubButton::before {
    background-color: ${({ theme }) => theme.colors.githubButton};
  }

  .linkedInButton:hover::before {
    box-shadow: 0 0 15px ${({ theme }) => theme.colors.linkedInButton};
  }

  .linkedInButton:hover {
    svg {
      fill: ${({ theme }) => theme.colors.linkedInButton};
    }

    box-shadow: 0 0 15px ${({ theme }) => theme.colors.linkedInButton};
    text-shadow: 0 0 15px ${({ theme }) => theme.colors.linkedInButton};
  }

  .linkedInButton::before {
    background-color: ${({ theme }) => theme.colors.linkedInButton};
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
