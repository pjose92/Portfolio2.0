import {
  FiBookOpen,
  FiGithub,
  FiArrowUpRight,
  FiClock,
} from "react-icons/fi";

import type { SectionProps } from "@/types";

import SectionHeading from "@/components/ui/SectionHeading";

import {
  financeProfile,
  financeEducation,
  financeFocusAreas,
  financeToolkit,
  financeProjects,
} from "@/config/financeData";

import {
  FinanceContainer,
  FinanceIntroduction,
  CareerInterests,
  CareerInterestsLabel,
  CareerInterestList,
  CareerInterest,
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
  completed: "Completed — started",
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
        eyebrow={financeProfile.heading.eyebrow}
        description={financeProfile.heading.description}
      >
        {financeProfile.heading.title}
      </SectionHeading>

      <FinanceIntroduction>
        {financeProfile.introduction}
      </FinanceIntroduction>

      <CareerInterests>
        <CareerInterestsLabel>
          Career interests
        </CareerInterestsLabel>

        <CareerInterestList>
          {financeProfile.careerInterests.map((interest) => (
            <CareerInterest key={interest}>
              {interest}
            </CareerInterest>
          ))}
        </CareerInterestList>
      </CareerInterests>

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
        Financial competencies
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
        Financial &amp; analytical toolkit
      </FinanceSubheading>

      <FinanceToolkit>
        {financeToolkit.map((tool) => (
          <FinanceTool key={tool}>
            {tool}
          </FinanceTool>
        ))}
      </FinanceToolkit>

      <FinanceSubheading>
        Applied financial research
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
                  aria-label={`View ${project.company} financial project on GitHub (opens in a new tab)`}
                >
                  <FiGithub aria-hidden="true" />
                  View financial project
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
