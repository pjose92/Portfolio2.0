import type { IconType } from "react-icons";
import type { ProjectCaseStudy } from "./project";

export interface FinanceProfile {
  heading: {
    eyebrow: string;
    title: string;
    description: string;
  };
  introduction: string;
  careerInterests: string[];
}

export interface FinanceEducation {
  degree: string;
  institution: string;
  startDate: string;
  status: "planned" | "in-progress" | "completed";
}

export interface FinanceFocus {
  id: string;
  title: string;
  description: string;
  icon: IconType;
}

export interface FinanceProject {
  id: string;
  company: string;
  ticker: string;
  title: string;
  description: string;
  tags: string[];
  repositoryUrl?: string;
  caseStudy?: ProjectCaseStudy;
}
