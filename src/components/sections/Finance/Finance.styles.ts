import styled from "styled-components";

import Section from "@/components/ui/Section";
import breakpoints from "@/styles/breakpoints";

export const FinanceContainer = styled(Section)`
  width: 100%;

  padding-block: ${({ theme }) => theme.layout.sectionSpacing.mobile};

  @media ${breakpoints.media_screens.landscape_tablet} {
    padding-block: ${({ theme }) => theme.layout.sectionSpacing.desktop};
  }
`;

export const FinanceIntroduction = styled.p`
  max-width: ${({ theme }) => theme.layout.contentMaxWidth};

  margin: 0 0 ${({ theme }) => theme.spacing.lg};

  color: ${({ theme }) => theme.colors.textSecondary};

  font-size: ${({ theme }) => theme.typography.body};

  line-height: ${({ theme }) => theme.typography.lineHeight.relaxed};
`;

export const CareerInterests = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing["2xl"]};
`;

export const CareerInterestsLabel = styled.p`
  margin: 0 0 ${({ theme }) => theme.spacing.md};

  color: ${({ theme }) => theme.colors.textMuted};

  font-family: ${({ theme }) => theme.fonts.mono};

  font-size: ${({ theme }) => theme.typography.caption};

  font-weight: ${({ theme }) => theme.typography.weight.semibold};

  letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};

  text-transform: uppercase;
`;

export const CareerInterestList = styled.ul`
  display: flex;
  flex-wrap: wrap;

  gap: ${({ theme }) => theme.spacing.sm};

  margin: 0;
  padding: 0;

  list-style: none;
`;

export const CareerInterest = styled.li`
  padding: 8px 14px;

  color: ${({ theme }) => theme.colors.accent};

  background-color: ${({ theme }) => theme.colors.accentLight};

  border: 1px solid ${({ theme }) => theme.colors.border};

  border-radius: ${({ theme }) => theme.borderRadius.md};

  font-size: ${({ theme }) => theme.typography.small};

  font-weight: ${({ theme }) => theme.typography.weight.medium};
`;

export const EducationCard = styled.article`
  display: flex;
  flex-wrap: wrap;
  align-items: center;

  gap: ${({ theme }) => theme.spacing.lg};
  padding: ${({ theme }) => theme.spacing.lg};

  background-color: ${({ theme }) => theme.colors.surface};

  border: 1px solid ${({ theme }) => theme.colors.border};

  border-radius: ${({ theme }) => theme.borderRadius.xl};
`;

export const EducationIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;

  width: 64px;
  height: 64px;
  flex-shrink: 0;

  color: ${({ theme }) => theme.colors.accent};

  background-color: ${({ theme }) => theme.colors.accentLight};

  border-radius: ${({ theme }) => theme.borderRadius.lg};

  svg {
    width: 30px;
    height: 30px;
  }
`;

export const EducationContent = styled.div`
  display: flex;
  flex-direction: column;

  flex: 1 1 200px;
  min-width: 0;

  gap: ${({ theme }) => theme.spacing.xs};
`;

export const EducationDegree = styled.h3`
  margin: 0;

  font-size: ${({ theme }) => theme.typography.h4};

  font-weight: ${({ theme }) => theme.typography.weight.semibold};
`;

export const EducationInstitution = styled.p`
  margin: 0;

  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const EducationStatus = styled.p`
  margin: 0;

  color: ${({ theme }) => theme.colors.textMuted};

  font-size: ${({ theme }) => theme.typography.small};
`;

export const FinanceSubheading = styled.h3`
  margin: ${({ theme }) => theme.spacing["3xl"]} 0
    ${({ theme }) => theme.spacing.lg};

  font-size: ${({ theme }) => theme.typography.h2};

  font-weight: ${({ theme }) => theme.typography.weight.semibold};
`;

export const FinanceFocusGrid = styled.div`
  display: grid;

  grid-template-columns: minmax(0, 1fr);

  gap: ${({ theme }) => theme.spacing.md};

  @media ${breakpoints.media_screens.portrait_tablet} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const FinanceFocusCard = styled.article`
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  padding: ${({ theme }) => theme.spacing.lg};

  background-color: ${({ theme }) => theme.colors.surface};

  border: 1px solid ${({ theme }) => theme.colors.border};

  border-radius: ${({ theme }) => theme.borderRadius.xl};

  transition: border-color 180ms ease, box-shadow 180ms ease,
    transform 180ms ease;

  @media (hover: hover) {
    &:hover {
      transform: translateY(-3px);

      border-color: ${({ theme }) => theme.colors.borderStrong};

      box-shadow: ${({ theme }) => theme.shadows.md};
    }
  }
`;

