
import styled from "styled-components";
import breakpoints from "@/styles/breakpoints";

export const TimelineItem = styled.li`
  position: relative;

  min-width: 0;

  padding-left: ${({ theme }) => theme.spacing.lg};

  @media ${breakpoints.media_screens.portrait_tablet} {
    padding-left: ${({ theme }) => theme.spacing["2xl"]};
  }
`;

export const TimelineMarker = styled.span<{
  $isCurrent: boolean;
}>`
  position: absolute;

  top: 30px;
  left: 0;

  width: 14px;
  height: 14px;

  transform: translateX(-50%);

  border: 3px solid ${({ theme }) =>
    theme.colors.background};

  border-radius: ${({ theme }) =>
    theme.borderRadius.circle};

  background-color: ${({ theme, $isCurrent }) =>
    $isCurrent
      ? theme.colors.accent
      : theme.colors.borderStrong};

  box-shadow: 0 0 0 2px
    ${({ theme, $isCurrent }) =>
      $isCurrent
        ? theme.colors.accentLight
        : theme.colors.border};
`;

export const ExperienceCardContainer = styled.article`
  display: flex;
  flex-direction: column;

  min-width: 0;

  padding: ${({ theme }) => theme.spacing.lg};

  background-color: ${({ theme }) =>
    theme.colors.background};

  border: 1px solid ${({ theme }) =>
    theme.colors.border};

  border-radius: ${({ theme }) =>
    theme.borderRadius.xl};

  transition:
    border-color 180ms ease,
    box-shadow 180ms ease;

  @media ${breakpoints.media_screens.portrait_tablet} {
    padding: ${({ theme }) => theme.spacing.xl};
  }

  @media (hover: hover) {
    &:hover {
      border-color: ${({ theme }) =>
        theme.colors.borderStrong};

      box-shadow: ${({ theme }) =>
        theme.shadows.md};
    }
  }
`;

export const ExperienceCardHeader = styled.div`
  display: flex;
  align-items: center;

  gap: ${({ theme }) => theme.spacing.md};

  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

export const CompanyLogo = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;

  width: 56px;
  height: 56px;

  flex-shrink: 0;

  overflow: hidden;

  color: ${({ theme }) => theme.colors.accent};

  background-color: ${({ theme }) =>
    theme.colors.surface};

  border: 1px solid ${({ theme }) =>
    theme.colors.border};

  border-radius: ${({ theme }) =>
    theme.borderRadius.lg};

  svg {
    width: 26px;
    height: 26px;
  }
`;

export const CompanyDetails = styled.div`
  display: flex;
  flex-direction: column;

  min-width: 0;

  gap: ${({ theme }) => theme.spacing.xs};
`;

export const ExperienceTitle = styled.h3`
  margin: 0;

  color: ${({ theme }) => theme.colors.textPrimary};

  font-size: ${({ theme }) => theme.typography.h4};

  font-weight: ${({ theme }) =>
    theme.typography.weight.semibold};

  line-height: ${({ theme }) =>
    theme.typography.lineHeight.heading};

  overflow-wrap: anywhere;
`;

export const CompanyName = styled.a`
  display: inline-flex;
  align-items: center;
  align-self: flex-start;

  gap: ${({ theme }) => theme.spacing.xs};

  color: ${({ theme }) => theme.colors.textSecondary};

  font-size: ${({ theme }) => theme.typography.body};

  font-weight: ${({ theme }) =>
    theme.typography.weight.medium};

  text-decoration: none;

  transition: color 180ms ease;

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
  }

  svg {
    width: 14px;
    height: 14px;

    flex-shrink: 0;
  }
`;

export const ExperienceMetadata = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;

  gap: ${({ theme }) => theme.spacing.md};

  padding-bottom: ${({ theme }) => theme.spacing.lg};

  margin-bottom: ${({ theme }) => theme.spacing.lg};

  border-bottom: 1px solid ${({ theme }) =>
    theme.colors.border};
`;

export const MetadataItem = styled.span`
  display: inline-flex;
  align-items: center;

  gap: ${({ theme }) => theme.spacing.sm};

  color: ${({ theme }) => theme.colors.textMuted};

  font-size: ${({ theme }) => theme.typography.small};

  svg {
    width: 16px;
    height: 16px;

    flex-shrink: 0;
  }
`;

export const ExperienceSummary = styled.p`
  margin: 0 0 ${({ theme }) => theme.spacing.lg};

  color: ${({ theme }) => theme.colors.textSecondary};

  font-size: ${({ theme }) => theme.typography.body};

  line-height: ${({ theme }) =>
    theme.typography.lineHeight.relaxed};
`;

export const AccomplishmentsHeading = styled.h4`
  margin: 0 0 ${({ theme }) => theme.spacing.md};

  color: ${({ theme }) => theme.colors.textPrimary};

  font-size: ${({ theme }) => theme.typography.h5};

  font-weight: ${({ theme }) =>
    theme.typography.weight.semibold};
`;

export const AccomplishmentsList = styled.ul`
  display: flex;
  flex-direction: column;

  gap: ${({ theme }) => theme.spacing.md};

  margin: 0 0 ${({ theme }) => theme.spacing.xl};
  padding: 0;

  list-style: none;
`;

export const AccomplishmentItem = styled.li`
  display: flex;
  align-items: flex-start;

  gap: ${({ theme }) => theme.spacing.sm};

  color: ${({ theme }) => theme.colors.textSecondary};

  font-size: ${({ theme }) => theme.typography.small};

  line-height: ${({ theme }) =>
    theme.typography.lineHeight.relaxed};

  svg {
    width: 16px;
    height: 16px;

    flex-shrink: 0;

    margin-top: 4px;

    color: ${({ theme }) => theme.colors.accent};
  }
`;

export const ExperienceTags = styled.ul`
  display: flex;
  flex-wrap: wrap;

  gap: ${({ theme }) => theme.spacing.sm};

  margin: 0;
  padding: 0;

  list-style: none;
`;

export const ExperienceTag = styled.li`
  padding: 6px 10px;

  color: ${({ theme }) => theme.colors.textSecondary};

  background-color: ${({ theme }) =>
    theme.colors.surface};

  border: 1px solid ${({ theme }) =>
    theme.colors.border};

  border-radius: ${({ theme }) =>
    theme.borderRadius.md};

  font-size: ${({ theme }) => theme.typography.caption};
`;

export const ExperienceCardFooter = styled.div`
  margin-top: ${({ theme }) => theme.spacing.lg};

  padding-top: ${({ theme }) => theme.spacing.md};

  border-top: 1px solid ${({ theme }) =>
    theme.colors.border};
`;

export const ExperienceLink = styled.a`
  display: inline-flex;
  align-items: center;

  gap: ${({ theme }) => theme.spacing.sm};

  min-height: 44px;

  color: ${({ theme }) => theme.colors.accent};

  font-size: ${({ theme }) => theme.typography.small};

  font-weight: ${({ theme }) =>
    theme.typography.weight.medium};

  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }

  svg {
    width: 16px;
    height: 16px;
  }
`;
