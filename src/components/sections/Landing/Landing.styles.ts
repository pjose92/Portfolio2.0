
import styled, { css } from "styled-components";
import Section from "@/components/ui/Section";
import breakpoints from "@/styles/breakpoints";

export const LandingSection = styled(Section)`
  display: flex;
  align-items: flex-start;
  justify-content: center;

  min-height: 100vh;
  min-height: 100svh;

  padding-top: calc(
    ${({ theme }) => theme.layout.headerHeight} + 48px
  );

  padding-bottom: ${({ theme }) => theme.spacing["3xl"]};

  background-color: ${({ theme }) => theme.colors.background};

  @media ${breakpoints.media_screens.landscape_tablet} {
    padding-top: calc(
      ${({ theme }) => theme.layout.headerHeight} + 64px
    );

    padding-bottom: ${({ theme }) => theme.spacing["4xl"]};
  }
`;

export const HeroContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  width: 100%;
  max-width: 960px;
`;

export const HeroAvailability = styled.div`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};

  padding: 7px 12px;
  margin-bottom: ${({ theme }) => theme.spacing.xl};

  background-color: ${({ theme }) => theme.colors.accentLight};
  color: ${({ theme }) => theme.colors.accent};

  border-radius: ${({ theme }) => theme.borderRadius.pill};

  font-size: ${({ theme }) => theme.typography.small};
  font-weight: ${({ theme }) => theme.typography.weight.medium};
`;

export const AvailabilityDot = styled.span`
  display: inline-block;

  width: 8px;
  height: 8px;
  flex-shrink: 0;

  background-color: ${({ theme }) => theme.colors.accent};
  border-radius: ${({ theme }) => theme.borderRadius.circle};
`;

export const HeroGreet = styled.p`
  margin: 0 0 ${({ theme }) => theme.spacing.md};

  color: ${({ theme }) => theme.colors.textSecondary};

  font-size: ${({ theme }) => theme.typography.lead};
  font-weight: ${({ theme }) => theme.typography.weight.medium};
`;

export const HeroHeading = styled.h1`
  margin: 0 0 ${({ theme }) => theme.spacing.lg};

  font-size: ${({ theme }) => theme.typography.hero};
  font-weight: ${({ theme }) => theme.typography.weight.bold};

  line-height: 1.06;
  letter-spacing: ${({ theme }) =>
    theme.typography.letterSpacing.tight};

  color: ${({ theme }) => theme.colors.textPrimary};

  /* Let the headline wrap naturally on narrow screens. */
  br {
    display: none;
  }

  @media ${breakpoints.media_screens.portrait_tablet} {
    br {
      display: initial;
    }
  }
`;

export const HeroAccent = styled.span`
  color: ${({ theme }) => theme.colors.accent};
`;

export const HeroRole = styled.p`
  margin: 0 0 ${({ theme }) => theme.spacing.md};

  font-size: ${({ theme }) => theme.typography.lead};
  font-weight: ${({ theme }) => theme.typography.weight.semibold};

  color: ${({ theme }) => theme.colors.textPrimary};

  span {
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

export const HeroSummary = styled.p`
  max-width: 620px;
  margin: 0;

  color: ${({ theme }) => theme.colors.textSecondary};

  font-size: ${({ theme }) => theme.typography.lead};
  font-weight: ${({ theme }) => theme.typography.weight.normal};
  line-height: ${({ theme }) => theme.typography.lineHeight.relaxed};
`;

export const HeroActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;

  gap: ${({ theme }) => theme.spacing.sm};
  margin-top: ${({ theme }) => theme.spacing.xl};

  width: 100%;

  @media ${breakpoints.media_screens.landscape_phone} {
    gap: ${({ theme }) => theme.spacing.md};
  }
`;

const heroActionStyles = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.sm};

  min-height: 48px;
  padding: 12px 20px;

  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.borderRadius.md};

  font-size: ${({ theme }) => theme.typography.small};
  font-weight: ${({ theme }) => theme.typography.weight.medium};
  line-height: 1.4;

  white-space: nowrap;
  text-decoration: none;

  transition:
    background-color 180ms ease,
    border-color 180ms ease,
    color 180ms ease,
    transform 180ms ease;

  &:hover {
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }

  svg {
    flex-shrink: 0;
    font-size: 1.125rem;
  }
`;

export const HeroPrimaryAction = styled.a`
  ${heroActionStyles}

  background-color: ${({ theme }) => theme.colors.textPrimary};
  color: ${({ theme }) => theme.colors.white};

  &:hover {
    background-color: ${({ theme }) => theme.colors.accent};
  }
`;

export const HeroSecondaryAction = styled.a`
  ${heroActionStyles}

  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.textPrimary};
  border-color: ${({ theme }) => theme.colors.borderStrong};

  &:hover {
    background-color: ${({ theme }) => theme.colors.surface};
    border-color: ${({ theme }) => theme.colors.textMuted};
  }
`;

export const HeroResumeAction = styled.a`
  ${heroActionStyles}

  padding-inline: 12px;

  color: ${({ theme }) => theme.colors.textSecondary};

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
  }
`;

export const HeroMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;

  gap: ${({ theme }) => theme.spacing.md};
  margin-top: ${({ theme }) => theme.spacing["2xl"]};
`;

export const HeroSocialLinks = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};

  a {
    display: inline-flex;
    align-items: center;
    justify-content: center;

    width: 44px;
    height: 44px;

    color: ${({ theme }) => theme.colors.textSecondary};

    border-radius: ${({ theme }) => theme.borderRadius.md};

    transition:
      color 180ms ease,
      background-color 180ms ease;

    &:hover {
      color: ${({ theme }) => theme.colors.accent};
      background-color: ${({ theme }) => theme.colors.accentLight};
    }

    svg {
      width: 20px;
      height: 20px;
    }
  }
`;

export const HeroDivider = styled.span`
  width: 1px;
  height: 24px;

  background-color: ${({ theme }) => theme.colors.borderStrong};
`;

export const HeroLocation = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};

  color: ${({ theme }) => theme.colors.textMuted};

  font-size: ${({ theme }) => theme.typography.small};

  svg {
    width: 16px;
    height: 16px;
  }
`;
