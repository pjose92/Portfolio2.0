
import styled from "styled-components";

export const SocialAnchor = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: 44px;
  height: 44px;

  flex-shrink: 0;

  color: ${({ theme }) =>
    theme.colors.textSecondary};

  background-color: ${({ theme }) =>
    theme.colors.background};

  border: 1px solid ${({ theme }) =>
    theme.colors.border};

  border-radius: ${({ theme }) =>
    theme.borderRadius.md};

  text-decoration: none;

  transition:
    color 180ms ease,
    background-color 180ms ease,
    border-color 180ms ease;

  &:hover {
    color: ${({ theme }) =>
      theme.colors.accent};

    background-color: ${({ theme }) =>
      theme.colors.accentLight};

    border-color: ${({ theme }) =>
      theme.colors.borderStrong};
  }

  svg {
    width: 20px;
    height: 20px;

    flex-shrink: 0;
  }
`;