export const FinanceFocusIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;

  width: 48px;
  height: 48px;

  margin-bottom: ${({ theme }) => theme.spacing.lg};

  color: ${({ theme }) => theme.colors.accent};

  background-color: ${({ theme }) => theme.colors.accentLight};

  border-radius: ${({ theme }) => theme.borderRadius.lg};

  svg {
    width: 24px;
    height: 24px;
  }
`;

export const FinanceFocusTitle = styled.h4`
  margin: 0 0 ${({ theme }) => theme.spacing.sm};

  font-size: ${({ theme }) => theme.typography.h4};

  font-weight: ${({ theme }) => theme.typography.weight.semibold};
`;

export const FinanceFocusDescription = styled.p`
  margin: 0;

  color: ${({ theme }) => theme.colors.textSecondary};

  font-size: ${({ theme }) => theme.typography.small};

  line-height: ${({ theme }) => theme.typography.lineHeight.relaxed};
`;

export const FinanceToolkit = styled.ul`
  display: flex;
  flex-wrap: wrap;

  gap: ${({ theme }) => theme.spacing.sm};

  margin: 0;
  padding: 0;

  list-style: none;
`;

export const FinanceTool = styled.li`
  padding: 8px 14px;

  color: ${({ theme }) => theme.colors.textSecondary};

  background-color: ${({ theme }) => theme.colors.surface};

  border: 1px solid ${({ theme }) => theme.colors.border};

  border-radius: ${({ theme }) => theme.borderRadius.md};

  font-size: ${({ theme }) => theme.typography.small};
`;

export const FinanceProjectGrid = styled.div`
  display: grid;

  grid-template-columns: repeat(auto-fit, minmax(min(100%, 360px), 1fr));

  gap: ${({ theme }) => theme.spacing.lg};
`;

export const FinanceProjectCard = styled.article`
  display: flex;
  flex-direction: column;

  min-width: 0;

  padding: ${({ theme }) => theme.spacing.lg};

  background-color: ${({ theme }) => theme.colors.background};

  border: 1px solid ${({ theme }) => theme.colors.border};

  border-radius: ${({ theme }) => theme.borderRadius.xl};

  transition: border-color 180ms ease, box-shadow 180ms ease;

  @media (hover: hover) {
    &:hover {
      border-color: ${({ theme }) => theme.colors.borderStrong};

      box-shadow: ${({ theme }) => theme.shadows.md};
    }
  }
`;

export const FinanceProjectHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;

  gap: ${({ theme }) => theme.spacing.md};

  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

export const FinanceProjectTicker = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-width: 64px;
  height: 48px;

  padding-inline: ${({ theme }) => theme.spacing.sm};

  color: ${({ theme }) => theme.colors.textPrimary};

  background-color: ${({ theme }) => theme.colors.surface};

  border-radius: ${({ theme }) => theme.borderRadius.lg};

  font-family: ${({ theme }) => theme.fonts.mono};

  font-size: ${({ theme }) => theme.typography.small};

  font-weight: ${({ theme }) => theme.typography.weight.semibold};
`;

export const FinanceProjectCompany = styled.p`
  margin: 0;

  font-weight: ${({ theme }) => theme.typography.weight.semibold};
`;

export const FinanceProjectTitle = styled.h4`
  margin: 0 0 ${({ theme }) => theme.spacing.sm};

  font-size: ${({ theme }) => theme.typography.h3};
`;

export const FinanceProjectDescription = styled.p`
  margin: 0 0 ${({ theme }) => theme.spacing.lg};

  color: ${({ theme }) => theme.colors.textSecondary};

  line-height: ${({ theme }) => theme.typography.lineHeight.relaxed};
`;

export const FinanceProjectTags = styled.ul`
  display: flex;
  flex-wrap: wrap;

  gap: ${({ theme }) => theme.spacing.sm};

  margin: 0 0 ${({ theme }) => theme.spacing.lg};
  padding: 0;

  list-style: none;
`;

export const FinanceProjectTag = styled.li`
  padding: 5px 10px;

  color: ${({ theme }) => theme.colors.accent};

  background-color: ${({ theme }) => theme.colors.accentLight};

  border-radius: ${({ theme }) => theme.borderRadius.md};

  font-size: ${({ theme }) => theme.typography.caption};
`;

export const FinanceProjectFooter = styled.div`
  margin-top: auto;

  padding-top: ${({ theme }) => theme.spacing.md};

  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

export const FinanceProjectLink = styled.a`
  display: inline-flex;
  align-items: center;

  gap: ${({ theme }) => theme.spacing.sm};

  min-height: 44px;

  color: ${({ theme }) => theme.colors.accent};

  font-size: ${({ theme }) => theme.typography.small};

  font-weight: ${({ theme }) => theme.typography.weight.medium};

  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

export const FinanceProjectPending = styled.span`
  display: inline-flex;
  align-items: center;

  gap: ${({ theme }) => theme.spacing.sm};

  color: ${({ theme }) => theme.colors.textMuted};

  font-size: ${({ theme }) => theme.typography.small};
`;
