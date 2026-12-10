
import type { ComponentPropsWithRef } from "react";

import {
  SectionHeadingContainer,
  SectionEyebrow,
  StyledSectionHeading,
  SectionDescription,
} from "./SectionHeading.styles";

export type SectionHeadingProps =
  ComponentPropsWithRef<"h2"> & {
    eyebrow?: string;
    description?: string;
  };

function SectionHeading({
  children,
  eyebrow,
  description,
  ...props
}: SectionHeadingProps) {
  return (
    <SectionHeadingContainer>
      {eyebrow && (
        <SectionEyebrow>{eyebrow}</SectionEyebrow>
      )}

      <StyledSectionHeading {...props}>
        {children}
      </StyledSectionHeading>

      {description && (
        <SectionDescription>
          {description}
        </SectionDescription>
      )}
    </SectionHeadingContainer>
  );
}

export default SectionHeading;
