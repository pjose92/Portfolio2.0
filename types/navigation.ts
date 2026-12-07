
export type SectionId =
  | "home"
  | "about"
  | "experience"
  | "projects"
  | "contact";

export interface NavigationLink {
  id: string;
  name: string;
  url: string;
  element: SectionId;
}
