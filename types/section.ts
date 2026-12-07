
import type { Ref } from "react";
import type { SectionId } from "./navigation";

export interface SectionProps {
  id: SectionId;
  ref?: Ref<HTMLElement>;
}
