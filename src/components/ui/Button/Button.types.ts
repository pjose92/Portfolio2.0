import type {
  ComponentPropsWithRef,
  ReactNode,
  CSSProperties,
} from "react";

export type ButtonSize = "lg" | "md" | "sm" | "xs";

export type ButtonShape = "square" | "rounded";

export type ButtonAlign = CSSProperties["textAlign"];

interface SharedButtonProps {
  className?: string;
  backgroundColor?: string;
  shape?: ButtonShape;
  size?: ButtonSize;
  align?: ButtonAlign;
  children?: ReactNode;
  ariaLabel?: string;
}

export type NativeButtonProps = SharedButtonProps &
  Omit<
    ComponentPropsWithRef<"button">,
    keyof SharedButtonProps
  > & {
    as?: null | "button";
    href?: never;
  };

export type AnchorButtonProps = SharedButtonProps &
  Omit<
    ComponentPropsWithRef<"a">,
    keyof SharedButtonProps
  > & {
    as: "a";
    href: string;
  };

export type ButtonProps =
  | NativeButtonProps
  | AnchorButtonProps;

export interface StyledButtonProps {
  $backgroundColor: string;
  $shape: ButtonShape;
  $size: ButtonSize;
  $align: ButtonAlign;
}
