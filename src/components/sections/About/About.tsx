
import {
  FiCode,
  FiLayers,
  FiBarChart2,
  FiUsers,
} from "react-icons/fi";

import type { SectionProps, TechCategory } from "@/types";

import SectionHeading from "@/components/ui/SectionHeading";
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

const competencies = [
  {
    id: "engineering",
    title: "Software Engineering",
    description:
      "Building scalable, accessible, and maintainable web applications with modern technologies.",
    icon: FiCode,
  },
  {
    id: "solutions",
    title: "Solutions Engineering",
    description:
      "Connecting technical capabilities with business requirements and practical solutions.",
    icon: FiLayers,
  },
  {
    id: "analytics",
    title: "Data & Analytics",
    description:
      "Transforming complex data into meaningful insights through visualization and automation.",
    icon: FiBarChart2,
  },
  {
    id: "collaboration",
    title: "Collaboration",
    description:
      "Working across engineering, design, and business teams to deliver meaningful outcomes.",
    icon: FiUsers,
  },
];

const techCategories: TechCategory[] = [
  "Frontend",
  "Backend",
  "Data",
  "Tools",
];

function About({ id, ref }: SectionProps) {
  return (
    <AboutContainer
      id={id}
      ref={ref}
      aria-labelledby="about-heading"
    >
      <SectionHeading
        id="about-heading"
        eyebrow="About me"
        description="A multidisciplinary approach to engineering, analytics, and business."
      >
        Engineering with purpose.
      </SectionHeading>

      <AboutIntroduction>
        <p>
          I&apos;m Jose Perez Guerrero, a Chicago-based
          software engineer with experience building
          digital products, e-commerce platforms, and
          data-driven applications.
        </p>

        <p>
          My background combines modern web development,
          analytical thinking, and cross-functional
          collaboration. I enjoy solving complex problems
          and creating solutions that deliver meaningful
          value to both users and businesses.
        </p>

        <p>
          I&apos;m also expanding my expertise into finance,
          with a particular interest in financial analysis,
          business intelligence, and the intersection of
          technology and financial decision-making.
        </p>
      </AboutIntroduction>

      <CompetencyGrid>
        {competencies.map(
          ({ id, title, description, icon: Icon }) => (
            <CompetencyCard key={id}>
              <CompetencyIcon>
                <Icon aria-hidden="true" />
              </CompetencyIcon>

              <CompetencyTitle>
                {title}
              </CompetencyTitle>

              <CompetencyDescription>
                {description}
              </CompetencyDescription>
            </CompetencyCard>
          )
        )}
      </CompetencyGrid>

      <AboutTechnologies>
        <TechnologiesHeading>
          Technical expertise
        </TechnologiesHeading>

        <TechnologiesDescription>
          Technologies and tools I use to build,
          analyze, and deliver solutions.
        </TechnologiesDescription>

        <TechGroupGrid>
          {techCategories.map((group) => {
            const groupItems = techStack.filter(
              (tech) => tech.category === group
            );

            return (
              <TechGroup key={group}>
                <TechGroupTitle>
                  {group}
                </TechGroupTitle>

                <AboutListContainer>
                  {groupItems.map(
                    ({ id, name, icon: Icon }) => (
                      <AboutListItem key={id}>
                        <Icon aria-hidden="true" />
                        <span>{name}</span>
                      </AboutListItem>
                    )
                  )}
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
