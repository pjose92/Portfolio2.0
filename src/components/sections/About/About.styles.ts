
import styled from "styled-components";
import Section from "@/components/ui/Section";
import breakpoints from "@/styles/breakpoints";

export const AboutContainer = styled(Section)`
  width: 100%;

  padding-block: ${({ theme }) =>
    theme.layout.sectionSpacing.mobile};

  @media ${breakpoints.media_screens.landscape_tablet} {
    padding-block: ${({ theme }) =>
      theme.layout.sectionSpacing.desktop};
  }
`;

export const AboutIntroduction = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};

  max-width: ${({ theme }) =>
    theme.layout.contentMaxWidth};

  margin-bottom: ${({ theme }) =>
    theme.spacing["2xl"]};

  p {
    margin: 0;

    color: ${({ theme }) =>
      theme.colors.textSecondary};

    font-size: ${({ theme }) =>
      theme.typography.body};

    line-height: ${({ theme }) =>
      theme.typography.lineHeight.relaxed};
  }
`;

export const CompetencyGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);

  gap: ${({ theme }) => theme.spacing.md};

  @media ${breakpoints.media_screens.portrait_tablet} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const CompetencyCard = styled.article`
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  padding: ${({ theme }) => theme.spacing.lg};

  background-color: ${({ theme }) =>
    theme.colors.surface};

  border: 1px solid ${({ theme }) =>
    theme.colors.border};

  border-radius: ${({ theme }) =>
    theme.borderRadius.xl};

  transition:
    border-color 180ms ease,
    box-shadow 180ms ease,
    transform 180ms ease;

  @media (hover: hover) {
    &:hover {
      transform: translateY(-3px);

      border-color: ${({ theme }) =>
        theme.colors.borderStrong};

      box-shadow: ${({ theme }) =>
        theme.shadows.md};
    }
  }
`;

export const CompetencyIcon = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: 48px;
  height: 48px;

  margin-bottom: ${({ theme }) =>
    theme.spacing.lg};

  background-color: ${({ theme }) =>
    theme.colors.accentLight};

  color: ${({ theme }) =>
    theme.colors.accent};

  border-radius: ${({ theme }) =>
    theme.borderRadius.lg};

  svg {
    width: 24px;
    height: 24px;
  }
`;

export const CompetencyTitle = styled.h3`
  margin: 0 0 ${({ theme }) => theme.spacing.sm};

  font-size: ${({ theme }) =>
    theme.typography.h4};

  font-weight: ${({ theme }) =>
    theme.typography.weight.semibold};
`;

export const CompetencyDescription = styled.p`
  margin: 0;

  color: ${({ theme }) =>
    theme.colors.textSecondary};

  font-size: ${({ theme }) =>
    theme.typography.small};

  line-height: ${({ theme }) =>
    theme.typography.lineHeight.relaxed};
`;

export const AboutTechnologies = styled.div`
  margin-top: ${({ theme }) =>
    theme.spacing["3xl"]};
`;

export const TechnologiesHeading = styled.h3`
  margin: 0 0 ${({ theme }) => theme.spacing.sm};

  font-size: ${({ theme }) =>
    theme.typography.h2};
`;

export const TechnologiesDescription = styled.p`
  margin: 0 0 ${({ theme }) => theme.spacing.xl};

  color: ${({ theme }) =>
    theme.colors.textSecondary};
`;

export const TechGroupGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);

  gap: ${({ theme }) => theme.spacing.lg};

  @media ${breakpoints.media_screens.portrait_tablet} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const TechGroup = styled.div`
  min-width: 0;

  padding: ${({ theme }) => theme.spacing.lg};

  border: 1px solid ${({ theme }) =>
    theme.colors.border};

  border-radius: ${({ theme }) =>
    theme.borderRadius.lg};

  background-color: ${({ theme }) =>
    theme.colors.background};
`;

export const TechGroupTitle = styled.h4`
  margin: 0 0 ${({ theme }) => theme.spacing.md};

  font-size: ${({ theme }) =>
    theme.typography.h5};

  font-weight: ${({ theme }) =>
    theme.typography.weight.semibold};

  color: ${({ theme }) =>
    theme.colors.textPrimary};
`;

export const AboutListContainer = styled.ul`
  display: flex;
  flex-wrap: wrap;

  gap: ${({ theme }) => theme.spacing.sm};

  padding: 0;
  margin: 0;

  list-style: none;
`;

export const AboutListItem = styled.li`
  display: inline-flex;
  align-items: center;

  gap: ${({ theme }) => theme.spacing.sm};

  max-width: 100%;
  padding: 8px 12px;

  background-color: ${({ theme }) =>
    theme.colors.surface};

  color: ${({ theme }) =>
    theme.colors.textSecondary};

  border: 1px solid ${({ theme }) =>
    theme.colors.border};

  border-radius: ${({ theme }) =>
    theme.borderRadius.md};

  font-size: ${({ theme }) =>
    theme.typography.small};

  span {
    overflow-wrap: anywhere;
  }

  svg {
    width: 18px;
    height: 18px;
    flex-shrink: 0;

    color: ${({ theme }) =>
      theme.colors.textPrimary};
  }
`;
