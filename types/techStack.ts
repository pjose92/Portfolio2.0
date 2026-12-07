
import type { IconType } from "react-icons";

export type TechCategory =
  | "Frontend"
  | "Backend"
  | "Data"
  | "Tools";

export interface Technology {
  id: string;
  name: string;
  category: TechCategory;
  icon: IconType;
}
