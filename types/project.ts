
export type ProjectType =
  | "Front-End Project"
  | "Data Analyst Project";

export interface ProjectTag {
  id: string;
  name: string;
}

export interface Project {
  id: number;
  title: string;
  type: ProjectType;
  description: string;
  image: string;
  tags: ProjectTag[];
  source: string;
  visit: string;
}
