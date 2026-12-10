
import { useState } from "react";

import SectionHeading from "@/components/ui/SectionHeading";

import type {
  SectionProps,
  ProjectType as ProjectCategory,
} from "@/types";

import projects from "@/config/projectData";
import ProjectCard from "./ProjectCard";

import {
  ProjectSection,
  ProjectContainer,
  TabContainer,
  TabButton,
  ProjectResults,
  ComingSoonMessage,
} from "./Project.styles";

type ProjectFilter = "All Projects" | ProjectCategory;

const tabs: ProjectFilter[] = [
  "All Projects",
  "Software Engineering",
  "Data Analytics",
  "Finance",
];

// Prioritize featured projects while preserving
// the configuration order within each group.
const sortedProjects = [...projects].sort(
  (first, second) =>
    Number(Boolean(second.featured)) -
    Number(Boolean(first.featured))
);

function Project({ id, ref }: SectionProps) {
  const [selectedTab, setSelectedTab] =
    useState<ProjectFilter>("All Projects");

  const filteredProjects =
    selectedTab === "All Projects"
      ? sortedProjects
      : sortedProjects.filter(
          (project) => project.type === selectedTab
        );

  return (
    <ProjectSection
      id={id}
      ref={ref}
      aria-labelledby="projects-heading"
    >
      <SectionHeading
        id="projects-heading"
        eyebrow="Selected work"
        description="A collection of projects across software engineering, data analytics, and financial analysis."
      >
        Turning ideas into solutions.
      </SectionHeading>

      <TabContainer
        role="group"
        aria-label="Filter projects by category"
      >
        {tabs.map((tab) => (
          <TabButton
            key={tab}
            type="button"
            onClick={() => setSelectedTab(tab)}
            $active={selectedTab === tab}
            aria-pressed={selectedTab === tab}
            aria-controls="project-results"
          >
            {tab}
          </TabButton>
        ))}
      </TabContainer>

      <ProjectResults
        role="status"
        aria-live="polite"
      >
        Showing {filteredProjects.length}{" "}
        {filteredProjects.length === 1
          ? "project"
          : "projects"}
      </ProjectResults>

      <ProjectContainer id="project-results">
        {filteredProjects.length === 0 ? (
          <ComingSoonMessage>
            More projects in this category are coming soon.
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
