
import styled from "styled-components";
import Link from "next/link";
import breakpoints from "@/styles/breakpoints";

export const NavContainer = styled.nav`
  position: relative;

  display: flex;
  justify-content: space-between;
  align-items: center;

  width: 100%;
  max-width: ${({ theme }) => theme.layout.sectionMaxWidth};
  height: 100%;
  margin: 0 auto;
`;

export const NavLinks = styled.div`
  display: none;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xl};

  @media ${breakpoints.media_screens.landscape_tablet} {
    display: flex;
  }
`;

export const NavList = styled.ul`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.lg};

  padding: 0;
  margin: 0;
  list-style: none;
`;

export const NavListItem = styled.li`
  position: relative;

  a {
    position: relative;
    display: inline-flex;
    align-items: center;

    padding: 8px 0;

    font-size: ${({ theme }) => theme.typography.small};
    font-weight: ${({ theme }) => theme.typography.weight.medium};

    color: ${({ theme }) => theme.colors.textSecondary};

    transition: color 180ms ease;

    &::after {
      content: "";
      position: absolute;
      right: 0;
      bottom: 0;
      left: 0;

      height: 2px;
      border-radius: ${({ theme }) => theme.borderRadius.pill};
      background-color: ${({ theme }) => theme.colors.accent};

      transform: scaleX(0);
      transform-origin: left;
      transition: transform 180ms ease;
    }

    &:hover,
    &.active {
      color: ${({ theme }) => theme.colors.accent};
    }

    &:hover::after,
    &.active::after {
      transform: scaleX(1);
    }
  }
`;

export const NavContactButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.sm};

  min-height: 42px;
  padding: 10px 18px;

  background-color: ${({ theme }) => theme.colors.textPrimary};
  color: ${({ theme }) => theme.colors.white};

  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.borderRadius.md};

  font-size: ${({ theme }) => theme.typography.small};
  font-weight: ${({ theme }) => theme.typography.weight.medium};
  white-space: nowrap;

  transition:
    background-color 180ms ease,
    transform 180ms ease;

  &:hover {
    background-color: ${({ theme }) => theme.colors.accent};
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }

  svg {
    flex-shrink: 0;
    font-size: 1rem;
  }
`;
