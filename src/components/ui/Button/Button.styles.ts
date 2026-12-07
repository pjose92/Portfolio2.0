import styled, { css } from "styled-components";
import { transitionAll } from "@/styles/transitions";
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
  font-size: 0.8em;
  line-height: 2em;
  display: inline-block;
  font-weight: 400;
  user-select: none;
  cursor: pointer;
  transition: ${transitionAll};

  text-align: ${({ $align }) => $align};

  border-radius: ${({ $shape, theme }) =>
    $shape === "square"
      ? theme.borderRadius.none
      : theme.borderRadius.circle};

  padding: ${({ $size }) => buttonSizes[$size].padding};

  background-color: ${({ $backgroundColor }) =>
    $backgroundColor};

  margin: 0.3em;
  border: none;

  &:focus-visible {
    outline: 2px solid ${({ theme }) =>
      theme.colors.hover_link};
    outline-offset: 4px;
  }
`;

export const StyledButton = styled.button<StyledButtonProps>`
  ${sharedStyles}

  width: ${({ $size }) =>
    `${buttonSizes[$size].dimension}em`};

  height: ${({ $size }) =>
    `${buttonSizes[$size].dimension}em`};

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const StyledAnchor = styled.a<StyledButtonProps>`
  ${sharedStyles}

  width: ${({ $size }) =>
    `${buttonSizes[$size].dimension}rem`};

  height: ${({ $size }) =>
    `${buttonSizes[$size].dimension}rem`};
`;
