import React, { useState } from "react";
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
  ProjectTitleMd,
  ProjectType,
  TabContainer,
  TabButton,
  ComingSoonMessage,
} from "./Project.styles";
import projects from "@/config/projectData";
import Image from "next/image";
import Link from "next/link";

function Project(props, ref) {
  const [selectedTab, setSelectedTab] = useState("All");

  const tabs = ["All", "Front-End Project", "Data Analyst Project"];
  

  const projectButtonComponent = (source, visit, display) => {
    if (!source && !visit) return null;

    return (
      <ProjectButtons className={display}>
        {source && (
          <Link
            href={source}
            passHref
            target="_blank"
            rel="noopener noreferrer">
            Source
          </Link>
        )}
        {visit && (
          <Link href={visit} target="_blank" rel="noopener noreferrer">
            Visit
          </Link>
        )}
      </ProjectButtons>
    );
  };

  const projectTagsComponent = (tags, display) => (
    <ProjectTags className={display}>
      {tags.map(({ name, id }) => (
        <ProjectTag key={id}>#{name}</ProjectTag>
      ))}
    </ProjectTags>
  );

  return (
    <ProjectSection id={props.id} ref={ref}>
      <h2 className="title-count">Projects</h2>

      {/* Tabs */}
      <TabContainer>
        {tabs.map((tab) => (
          <TabButton
            key={tab}
            onClick={() => setSelectedTab(tab)}
            active={selectedTab === tab}>
            {tab.replace(" Project", "")}
          </TabButton>
        ))}
      </TabContainer>

      <ProjectContainer>
        {selectedTab !== "All" &&
        projects.filter((p) => p.type === selectedTab).length === 0 ? (
          <ComingSoonMessage>
            🚧 {selectedTab.replace(" Project", "")} Projects Coming Soon! 🚧
          </ComingSoonMessage>
        ) : (
          (selectedTab === "All"
            ? [...projects].sort((a, b) => a.title.localeCompare(b.title))
            : projects.filter((project) => project.type === selectedTab)
          ).map(
            ({ title, type, description, image, tags, source, visit, id }) => (
              <ProjectArticle key={id}>
                <Link
                  href={visit || source || "#"}
                  passHref
                  target="_blank"
                  rel="noopener noreferrer">
                  <ProjectTitle className="smDisplay">{title}</ProjectTitle>
                </Link>
                <ProjectType className="mdDisplay">{type}</ProjectType>
                <ProjectPreview>
                  <Link
                    href={visit || source || "#"}
                    passHref
                    target="_blank"
                    rel="noopener noreferrer">
                    <Image
                      title={title}
                      src={image}
                      alt={`Feature project ${title}`}
                      layout="responsive"
                      loading="lazy"
                      width={800}
                      height={500}
                    />
                  </Link>
                </ProjectPreview>
                <ProjectDescriptionContainer>
                  <ProjectDescription>
                    <p>{description}</p>
                    {projectTagsComponent(tags, "mdDisplay")}
                    {projectButtonComponent(source, visit, "mdDisplay")}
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

export default React.forwardRef(Project);
