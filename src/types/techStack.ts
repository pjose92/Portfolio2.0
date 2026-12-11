import type { IconType } from "react-icons";

export const TECH_CATEGORIES = [
  "Frontend Engineering",
  "Backend & Integration",
  "Data & Analytics",
  "Testing & Quality",
  "DevOps & Cloud",
  "Professional Tools",
] as const;

// Derive the category union from the category definitions.
export type TechCategory =
  (typeof TECH_CATEGORIES)[number];

export interface Technology {
  id: string;
  name: string;
  category: TechCategory;
  icon: IconType;
}