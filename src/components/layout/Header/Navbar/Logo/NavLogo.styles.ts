
import styled from "styled-components";

export const NavLogoContainer = styled.div`
  display: flex;
  align-items: center;
  flex-shrink: 0;

  a {
    display: inline-flex;
    align-items: baseline;

    font-family: ${({ theme }) => theme.fonts.title};
    font-size: 1.875rem;
    font-weight: ${({ theme }) => theme.typography.weight.bold};
    letter-spacing: -0.06em;
    line-height: 1;

    color: ${({ theme }) => theme.colors.textPrimary};

    transition: color 180ms ease;

    &:hover {
      color: ${({ theme }) => theme.colors.accent};
    }
  }

  .logo-accent {
    color: ${({ theme }) => theme.colors.accent};
  }
`;
