import SectionHeading from "@/components/ui/SectionHeading";

import { useState } from "react";
import type { SectionProps, TechCategory } from "@/types";
import techStack from "@/config/techStack";
import { FaChevronDown } from "react-icons/fa";

import {
  AboutArticle,
  AboutContainer,
  AboutHighlight,
  AboutHashtag,
  AboutTechnologies,
  AboutListItem,
  AboutListContainer,
  TechGroupTitle,
  TechGroupWrapper,
  AccordionContent,
} from "./About.styles";

const techCategories: TechCategory[] = [
  "Frontend",
  "Backend",
  "Data",
  "Tools",
];

function About({ id, ref }: SectionProps) {
  const [expandedGroup, setExpandedGroup] =
    useState<TechCategory | null>("Frontend");

  // Open the selected group or collapse it if already open.
  const toggleGroup = (group: TechCategory): void => {
    setExpandedGroup((prev) => (prev === group ? null : group));
  };

  return (
    <AboutContainer id={id} ref={ref}>
      <SectionHeading>About Me</SectionHeading>

      <AboutArticle>
        <div className="about-summary">
          <p>
            Hi there! My name is Jose Perez and I’m a Software Engineer
            and Data Analyst based in{" "}
            <AboutHighlight
              aria-label="Chicago"
              rel="noreferrer noopener"
            >
              Chicago
            </AboutHighlight>
            . I love building things that live on the web—from beautiful,
            accessible user interfaces to data-driven dashboards.
          </p>

          <p>
            I’ve worked with e-commerce and marketing agencies to deliver
            scalable, responsive, and performance-focused websites and
            tools. My goal is always to merge functionality with design
            while solving real-world problems through clean code.
          </p>

          <p>
            I have a strong passion for{" "}
            <AboutHashtag aria-label="Front-End">
              #Front-End
            </AboutHashtag>{" "}
            development, with a particular love for{" "}
            <AboutHashtag aria-label="React">#React</AboutHashtag>{" "}
            and{" "}
            <AboutHashtag aria-label="Next.js">#NextJS</AboutHashtag>.
            I’m also growing my skills in analytics and automation with
            tools like Python, SQL, and Tableau.
          </p>

          <AboutTechnologies>
            <p>Here are some technologies I’ve worked with recently:</p>

            {techCategories.map((group) => {
              const groupItems = techStack.filter(
                (tech) => tech.category === group
              );

              const isOpen = expandedGroup === group;

              return (
                <TechGroupWrapper key={group}>
                  <TechGroupTitle
                    type="button"
                    onClick={() => toggleGroup(group)}
                    $expanded={isOpen}
                    aria-expanded={isOpen}
                    aria-controls={`tech-group-${group}`}
                  >
                    {group}
                    <FaChevronDown aria-hidden="true" />
                  </TechGroupTitle>

                  <AccordionContent
                    id={`tech-group-${group}`}
                    $expanded={isOpen}
                    aria-hidden={!isOpen}
                  >
                    <AboutListContainer>
                      {groupItems.map(({ id, name, icon: Icon }) => (
                        <AboutListItem key={id}>
                          <Icon
                            size={18}
                            style={{
                              marginRight: "0.5rem",
                              verticalAlign: "middle",
                            }}
                          />
                          {name}
                        </AboutListItem>
                      ))}
                    </AboutListContainer>
                  </AccordionContent>
                </TechGroupWrapper>
              );
            })}
          </AboutTechnologies>
        </div>
      </AboutArticle>
    </AboutContainer>
  );
}

export default About;
