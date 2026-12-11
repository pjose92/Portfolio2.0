import { FiChevronDown } from "react-icons/fi";

import type {
  ProjectCaseStudy as CaseStudy,
} from "@/types";

import {
  CaseStudyContainer,
  CaseStudyToggle,
  CaseStudyContent,
  CaseStudyItem,
  CaseStudyHeading,
  CaseStudyDescription,
} from "./ProjectCaseStudy.styles";

interface ProjectCaseStudyProps {
  caseStudy: CaseStudy;
  projectTitle: string;
}

const caseStudySections = [
  { key: "objective", label: "Objective" },
  { key: "approach", label: "Approach" },
  { key: "implementation", label: "Implementation" },
  { key: "outcome", label: "Outcome" },
] as const;

function ProjectCaseStudy({
  caseStudy,
  projectTitle,
}: ProjectCaseStudyProps) {
  return (
    <CaseStudyContainer>
      <CaseStudyToggle
        aria-label={`View case study for ${projectTitle}`}
      >
        View case study

        <FiChevronDown aria-hidden="true" />
      </CaseStudyToggle>

      <CaseStudyContent>
        {caseStudySections.map(({ key, label }) => (
          <CaseStudyItem key={key}>
            <CaseStudyHeading>
              {label}
            </CaseStudyHeading>

            <CaseStudyDescription>
              {caseStudy[key]}
            </CaseStudyDescription>
          </CaseStudyItem>
        ))}
      </CaseStudyContent>
    </CaseStudyContainer>
  );
}

export default ProjectCaseStudy;
