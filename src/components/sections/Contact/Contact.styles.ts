
import styled from "styled-components";

import Section from "@/components/ui/Section";
import breakpoints from "@/styles/breakpoints";

export const ContactSection = styled(Section)`
  width: 100%;

  padding-block: ${({ theme }) =>
    theme.layout.sectionSpacing.mobile};

  @media ${breakpoints.media_screens.landscape_tablet} {
    padding-block: ${({ theme }) =>
      theme.layout.sectionSpacing.desktop};
  }
`;

export const ContactCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  padding: ${({ theme }) => theme.spacing.lg};

  background-color: ${({ theme }) =>
    theme.colors.surface};

  border: 1px solid ${({ theme }) =>
    theme.colors.border};

  border-radius: ${({ theme }) =>
    theme.borderRadius["2xl"]};

  @media ${breakpoints.media_screens.portrait_tablet} {
    padding: ${({ theme }) => theme.spacing["2xl"]};
  }
`;

export const ContactAvailability = styled.div`
  display: inline-flex;
  align-items: center;

  gap: ${({ theme }) => theme.spacing.sm};

  margin-bottom: ${({ theme }) => theme.spacing.lg};

  color: ${({ theme }) => theme.colors.success};

  font-size: ${({ theme }) => theme.typography.small};

  font-weight: ${({ theme }) =>
    theme.typography.weight.medium};
`;

export const AvailabilityIndicator = styled.span`
  width: 8px;
  height: 8px;

  flex-shrink: 0;

  background-color: ${({ theme }) =>
    theme.colors.success};

  border-radius: ${({ theme }) =>
    theme.borderRadius.circle};
`;

export const ContactCardHeading = styled.h3`
  margin: 0 0 ${({ theme }) => theme.spacing.md};

  color: ${({ theme }) =>
    theme.colors.textPrimary};

  font-size: ${({ theme }) => theme.typography.h2};

  font-weight: ${({ theme }) =>
    theme.typography.weight.semibold};

  letter-spacing: ${({ theme }) =>
    theme.typography.letterSpacing.heading};

  line-height: ${({ theme }) =>
    theme.typography.lineHeight.heading};
`;

export const ContactCardDescription = styled.p`
  max-width: ${({ theme }) =>
    theme.layout.contentMaxWidth};

  margin: 0 0 ${({ theme }) => theme.spacing.xl};

  color: ${({ theme }) =>
    theme.colors.textSecondary};

  font-size: ${({ theme }) =>
    theme.typography.body};

  line-height: ${({ theme }) =>
    theme.typography.lineHeight.relaxed};
`;

export const ContactActions = styled.div`
  display: flex;
  flex-wrap: wrap;

  width: 100%;

  gap: ${({ theme }) => theme.spacing.md};

  @media (max-width: 479px) {
    flex-direction: column;
  }
`;

export const ContactPrimaryAction = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  gap: ${({ theme }) => theme.spacing.sm};

  min-height: 48px;

  padding: 12px 20px;

  color: ${({ theme }) => theme.colors.white};

  background-color: ${({ theme }) =>
    theme.colors.textPrimary};

  border: 1px solid ${({ theme }) =>
    theme.colors.textPrimary};

  border-radius: ${({ theme }) =>
    theme.borderRadius.md};

  font-size: ${({ theme }) =>
    theme.typography.small};

  font-weight: ${({ theme }) =>
    theme.typography.weight.medium};

  text-decoration: none;

  transition:
    background-color 180ms ease,
    border-color 180ms ease;

  &:hover {
    color: ${({ theme }) => theme.colors.white};

    background-color: ${({ theme }) =>
      theme.colors.accent};

    border-color: ${({ theme }) =>
      theme.colors.accent};
  }

  svg {
    width: 18px;
    height: 18px;

    flex-shrink: 0;
  }
`;

export const ContactSecondaryAction = styled(
  ContactPrimaryAction
)`
  color: ${({ theme }) =>
    theme.colors.textPrimary};

  background-color: ${({ theme }) =>
    theme.colors.background};

  border-color: ${({ theme }) =>
    theme.colors.borderStrong};

  &:hover {
    color: ${({ theme }) => theme.colors.accent};

    background-color: ${({ theme }) =>
      theme.colors.accentLight};

    border-color: ${({ theme }) =>
      theme.colors.accent};
  }
`;

export const ContactSocialGrid = styled.div`
  display: grid;

  grid-template-columns: minmax(0, 1fr);

  gap: ${({ theme }) => theme.spacing.md};

  margin-top: ${({ theme }) => theme.spacing.lg};

  @media ${breakpoints.media_screens.portrait_tablet} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const ContactSocialCard = styled.a`
  display: flex;
  align-items: center;

  min-width: 0;

  gap: ${({ theme }) => theme.spacing.md};

  padding: ${({ theme }) => theme.spacing.lg};

  color: ${({ theme }) =>
    theme.colors.textPrimary};

  background-color: ${({ theme }) =>
    theme.colors.background};

  border: 1px solid ${({ theme }) =>
    theme.colors.border};

  border-radius: ${({ theme }) =>
    theme.borderRadius.xl};

  text-decoration: none;

  transition:
    transform 180ms ease,
    border-color 180ms ease,
    box-shadow 180ms ease;

  & > svg {
    width: 18px;
    height: 18px;

    flex-shrink: 0;

    color: ${({ theme }) =>
      theme.colors.textMuted};
  }

  &:hover {
    border-color: ${({ theme }) =>
      theme.colors.borderStrong};

    box-shadow: ${({ theme }) =>
      theme.shadows.md};
  }

  @media (hover: hover) {
    &:hover {
      transform: translateY(-3px);
    }
  }
`;

export const ContactSocialIcon = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;

  width: 48px;
  height: 48px;

  flex-shrink: 0;

  color: ${({ theme }) =>
    theme.colors.accent};

  background-color: ${({ theme }) =>
    theme.colors.accentLight};

  border-radius: ${({ theme }) =>
    theme.borderRadius.lg};

  svg {
    width: 24px;
    height: 24px;
  }
`;

export const ContactSocialContent = styled.div`
  display: flex;
  flex-direction: column;

  flex: 1;
  min-width: 0;

  gap: ${({ theme }) => theme.spacing.xs};
`;

export const ContactSocialTitle = styled.span`
  color: ${({ theme }) =>
    theme.colors.textPrimary};

  font-weight: ${({ theme }) =>
    theme.typography.weight.semibold};

  font-size: ${({ theme }) =>
    theme.typography.body};
`;

export const ContactSocialDescription = styled.span`
  color: ${({ theme }) =>
    theme.colors.textMuted};

  font-size: ${({ theme }) =>
    theme.typography.small};
`;

export const ContactLocation = styled.p`
  display: flex;
  align-items: center;

  gap: ${({ theme }) => theme.spacing.sm};

  margin: ${({ theme }) => theme.spacing.xl} 0 0;

  color: ${({ theme }) =>
    theme.colors.textMuted};

  font-size: ${({ theme }) =>
    theme.typography.small};

  svg {
    width: 16px;
    height: 16px;

    flex-shrink: 0;
  }
`;
