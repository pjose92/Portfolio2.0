
import styled from "styled-components";
import breakpoints from "@/styles/breakpoints";

export const HeaderContainer = styled.header<{ $isTop: boolean }>`
  position: fixed;
  inset: 0 0 auto;
  z-index: 100;

  display: flex;
  align-items: center;

  width: 100%;
  height: ${({ theme }) => theme.layout.headerHeight};
  padding: 0 ${({ theme }) => theme.layout.padding.mobile};

  background-color: ${({ $isTop, theme }) =>
    $isTop ? theme.colors.background : "rgba(255, 255, 255, 0.92)"};

  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  box-shadow: ${({ $isTop, theme }) =>
    $isTop ? theme.shadows.none : theme.shadows.sm};

  transition:
    background-color 200ms ease,
    box-shadow 200ms ease;

  @media ${breakpoints.media_screens.portrait_tablet} {
    padding-inline: ${({ theme }) => theme.layout.padding.tablet};
  }

  @media ${breakpoints.media_screens.landscape_tablet} {
    padding-inline: ${({ theme }) =>
      theme.layout.padding.landscapeTablet};
  }

  @media ${breakpoints.media_screens.desktop} {
    padding-inline: ${({ theme }) => theme.layout.padding.desktop};
  }
`;
