import React from "react";
import classNames from "classnames";
import styled, { css } from "styled-components";
import { transitionAll } from "@/styles/transitions";

// Centralized button dimensions.
const buttonSizes = {
  lg: { padding: "0.5em 1em", dimension: 3.5 },
  md: { padding: "0.4em 0.7em", dimension: 3 },
  sm: { padding: "0.25em 0.5em", dimension: 2.5 },
  xs: { padding: "0.15em 0.3em", dimension: 2 },
};

// Shared styles for buttons and anchor elements.
const sharedStyles = css`
  font-size: 0.8em;
  line-height: 2em;
  display: inline-block;
  font-weight: 400;
  user-select: none;
  cursor: pointer;
  transition: ${transitionAll};

  text-align: ${({ $align }) => $align};

  border-radius: ${({ $shape }) => ($shape === "square" ? "0" : "50%")};

  padding: ${({ $size }) => buttonSizes[$size]?.padding || "0.5em 1em"};

  background-color: ${({ $backgroundColor }) => $backgroundColor};

  margin: 0.3em;
  border: none;
`;

const StyledButton = styled.button`
  ${sharedStyles}

  width: ${({ $size }) =>
    buttonSizes[$size] ? `${buttonSizes[$size].dimension}em` : "auto"};

  height: ${({ $size }) => `${buttonSizes[$size]?.dimension || 3.5}em`};
`;

const StyledAnchor = styled.a`
  ${sharedStyles}

  width: ${({ $size }) =>
    buttonSizes[$size] ? `${buttonSizes[$size].dimension}rem` : "100%"};

  height: ${({ $size }) => `${buttonSizes[$size]?.dimension || 3.5}rem`};
`;

// React 19 compatible defaults and transient styling props.
const Button = React.forwardRef(function Button(
  {
    className = "",
    backgroundColor = "transparent",
    shape = "square",
    size = "lg",
    align = "center",
    children = null,
    type = "button",
    as = null,
    href = "#",
    ariaLabel = "",
    ...props
  },
  ref,
) {
  const sharedProps = {
    ...props,
    className: classNames(className),
    $backgroundColor: backgroundColor,
    $shape: shape,
    $size: size,
    $align: align,
    ref,
    "aria-label": ariaLabel || undefined,
  };

  // Render an anchor for external links.
  if (as === "a") {
    return (
      <StyledAnchor
        {...sharedProps}
        href={href}
        target="_blank"
        rel="noopener noreferrer">
        {children}
      </StyledAnchor>
    );
  }

  // Render a standard button for interactive actions.
  return (
    <StyledButton {...sharedProps} type={type}>
      {children}
    </StyledButton>
  );
});

export default Button;
