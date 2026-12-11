
import styled from "styled-components";

import Section from "@/components/ui/Section";
import breakpoints from "@/styles/breakpoints";

export const ProjectSection = styled(Section)`
  width: 100%;

  padding-block: ${({ theme }) =>
    theme.layout.sectionSpacing.mobile};

  @media ${breakpoints.media_screens.landscape_tablet} {
    padding-block: ${({ theme }) =>
      theme.layout.sectionSpacing.desktop};
  }
`;

export const ProjectContainer = styled.div`
  display: grid;

  grid-template-columns: minmax(0, 1fr);

  gap: ${({ theme }) => theme.spacing.lg};

  align-items: start;

  @media ${breakpoints.media_screens.landscape_tablet} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const TabContainer = styled.div`
  display: flex;
  flex-wrap: wrap;

  gap: ${({ theme }) => theme.spacing.sm};

  margin-bottom: ${({ theme }) =>
    theme.spacing.lg};
`;

export const TabButton = styled.button<{
  $active: boolean;
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-height: 44px;

  padding: 10px 18px;

  background-color: ${({ theme, $active }) =>
    $active
      ? theme.colors.textPrimary
      : theme.colors.surface};

  color: ${({ theme, $active }) =>
    $active
      ? theme.colors.white
      : theme.colors.textSecondary};

  border: 1px solid
    ${({ theme, $active }) =>
      $active
        ? theme.colors.textPrimary
        : theme.colors.border};

  border-radius: ${({ theme }) =>
    theme.borderRadius.md};

  font-family: inherit;

  font-size: ${({ theme }) =>
    theme.typography.small};

  font-weight: ${({ theme }) =>
    theme.typography.weight.medium};

  cursor: pointer;

  transition:
    background-color 180ms ease,
    border-color 180ms ease,
    color 180ms ease;

  &:hover {
    background-color: ${({ theme, $active }) =>
      $active
        ? theme.colors.textPrimary
        : theme.colors.surfaceHover};

    border-color: ${({ theme, $active }) =>
      $active
        ? theme.colors.textPrimary
        : theme.colors.borderStrong};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) =>
      theme.colors.accent};

    outline-offset: 4px;
  }
`;

export const ProjectResults = styled.p`
  margin: 0 0 ${({ theme }) => theme.spacing.lg};

  color: ${({ theme }) =>
    theme.colors.textMuted};

  font-size: ${({ theme }) =>
    theme.typography.small};
`;

export const ComingSoonMessage = styled.p`
  grid-column: 1 / -1;

  padding: ${({ theme }) => theme.spacing["2xl"]};

  margin: 0;

  color: ${({ theme }) =>
    theme.colors.textSecondary};

  background-color: ${({ theme }) =>
    theme.colors.surface};

  border: 1px dashed ${({ theme }) =>
    theme.colors.borderStrong};

  border-radius: ${({ theme }) =>
    theme.borderRadius.lg};

  text-align: center;
`;
