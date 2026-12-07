
import { useState } from "react";
import Image from "next/image";

import type {
  SectionProps,
  ProjectType as ProjectCategory,
  ProjectTag as ProjectTagData,
} from "@/types";

import projects from "@/config/projectData";

import {
  ProjectArticle,
  ProjectButtons,
  ProjectContainer,
  ProjectDescription,
  ProjectDescriptionContainer,
  ProjectPreview,
  ProjectSection,
  ProjectTag,
  ProjectTags,
  ProjectTitle,
  ProjectType,
  TabContainer,
  TabButton,
  ComingSoonMessage,
} from "./Project.styles";

// Supported project filters.
type ProjectFilter = "All" | ProjectCategory;

const tabs: ProjectFilter[] = [
  "All",
  "Front-End Project",
  "Data Analyst Project",
];

function Project({ id, ref }: SectionProps) {
  const [selectedTab, setSelectedTab] =
    useState<ProjectFilter>("All");

  // Render external project links when available.
  const projectButtonComponent = (
    source: string,
    visit: string,
    display: string
  ) => {
    if (!source && !visit) return null;

    return (
      <ProjectButtons className={display}>
        {source && (
          <a
            href={source}
            target="_blank"
            rel="noopener noreferrer"
          >
            Source
          </a>
        )}

        {visit && (
          <a
            href={visit}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit
          </a>
        )}
      </ProjectButtons>
    );
  };

  // Render the technology tags associated with each project.
  const projectTagsComponent = (
    tags: ProjectTagData[],
    display: string
  ) => (
    <ProjectTags className={display}>
      {tags.map(({ name, id }) => (
        <ProjectTag key={id}>#{name}</ProjectTag>
      ))}
    </ProjectTags>
  );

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
      <h2 className="title-count">Projects</h2>

      {/* Project category filters */}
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
          filteredProjects.map(
            ({
              title,
              type,
              description,
              image,
              tags,
              source,
              visit,
              id,
            }) => (
              <ProjectArticle key={id}>
                <a
                  href={visit || source || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ProjectTitle className="smDisplay">
                    {title}
                  </ProjectTitle>
                </a>

                <ProjectType className="mdDisplay">
                  {type}
                </ProjectType>

                <ProjectPreview>
                  <a
                    href={visit || source || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Image
                      title={title}
                      src={image}
                      alt={`Feature project ${title}`}
                      loading="lazy"
                      width={800}
                      height={500}
                      style={{
                        width: "100%",
                        height: "auto",
                      }}
                    />
                  </a>
                </ProjectPreview>

                <ProjectDescriptionContainer>
                  <ProjectDescription>
                    <p>{description}</p>

                    {projectTagsComponent(tags, "mdDisplay")}

                    {projectButtonComponent(
                      source,
                      visit,
                      "mdDisplay"
                    )}
                  </ProjectDescription>
                </ProjectDescriptionContainer>
              </ProjectArticle>
            )
          )
        )}
      </ProjectContainer>
    </ProjectSection>
  );
}

export default Project;
