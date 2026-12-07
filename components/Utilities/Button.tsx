
import type {
  ComponentPropsWithRef,
  ReactNode,
  CSSProperties,
} from "react";
import classNames from "classnames";
import styled, { css } from "styled-components";
import { transitionAll } from "@/styles/transitions";

type ButtonSize = "lg" | "md" | "sm" | "xs";
type ButtonShape = "square" | "rounded";
type ButtonAlign = CSSProperties["textAlign"];

interface SharedButtonProps {
  className?: string;
  backgroundColor?: string;
  shape?: ButtonShape;
  size?: ButtonSize;
  align?: ButtonAlign;
  children?: ReactNode;
  ariaLabel?: string;
}

type NativeButtonProps = SharedButtonProps &
  Omit<ComponentPropsWithRef<"button">, keyof SharedButtonProps> & {
    as?: null | "button";
    href?: never;
  };

type AnchorButtonProps = SharedButtonProps &
  Omit<ComponentPropsWithRef<"a">, keyof SharedButtonProps> & {
    as: "a";
    href?: string;
  };

export type ButtonProps = NativeButtonProps | AnchorButtonProps;

interface StyledButtonProps {
  $backgroundColor: string;
  $shape: ButtonShape;
  $size: ButtonSize;
  $align: ButtonAlign;
}

// Centralized button dimensions.
const buttonSizes = {
  lg: { padding: "0.5em 1em", dimension: 3.5 },
  md: { padding: "0.4em 0.7em", dimension: 3 },
  sm: { padding: "0.25em 0.5em", dimension: 2.5 },
  xs: { padding: "0.15em 0.3em", dimension: 2 },
};

// Shared styles for buttons and anchors.
const sharedStyles = css<StyledButtonProps>`
  font-size: 0.8em;
  line-height: 2em;
  display: inline-block;
  font-weight: 400;
  user-select: none;
  cursor: pointer;
  transition: ${transitionAll};

  text-align: ${({ $align }) => $align};

  border-radius: ${({ $shape }) =>
    $shape === "square" ? "0" : "50%"};

  padding: ${({ $size }) => buttonSizes[$size].padding};

  background-color: ${({ $backgroundColor }) =>
    $backgroundColor};

  margin: 0.3em;
  border: none;
`;

const StyledButton = styled.button<StyledButtonProps>`
  ${sharedStyles}

  width: ${({ $size }) =>
    `${buttonSizes[$size].dimension}em`};

  height: ${({ $size }) =>
    `${buttonSizes[$size].dimension}em`};
`;

const StyledAnchor = styled.a<StyledButtonProps>`
  ${sharedStyles}

  width: ${({ $size }) =>
    `${buttonSizes[$size].dimension}rem`};

  height: ${({ $size }) =>
    `${buttonSizes[$size].dimension}rem`};
`;

function Button(props: ButtonProps) {
  // Render an anchor for external links.
  if (props.as === "a") {
    const {
      as: _as,
      className = "",
      backgroundColor = "transparent",
      shape = "square",
      size = "lg",
      align = "center",
      children = null,
      href = "#",
      ariaLabel = "",
      ...anchorProps
    } = props;

    return (
      <StyledAnchor
        {...anchorProps}
        className={classNames(className)}
        $backgroundColor={backgroundColor}
        $shape={shape}
        $size={size}
        $align={align}
        aria-label={ariaLabel || anchorProps["aria-label"]}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </StyledAnchor>
    );
  }

  // Render a standard HTML button.
  const {
    as: _as,
    className = "",
    backgroundColor = "transparent",
    shape = "square",
    size = "lg",
    align = "center",
    children = null,
    type = "button",
    ariaLabel = "",
    ...buttonProps
  } = props;

  return (
    <StyledButton
      {...buttonProps}
      className={classNames(className)}
      $backgroundColor={backgroundColor}
      $shape={shape}
      $size={size}
      $align={align}
      aria-label={ariaLabel || buttonProps["aria-label"]}
      type={type}
    >
      {children}
    </StyledButton>
  );
}

export default Button;
