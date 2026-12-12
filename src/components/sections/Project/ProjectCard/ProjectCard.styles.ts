import styled from "styled-components";

export const ProjectArticle = styled.article`
  display: flex;
  flex-direction: column;

  min-width: 0;

  overflow: hidden;

  background-color: ${({ theme }) => theme.colors.background};

  border: 1px solid ${({ theme }) => theme.colors.border};

  border-radius: ${({ theme }) => theme.borderRadius.xl};

  transition: transform 180ms ease, border-color 180ms ease,
    box-shadow 180ms ease;

  @media (hover: hover) {
    &:hover {
      transform: translateY(-4px);

      border-color: ${({ theme }) => theme.colors.borderStrong};

      box-shadow: ${({ theme }) => theme.shadows.lg};
    }
  }
`;

export const ProjectPreview = styled.div`
  position: relative;

  width: 100%;
  aspect-ratio: 16 / 10;

  overflow: hidden;

  background-color: ${({ theme }) => theme.colors.surface};

  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  img {
    transition: transform 300ms ease;
  }

  @media (hover: hover) {
    ${ProjectArticle}:hover & img {
      transform: scale(1.025);
    }
  }
`;

export const ProjectPlaceholder = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  width: 100%;
  height: 100%;

  gap: ${({ theme }) => theme.spacing.md};

  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.surface},
    ${({ theme }) => theme.colors.accentLight}
  );
`;

export const PlaceholderIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;

  width: 72px;
  height: 72px;

  color: ${({ theme }) => theme.colors.accent};

  background-color: ${({ theme }) => theme.colors.background};

  border: 1px solid ${({ theme }) => theme.colors.border};

  border-radius: ${({ theme }) => theme.borderRadius["2xl"]};

  box-shadow: ${({ theme }) => theme.shadows.sm};

  svg {
    width: 36px;
    height: 36px;
  }
`;

export const PlaceholderLabel = styled.span`
  color: ${({ theme }) => theme.colors.textMuted};

  font-family: ${({ theme }) => theme.fonts.mono};

  font-size: ${({ theme }) => theme.typography.caption};

  letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};

  text-transform: uppercase;
`;

export const ProjectContent = styled.div`
  display: flex;
  flex-direction: column;

  flex: 1;
  min-width: 0;

  padding: ${({ theme }) => theme.spacing.lg};
`;

export const ProjectMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;

  gap: ${({ theme }) => theme.spacing.sm};

  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

export const ProjectCategoryLabel = styled.span`
  color: ${({ theme }) => theme.colors.accent};

  font-family: ${({ theme }) => theme.fonts.mono};

  font-size: ${({ theme }) => theme.typography.caption};

  font-weight: ${({ theme }) => theme.typography.weight.medium};

  letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};

  text-transform: uppercase;
`;

export const FeaturedLabel = styled.span`
  padding: 4px 8px;

  color: ${({ theme }) => theme.colors.textSecondary};

  background-color: ${({ theme }) => theme.colors.surface};

  border: 1px solid ${({ theme }) => theme.colors.border};

  border-radius: ${({ theme }) => theme.borderRadius.sm};

  font-size: ${({ theme }) => theme.typography.caption};
`;

export const ProjectTitle = styled.h3`
  margin: 0 0 ${({ theme }) => theme.spacing.sm};

  color: ${({ theme }) => theme.colors.textPrimary};

  font-size: ${({ theme }) => theme.typography.h4};

  font-weight: ${({ theme }) => theme.typography.weight.semibold};

  line-height: ${({ theme }) => theme.typography.lineHeight.heading};

  overflow-wrap: anywhere;
`;

export const ProfessionalProjectDetails = styled.div`
  display: flex;
  flex-direction: column;

  gap: ${({ theme }) => theme.spacing.xs};

  margin-bottom: ${({ theme }) => theme.spacing.md};

  padding: ${({ theme }) => theme.spacing.md};

  background-color: ${({ theme }) => theme.colors.surface};

  border: 1px solid ${({ theme }) => theme.colors.border};

  border-radius: ${({ theme }) => theme.borderRadius.md};
`;

export const ProfessionalProjectLabel = styled.span`
  color: ${({ theme }) => theme.colors.accent};

  font-family: ${({ theme }) => theme.fonts.mono};

  font-size: ${({ theme }) => theme.typography.caption};

  font-weight: ${({ theme }) => theme.typography.weight.medium};

  letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};

  text-transform: uppercase;
`;

export const ProfessionalProjectRole = styled.span`
  color: ${({ theme }) => theme.colors.textPrimary};

  font-size: ${({ theme }) => theme.typography.small};

  font-weight: ${({ theme }) => theme.typography.weight.semibold};

  line-height: ${({ theme }) => theme.typography.lineHeight.heading};
`;

export const ProfessionalProjectAttribution = styled.span`
  color: ${({ theme }) => theme.colors.textSecondary};

  font-size: ${({ theme }) => theme.typography.caption};

  line-height: ${({ theme }) => theme.typography.lineHeight.normal};

  overflow-wrap: anywhere;
`;

export const ProjectDescription = styled.p`
  margin: 0 0 ${({ theme }) => theme.spacing.lg};

  color: ${({ theme }) => theme.colors.textSecondary};

  font-size: ${({ theme }) => theme.typography.small};

  line-height: ${({ theme }) => theme.typography.lineHeight.relaxed};
`;

export const ProjectTags = styled.ul`
  display: flex;
  flex-wrap: wrap;

  gap: ${({ theme }) => theme.spacing.sm};

  margin: 0 0 ${({ theme }) => theme.spacing.lg};

  padding: 0;

  list-style: none;
`;

export const ProjectTag = styled.li`
  padding: 5px 10px;

  color: ${({ theme }) => theme.colors.textSecondary};

  background-color: ${({ theme }) => theme.colors.surface};

  border: 1px solid ${({ theme }) => theme.colors.border};

  border-radius: ${({ theme }) => theme.borderRadius.md};

  font-size: ${({ theme }) => theme.typography.caption};
`;

export const ProjectFooter = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;

  gap: ${({ theme }) => theme.spacing.lg};

  margin-top: auto;

  padding-top: ${({ theme }) => theme.spacing.md};

  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

export const ProjectLink = styled.a`
  display: inline-flex;
  align-items: center;

  gap: ${({ theme }) => theme.spacing.sm};

  min-height: 44px;

  color: ${({ theme }) => theme.colors.textPrimary};

  font-size: ${({ theme }) => theme.typography.small};

  font-weight: ${({ theme }) => theme.typography.weight.medium};

  text-decoration: none;

  transition: color 180ms ease;

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
  }

  svg {
    width: 17px;
    height: 17px;

    flex-shrink: 0;
  }
`;

export const ProjectPending = styled.span`
  display: inline-flex;
  align-items: center;

  gap: ${({ theme }) => theme.spacing.sm};

  min-height: 44px;

  color: ${({ theme }) => theme.colors.textMuted};

  font-size: ${({ theme }) => theme.typography.small};

  svg {
    width: 16px;
    height: 16px;

    flex-shrink: 0;
  }
`;
