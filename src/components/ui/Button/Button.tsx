import {
  StyledAnchor,
  StyledButton,
} from "./Button.styles";

import type { ButtonProps } from "./Button.types";

function Button(props: ButtonProps) {
  if (props.as === "a") {
    const {
      as: _as,
      className = "",
      backgroundColor = "transparent",
      shape = "square",
      size = "lg",
      align = "center",
      children = null,
      href,
      ariaLabel,
      target = "_blank",
      rel,
      ...anchorProps
    } = props;

    const safeRel =
      target === "_blank"
        ? Array.from(
            new Set([
              ...(rel ?? "").split(/\s+/).filter(Boolean),
              "noopener",
              "noreferrer",
            ])
          ).join(" ")
        : rel;

    return (
      <StyledAnchor
        {...anchorProps}
        className={className}
        $backgroundColor={backgroundColor}
        $shape={shape}
        $size={size}
        $align={align}
        aria-label={ariaLabel || anchorProps["aria-label"]}
        href={href}
        target={target}
        rel={safeRel}
      >
        {children}
      </StyledAnchor>
    );
  }

  const {
    as: _as,
    className = "",
    backgroundColor = "transparent",
    shape = "square",
    size = "lg",
    align = "center",
    children = null,
    type = "button",
    ariaLabel,
    ...buttonProps
  } = props;

  return (
    <StyledButton
      {...buttonProps}
      className={className}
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

export type { ButtonProps } from "./Button.types";

export default Button;
