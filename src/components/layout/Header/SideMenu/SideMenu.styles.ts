
import styled from "styled-components";
import type { SideMenuStyleProps } from "@/types";
import breakpoints from "@/styles/breakpoints";

export const NavSideMenu = styled.div<SideMenuStyleProps>`
  position: fixed;
  top: ${({ theme }) => theme.layout.headerHeight};
  right: 0;
  left: 0;
  z-index: 90;

  width: 100%;
  max-height: calc(
    100dvh - ${({ theme }) => theme.layout.headerHeight}
  );

  overflow-y: auto;

  background-color: ${({ theme }) => theme.colors.background};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  box-shadow: ${({ theme }) => theme.shadows.lg};

  opacity: ${({ $sideMenuOpen }) => ($sideMenuOpen ? 1 : 0)};

  visibility: ${({ $sideMenuOpen }) =>
    $sideMenuOpen ? "visible" : "hidden"};

  transform: translateY(
    ${({ $sideMenuOpen }) => ($sideMenuOpen ? "0" : "-8px")}
  );

  pointer-events: ${({ $sideMenuOpen }) =>
    $sideMenuOpen ? "auto" : "none"};

  transition:
    opacity 180ms ease,
    transform 180ms ease,
    visibility 180ms ease;

  @media ${breakpoints.media_screens.landscape_tablet} {
    display: none;
  }
`;

export const Aside = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};

  width: 100%;
  max-width: ${({ theme }) => theme.layout.sectionMaxWidth};

  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.lg};
`;

export const AsideNavContainer = styled.nav`
  width: 100%;
`;

export const AsideNavList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};

  width: 100%;
  padding: 0;
  margin: 0;

  list-style: none;
`;

export const AsideNavListItem = styled.li`
  width: 100%;

  a {
    display: flex;
    align-items: center;

    min-height: 48px;
    padding: 12px 16px;

    border-radius: ${({ theme }) => theme.borderRadius.md};

    color: ${({ theme }) => theme.colors.textSecondary};

    font-size: 1rem;
    font-weight: ${({ theme }) => theme.typography.weight.medium};

    transition:
      background-color 180ms ease,
      color 180ms ease;

    &:hover,
    &.active {
      background-color: ${({ theme }) => theme.colors.accentLight};
      color: ${({ theme }) => theme.colors.accent};
    }
  }
`;
