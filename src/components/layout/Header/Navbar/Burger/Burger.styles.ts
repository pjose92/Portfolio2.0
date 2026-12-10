
import styled from "styled-components";
import type { SideMenuStyleProps } from "@/types";
import breakpoints from "@/styles/breakpoints";

export const NavBurgerContainer = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: 44px;
  height: 44px;
  padding: 0;
  margin: 0;

  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.md};

  color: ${({ theme }) => theme.colors.textPrimary};

  cursor: pointer;

  transition:
    background-color 180ms ease,
    border-color 180ms ease;

  &:hover {
    background-color: ${({ theme }) => theme.colors.surfaceHover};
    border-color: ${({ theme }) => theme.colors.borderStrong};
  }

  @media ${breakpoints.media_screens.landscape_tablet} {
    display: none;
  }
`;

export const NavBurgerInner = styled.span<SideMenuStyleProps>`
  display: flex;
  align-items: center;
  justify-content: center;

  font-size: 1.375rem;

  transform: rotate(
    ${({ $sideMenuOpen }) => ($sideMenuOpen ? "90deg" : "0deg")}
  );

  transition: transform 180ms ease;
`;
