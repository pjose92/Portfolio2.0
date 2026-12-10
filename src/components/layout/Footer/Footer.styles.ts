
import styled from "styled-components";

import breakpoints from "@/styles/breakpoints";

export const FooterContainer = styled.footer`
  width: 100%;

  background-color: ${({ theme }) =>
    theme.colors.background};

  border-top: 1px solid ${({ theme }) =>
    theme.colors.border};
`;

export const FooterInner = styled.div`
  width: 100%;

  max-width: ${({ theme }) =>
    theme.layout.maxWidth};

  margin: 0 auto;

  padding: ${({ theme }) => theme.spacing["2xl"]}
    ${({ theme }) => theme.layout.padding.mobile};

  @media ${breakpoints.media_screens.portrait_tablet} {
    padding-inline: ${({ theme }) =>
      theme.layout.padding.tablet};
  }

  @media ${breakpoints.media_screens.landscape_tablet} {
    padding-inline: ${({ theme }) =>
      theme.layout.padding.landscapeTablet};
  }

  @media ${breakpoints.media_screens.small_desktop} {
    padding-inline: ${({ theme }) =>
      theme.layout.padding.desktop};
  }
`;

export const FooterTop = styled.div`
  display: flex;
  flex-direction: column;

  gap: ${({ theme }) => theme.spacing.lg};

  @media ${breakpoints.media_screens.portrait_tablet} {
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
  }
`;

export const FooterBrand = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  gap: ${({ theme }) => theme.spacing.xs};
`;

export const FooterLogo = styled.a`
  display: inline-flex;
  align-items: center;

  margin-bottom: ${({ theme }) => theme.spacing.sm};

  color: ${({ theme }) =>
    theme.colors.textPrimary};

  font-size: 2rem;

  font-weight: ${({ theme }) =>
    theme.typography.weight.extrabold};

  letter-spacing: ${({ theme }) =>
    theme.typography.letterSpacing.tight};

  line-height: 1;

  text-decoration: none;

  span {
    color: ${({ theme }) =>
      theme.colors.accent};
  }
`;

export const FooterName = styled.p`
  margin: 0;

  color: ${({ theme }) =>
    theme.colors.textPrimary};

  font-weight: ${({ theme }) =>
    theme.typography.weight.semibold};
`;

export const FooterTagline = styled.p`
  margin: 0;

  color: ${({ theme }) =>
    theme.colors.textMuted};

  font-size: ${({ theme }) =>
    theme.typography.small};
`;

export const FooterSocialContainer = styled.div`
  display: flex;
  flex-wrap: wrap;

  gap: ${({ theme }) => theme.spacing.sm};
`;

export const FooterSocialLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: 44px;
  height: 44px;

  color: ${({ theme }) =>
    theme.colors.textSecondary};

  background-color: ${({ theme }) =>
    theme.colors.background};

  border: 1px solid ${({ theme }) =>
    theme.colors.border};

  border-radius: ${({ theme }) =>
    theme.borderRadius.md};

  transition:
    color 180ms ease,
    background-color 180ms ease,
    border-color 180ms ease;

  &:hover {
    color: ${({ theme }) => theme.colors.accent};

    background-color: ${({ theme }) =>
      theme.colors.accentLight};

    border-color: ${({ theme }) =>
      theme.colors.borderStrong};
  }

  svg {
    width: 20px;
    height: 20px;
  }
`;

export const FooterNavigation = styled.nav`
  margin-top: ${({ theme }) => theme.spacing.xl};

  margin-bottom: ${({ theme }) => theme.spacing.xl};
`;

export const FooterNavigationList = styled.ul`
  display: flex;
  flex-wrap: wrap;

  column-gap: ${({ theme }) => theme.spacing.lg};
  row-gap: ${({ theme }) => theme.spacing.xs};

  margin: 0;
  padding: 0;

  list-style: none;
`;

export const FooterNavigationLink = styled.a`
  display: inline-flex;
  align-items: center;

  min-height: 44px;

  color: ${({ theme }) =>
    theme.colors.textSecondary};

  font-size: ${({ theme }) =>
    theme.typography.small};

  font-weight: ${({ theme }) =>
    theme.typography.weight.medium};

  text-decoration: none;

  transition: color 180ms ease;

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
  }
`;

export const FooterBottom = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  gap: ${({ theme }) => theme.spacing.lg};

  padding-top: ${({ theme }) => theme.spacing.lg};

  border-top: 1px solid ${({ theme }) =>
    theme.colors.border};

  @media ${breakpoints.media_screens.portrait_tablet} {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`;

export const FooterCopyright = styled.p`
  margin: 0 0 ${({ theme }) => theme.spacing.xs};

  color: ${({ theme }) =>
    theme.colors.textSecondary};

  font-size: ${({ theme }) =>
    theme.typography.small};
`;

export const FooterTechnology = styled.p`
  margin: 0;

  color: ${({ theme }) =>
    theme.colors.textMuted};

  font-size: ${({ theme }) =>
    theme.typography.caption};
`;

export const BackToTop = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  gap: ${({ theme }) => theme.spacing.sm};

  min-height: 44px;

  padding: 10px 16px;

  color: ${({ theme }) =>
    theme.colors.textSecondary};

  background-color: ${({ theme }) =>
    theme.colors.background};

  border: 1px solid ${({ theme }) =>
    theme.colors.border};

  border-radius: ${({ theme }) =>
    theme.borderRadius.md};

  font-size: ${({ theme }) =>
    theme.typography.small};

  font-weight: ${({ theme }) =>
    theme.typography.weight.medium};

  text-decoration: none;

  white-space: nowrap;

  transition:
    color 180ms ease,
    background-color 180ms ease;

  &:hover {
    color: ${({ theme }) =>
      theme.colors.accent};

    background-color: ${({ theme }) =>
      theme.colors.accentLight};
  }

  svg {
    width: 16px;
    height: 16px;
  }
`;
