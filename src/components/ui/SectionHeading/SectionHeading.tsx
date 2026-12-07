import type { ComponentPropsWithRef } from "react";
import { StyledSectionHeading } from "./SectionHeading.styles";

export type SectionHeadingProps =
  ComponentPropsWithRef<"h2">;

function SectionHeading({
  children,
  ...props
}: SectionHeadingProps) {
  return (
    <StyledSectionHeading {...props}>
      {children}
    </StyledSectionHeading>
  );
}

export default SectionHeading;
