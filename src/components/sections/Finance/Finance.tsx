
import {
  FiBookOpen,
  FiGithub,
  FiArrowUpRight,
  FiClock,
} from "react-icons/fi";

import type { SectionProps } from "@/types";

import SectionHeading from "@/components/ui/SectionHeading";

import {
  financeEducation,
  financeFocusAreas,
  financeToolkit,
  financeProjects,
} from "@/config/financeData";

import {
  FinanceContainer,
  EducationCard,
  EducationIcon,
  EducationContent,
  EducationDegree,
  EducationInstitution,
  EducationStatus,
  FinanceSubheading,
  FinanceFocusGrid,
  FinanceFocusCard,
  FinanceFocusIcon,
  FinanceFocusTitle,
  FinanceFocusDescription,
  FinanceToolkit,
  FinanceTool,
  FinanceProjectGrid,
  FinanceProjectCard,
  FinanceProjectHeader,
  FinanceProjectTicker,
  FinanceProjectCompany,
  FinanceProjectTitle,
  FinanceProjectDescription,
  FinanceProjectTags,
  FinanceProjectTag,
  FinanceProjectFooter,
  FinanceProjectLink,
  FinanceProjectPending,
} from "./Finance.styles";

const educationStatusLabels = {
  planned: "Planned start",
  "in-progress": "In progress — started",
  completed: "Completed",
};

function Finance({ id, ref }: SectionProps) {
  return (
    <FinanceContainer
      id={id}
      ref={ref}
      aria-labelledby="finance-heading"
    >
      <SectionHeading
        id="finance-heading"
        eyebrow="Finance & Business"
        description="Bringing an engineering mindset to financial analysis, business performance, and strategic decision-making."
      >
        Where technology meets finance.
      </SectionHeading>

      <EducationCard>
        <EducationIcon>
          <FiBookOpen aria-hidden="true" />
        </EducationIcon>

        <EducationContent>
          <EducationDegree>
            {financeEducation.degree}
          </EducationDegree>

          <EducationInstitution>
            {financeEducation.institution}
          </EducationInstitution>

          <EducationStatus>
            {educationStatusLabels[financeEducation.status]}
            {" · "}
            {financeEducation.startDate}
          </EducationStatus>
        </EducationContent>
      </EducationCard>

      <FinanceSubheading>
        Areas of focus
      </FinanceSubheading>

      <FinanceFocusGrid>
        {financeFocusAreas.map(
          ({ id, title, description, icon: Icon }) => (
            <FinanceFocusCard key={id}>
              <FinanceFocusIcon>
                <Icon aria-hidden="true" />
              </FinanceFocusIcon>

              <FinanceFocusTitle>
                {title}
              </FinanceFocusTitle>

              <FinanceFocusDescription>
                {description}
              </FinanceFocusDescription>
            </FinanceFocusCard>
          )
        )}
      </FinanceFocusGrid>

      <FinanceSubheading>
        Finance toolkit
      </FinanceSubheading>

      <FinanceToolkit>
        {financeToolkit.map((tool) => (
          <FinanceTool key={tool}>
            {tool}
          </FinanceTool>
        ))}
      </FinanceToolkit>

      <FinanceSubheading>
        Featured financial analysis
      </FinanceSubheading>

      <FinanceProjectGrid>
        {financeProjects.map((project) => (
          <FinanceProjectCard key={project.id}>
            <FinanceProjectHeader>
              <FinanceProjectTicker>
                {project.ticker}
              </FinanceProjectTicker>

              <FinanceProjectCompany>
                {project.company}
              </FinanceProjectCompany>
            </FinanceProjectHeader>

            <FinanceProjectTitle>
              {project.title}
            </FinanceProjectTitle>

            <FinanceProjectDescription>
              {project.description}
            </FinanceProjectDescription>

            <FinanceProjectTags>
              {project.tags.map((tag) => (
                <FinanceProjectTag key={tag}>
                  {tag}
                </FinanceProjectTag>
              ))}
            </FinanceProjectTags>

            <FinanceProjectFooter>
              {project.repositoryUrl ? (
                <FinanceProjectLink
                  href={project.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.company} financial model on GitHub (opens in a new tab)`}
                >
                  <FiGithub aria-hidden="true" />
                  View on GitHub
                  <FiArrowUpRight aria-hidden="true" />
                </FinanceProjectLink>
              ) : (
                <FinanceProjectPending>
                  <FiClock aria-hidden="true" />
                  GitHub publication pending
                </FinanceProjectPending>
              )}
            </FinanceProjectFooter>
          </FinanceProjectCard>
        ))}
      </FinanceProjectGrid>
    </FinanceContainer>
  );
}

export default Finance;
