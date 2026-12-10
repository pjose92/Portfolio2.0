export type SectionId =
  | "home"
  | "about"
  | "experience"
  | "finance"
  | "projects"
  | "contact";

export interface NavigationLink {
  id: string;
  name: string;
  url: string;
  element: SectionId;
}