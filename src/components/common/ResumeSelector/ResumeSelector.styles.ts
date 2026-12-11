import styled from "styled-components";

export const ResumeContainer = styled.details`
  position: relative;

  max-width: 100%;
`;

export const ResumeToggle = styled.summary`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  gap: ${({ theme }) => theme.spacing.sm};

  min-height: 48px;

  padding: 12px 20px;

  color: ${({ theme }) => theme.colors.textPrimary};

  background-color: ${({ theme }) =>
    theme.colors.background};

  border: 1px solid ${({ theme }) =>
    theme.colors.borderStrong};

  border-radius: ${({ theme }) =>
    theme.borderRadius.md};

  font-size: ${({ theme }) =>
    theme.typography.small};

  font-weight: ${({ theme }) =>
    theme.typography.weight.medium};

  line-height: 1.4;

  list-style: none;
  cursor: pointer;

  &::-webkit-details-marker {
    display: none;
  }

  &::marker {
    content: "";
  }

  &:hover {
    color: ${({ theme }) => theme.colors.accent};

    background-color: ${({ theme }) =>
      theme.colors.accentLight};

    border-color: ${({ theme }) =>
      theme.colors.accent};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) =>
      theme.colors.accent};

    outline-offset: 4px;
  }

  svg {
    width: 18px;
    height: 18px;

    flex-shrink: 0;
  }

  svg:last-child {
    transition: transform 180ms ease;
  }

  ${ResumeContainer}[open] & svg:last-child {
    transform: rotate(180deg);
  }
`;

export const ResumeMenu = styled.ul`
  display: flex;
  flex-direction: column;

  width: 320px;

  max-width: calc(100vw - 64px);

  gap: ${({ theme }) => theme.spacing.xs};

  margin: ${({ theme }) => theme.spacing.sm} 0 0;

  padding: ${({ theme }) => theme.spacing.sm};

  background-color: ${({ theme }) =>
    theme.colors.background};

  border: 1px solid ${({ theme }) =>
    theme.colors.border};

  border-radius: ${({ theme }) =>
    theme.borderRadius.lg};

  box-shadow: ${({ theme }) => theme.shadows.md};

  list-style: none;
`;

export const ResumeItem = styled.li`
  min-width: 0;
`;

export const ResumeLink = styled.a`
  display: flex;
  align-items: center;

  gap: ${({ theme }) => theme.spacing.md};

  min-width: 0;
  min-height: 64px;

  padding: ${({ theme }) => theme.spacing.md};

  color: ${({ theme }) =>
    theme.colors.textPrimary};

  border-radius: ${({ theme }) =>
    theme.borderRadius.md};

  text-decoration: none;

  transition: background-color 180ms ease;

  &:hover {
    background-color: ${({ theme }) =>
      theme.colors.surface};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) =>
      theme.colors.accent};

    outline-offset: -2px;
  }

  & > svg {
    width: 16px;
    height: 16px;

    flex-shrink: 0;

    color: ${({ theme }) =>
      theme.colors.textMuted};
  }
`;

export const ResumeIcon = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;

  width: 40px;
  height: 40px;

  flex-shrink: 0;

  color: ${({ theme }) => theme.colors.accent};

  background-color: ${({ theme }) =>
    theme.colors.accentLight};

  border-radius: ${({ theme }) =>
    theme.borderRadius.md};

  svg {
    width: 20px;
    height: 20px;
  }
`;

export const ResumeContent = styled.span`
  display: flex;
  flex-direction: column;

  flex: 1;
  min-width: 0;

  gap: ${({ theme }) => theme.spacing.xs};
`;

export const ResumeTitle = styled.span`
  color: ${({ theme }) =>
    theme.colors.textPrimary};

  font-size: ${({ theme }) =>
    theme.typography.small};

  font-weight: ${({ theme }) =>
    theme.typography.weight.semibold};
`;

export const ResumeDescription = styled.span`
  color: ${({ theme }) =>
    theme.colors.textSecondary};

  font-size: ${({ theme }) =>
    theme.typography.caption};

  line-height: ${({ theme }) =>
    theme.typography.lineHeight.normal};
`;
