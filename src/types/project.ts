export type ProjectType =
  | "Software Engineering"
  | "Data Analytics"
  | "Finance";

export interface ProjectTag {
  id: string;
  name: string;
}

export interface ProjectCaseStudy {
  objective: string;
  approach: string;
  implementation: string;
  outcome: string;
}

export interface Project {
  id: number | string;
  title: string;
  type: ProjectType;
  description: string;
  image?: string;
  tags: ProjectTag[];
  source?: string;
  visit?: string;
  featured?: boolean;
  status?: "published" | "pending";
  caseStudy?: ProjectCaseStudy;
}
