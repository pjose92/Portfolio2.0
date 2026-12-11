import styled from "styled-components";

export const CaseStudyContainer = styled.details`
  margin-bottom: ${({ theme }) => theme.spacing.lg};

  background-color: ${({ theme }) =>
    theme.colors.surface};

  border: 1px solid ${({ theme }) =>
    theme.colors.border};

  border-radius: ${({ theme }) =>
    theme.borderRadius.md};
`;

export const CaseStudyToggle = styled.summary`
  display: flex;
  align-items: center;
  justify-content: space-between;

  gap: ${({ theme }) => theme.spacing.sm};

  min-height: 48px;

  padding: ${({ theme }) => theme.spacing.md};

  color: ${({ theme }) => theme.colors.accent};

  font-size: ${({ theme }) =>
    theme.typography.small};

  font-weight: ${({ theme }) =>
    theme.typography.weight.semibold};

  border-radius: ${({ theme }) =>
    theme.borderRadius.md};

  list-style: none;
  cursor: pointer;

  &::-webkit-details-marker {
    display: none;
  }

  &::marker {
    content: "";
  }

  &:hover {
    background-color: ${({ theme }) =>
      theme.colors.accentLight};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) =>
      theme.colors.accent};

    outline-offset: -3px;
  }

  svg {
    width: 18px;
    height: 18px;

    flex-shrink: 0;

    transition: transform 180ms ease;
  }

  ${CaseStudyContainer}[open] & svg {
    transform: rotate(180deg);
  }
`;

export const CaseStudyContent = styled.div`
  display: flex;
  flex-direction: column;

  gap: ${({ theme }) => theme.spacing.lg};

  padding: ${({ theme }) => theme.spacing.md};

  border-top: 1px solid ${({ theme }) =>
    theme.colors.border};
`;

export const CaseStudyItem = styled.div`
  display: flex;
  flex-direction: column;

  gap: ${({ theme }) => theme.spacing.xs};
`;

export const CaseStudyHeading = styled.h4`
  margin: 0;

  color: ${({ theme }) =>
    theme.colors.textPrimary};

  font-size: ${({ theme }) =>
    theme.typography.small};

  font-weight: ${({ theme }) =>
    theme.typography.weight.semibold};
`;

export const CaseStudyDescription = styled.p`
  margin: 0;

  color: ${({ theme }) =>
    theme.colors.textSecondary};

  font-size: ${({ theme }) =>
    theme.typography.small};

  line-height: ${({ theme }) =>
    theme.typography.lineHeight.relaxed};
`;
