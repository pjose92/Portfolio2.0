
import styled from "styled-components";

export const AsideSocialContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-wrap: wrap;

  gap: ${({ theme }) => theme.spacing.md};

  width: 100%;

  padding-top: ${({ theme }) =>
    theme.spacing.lg};

  border-top: 1px solid ${({ theme }) =>
    theme.colors.border};
`;
