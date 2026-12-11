export type ResumeCategory =
  | "Software Engineering"
  | "Solutions Engineering"
  | "Data Analytics"
  | "Finance";

export interface Resume {
  id: string;
  title: string;
  category: ResumeCategory;
  description: string;
  url: string;
}
