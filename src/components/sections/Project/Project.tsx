import { useState } from "react";

import SectionHeading from "@/components/ui/SectionHeading";
import type {
  SectionProps,
  ProjectType as ProjectCategory,
} from "@/types";

import projects from "@/config/projectData";
import ProjectCard from "./ProjectCard";

import {
  ProjectContainer,
  ProjectSection,
  TabContainer,
  TabButton,
  ComingSoonMessage,
} from "./Project.styles";

type ProjectFilter = "All" | ProjectCategory;

const tabs: ProjectFilter[] = [
  "All",
  "Front-End Project",
  "Data Analyst Project",
];

function Project({ id, ref }: SectionProps) {
  const [selectedTab, setSelectedTab] =
    useState<ProjectFilter>("All");

  // Filter projects by the selected category.
  const filteredProjects =
    selectedTab === "All"
      ? [...projects].sort((a, b) =>
          a.title.localeCompare(b.title)
        )
      : projects.filter(
          (project) => project.type === selectedTab
        );

  return (
    <ProjectSection id={id} ref={ref}>
      <SectionHeading>Projects</SectionHeading>

      <TabContainer>
        {tabs.map((tab) => (
          <TabButton
            key={tab}
            type="button"
            onClick={() => setSelectedTab(tab)}
            $active={selectedTab === tab}
            aria-pressed={selectedTab === tab}
          >
            {tab.replace(" Project", "")}
          </TabButton>
        ))}
      </TabContainer>

      <ProjectContainer>
        {filteredProjects.length === 0 ? (
          <ComingSoonMessage>
            🚧 {selectedTab.replace(" Project", "")} Projects Coming Soon! 🚧
          </ComingSoonMessage>
        ) : (
          filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))
        )}
      </ProjectContainer>
    </ProjectSection>
  );
}

export default Project;
