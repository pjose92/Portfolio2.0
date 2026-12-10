
import styled from "styled-components";

export const SectionHeadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  width: 100%;
  margin-bottom: ${({ theme }) => theme.spacing["2xl"]};
`;

export const SectionEyebrow = styled.span`
  display: block;

  margin-bottom: ${({ theme }) => theme.spacing.md};

  color: ${({ theme }) => theme.colors.accent};

  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: ${({ theme }) => theme.typography.caption};
  font-weight: ${({ theme }) =>
    theme.typography.weight.semibold};

  letter-spacing: ${({ theme }) =>
    theme.typography.letterSpacing.wide};

  text-transform: uppercase;
`;

export const StyledSectionHeading = styled.h2`
  width: 100%;
  margin: 0;

  color: ${({ theme }) => theme.colors.textPrimary};

  font-size: ${({ theme }) => theme.typography.display};
  font-weight: ${({ theme }) =>
    theme.typography.weight.bold};

  line-height: ${({ theme }) =>
    theme.typography.lineHeight.heading};

  letter-spacing: ${({ theme }) =>
    theme.typography.letterSpacing.tight};
`;

export const SectionDescription = styled.p`
  max-width: ${({ theme }) => theme.layout.contentMaxWidth};

  margin: ${({ theme }) => theme.spacing.md} 0 0;

  color: ${({ theme }) => theme.colors.textSecondary};

  font-size: ${({ theme }) => theme.typography.lead};
  line-height: ${({ theme }) =>
    theme.typography.lineHeight.relaxed};
`;
