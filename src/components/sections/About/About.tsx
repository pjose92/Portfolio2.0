import type { SectionProps } from "@/types";
import { TECH_CATEGORIES } from "@/types";
import SectionHeading from "@/components/ui/SectionHeading";

import aboutData from "@/config/aboutData";
import techStack from "@/config/techStack";

import {
  AboutContainer,
  AboutIntroduction,
  CompetencyGrid,
  CompetencyCard,
  CompetencyIcon,
  CompetencyTitle,
  CompetencyDescription,
  AboutTechnologies,
  TechnologiesHeading,
  TechnologiesDescription,
  TechGroupGrid,
  TechGroup,
  TechGroupTitle,
  AboutListContainer,
  AboutListItem,
} from "./About.styles";

function About({ id, ref }: SectionProps) {
  return (
    <AboutContainer id={id} ref={ref} aria-labelledby="about-heading">
      <SectionHeading
        id="about-heading"
        eyebrow={aboutData.heading.eyebrow}
        description={aboutData.heading.description}>
        {aboutData.heading.title}
      </SectionHeading>

      {/* Professional introduction */}
      <AboutIntroduction>
        {aboutData.introduction.map(({ id, content }) => (
          <p key={id}>{content}</p>
        ))}
      </AboutIntroduction>

      {/* Core professional competencies */}
      <CompetencyGrid>
        {aboutData.competencies.map(
          ({ id, title, description, icon: Icon }) => (
            <CompetencyCard key={id}>
              <CompetencyIcon>
                <Icon aria-hidden="true" />
              </CompetencyIcon>

              <CompetencyTitle>{title}</CompetencyTitle>

              <CompetencyDescription>{description}</CompetencyDescription>
            </CompetencyCard>
          ),
        )}
      </CompetencyGrid>

      {/* Technical skills grouped by discipline */}
      <AboutTechnologies>
        <TechnologiesHeading>
          {aboutData.technologies.title}
        </TechnologiesHeading>

        <TechnologiesDescription>
          {aboutData.technologies.description}
        </TechnologiesDescription>

        <TechGroupGrid>
          {TECH_CATEGORIES.map((group) => {
            const groupItems = techStack.filter(
              (tech) => tech.category === group,
            );

            if (groupItems.length === 0) {
              return null;
            }

            return (
              <TechGroup key={group}>
                <TechGroupTitle>{group}</TechGroupTitle>

                <AboutListContainer>
                  {groupItems.map(({ id, name, icon: Icon }) => (
                    <AboutListItem key={id}>
                      <Icon aria-hidden="true" />
                      <span>{name}</span>
                    </AboutListItem>
                  ))}
                </AboutListContainer>
              </TechGroup>
            );
          })}
        </TechGroupGrid>
      </AboutTechnologies>
    </AboutContainer>
  );
}

export default About;
