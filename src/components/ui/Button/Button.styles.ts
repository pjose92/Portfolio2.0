
import styled, { css } from "styled-components";

import type {
  ButtonSize,
  StyledButtonProps,
} from "./Button.types";

const buttonSizes = {
  lg: { padding: "0.5em 1em", dimension: 3.5 },
  md: { padding: "0.4em 0.7em", dimension: 3 },
  sm: { padding: "0.25em 0.5em", dimension: 2.5 },
  xs: { padding: "0.15em 0.3em", dimension: 2 },
} satisfies Record<
  ButtonSize,
  { padding: string; dimension: number }
>;

const sharedStyles = css<StyledButtonProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: ${({ $size }) =>
    `${buttonSizes[$size].dimension}rem`};

  height: ${({ $size }) =>
    `${buttonSizes[$size].dimension}rem`};

  flex-shrink: 0;

  padding: ${({ $size }) =>
    buttonSizes[$size].padding};

  margin: 0;

  border: none;

  border-radius: ${({ $shape, theme }) =>
    $shape === "square"
      ? theme.borderRadius.none
      : theme.borderRadius.circle};

  background-color: ${({ $backgroundColor }) =>
    $backgroundColor};

  font-size: ${({ theme }) =>
    theme.typography.small};

  font-weight: ${({ theme }) =>
    theme.typography.weight.medium};

  line-height: 1;

  text-align: ${({ $align }) => $align};

  text-decoration: none;

  user-select: none;
  cursor: pointer;

  transition:
    background-color 180ms ease,
    color 180ms ease,
    opacity 180ms ease,
    transform 180ms ease,
    box-shadow 180ms ease;

  &:focus-visible {
    outline: 2px solid ${({ theme }) =>
      theme.colors.accent};

    outline-offset: 4px;
  }
`;

export const StyledButton = styled.button<StyledButtonProps>`
  ${sharedStyles}

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const StyledAnchor = styled.a<StyledButtonProps>`
  ${sharedStyles}
`;
