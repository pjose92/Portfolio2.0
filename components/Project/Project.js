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
  const [selectedTab, setSelectedTab] = useState("Front-End Project");

  const tabs = ["Front-End Project", "Data Analyst Project"];

  const projectButtonComponent = (source, visit, display) => (
    <ProjectButtons className={display}>
      <Link href={source} passHref target="_blank" rel="noopener noreferrer">
        Source
      </Link>
      {visit && (
        <Link href={visit} target="_blank" rel="noopener noreferrer">
          Visit
        </Link>
      )}
    </ProjectButtons>
  );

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
        {projects.filter((p) => p.type === selectedTab).length === 0 ? (
          <ComingSoonMessage>
            🚧 Data Analyst Projects Coming Soon! 🚧
          </ComingSoonMessage>
        ) : (
          projects
            .filter((project) => project.type === selectedTab)
            .map(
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
                  <ProjectTitle className="smDisplay">{title}</ProjectTitle>
                  <ProjectPreview>
                    <Link
                      href={source}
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
                    <ProjectType className="mdDisplay">{type}</ProjectType>
                    <Link
                      href={source}
                      passHref
                      target="_blank"
                      rel="noopener noreferrer">
                      <ProjectTitleMd className="mdDisplay">
                        {title}
                      </ProjectTitleMd>
                    </Link>
                    <ProjectDescription>
                      <p>{description}</p>
                      {projectTagsComponent(tags, "mdDisplay")}
                      {projectButtonComponent(source, visit, "mdDisplay")}
                    </ProjectDescription>
                  </ProjectDescriptionContainer>
                  {projectButtonComponent(source, visit, "smDisplay")}
                  {projectTagsComponent(tags, "smDisplay")}
                </ProjectArticle>
              )
            )
        )}
      </ProjectContainer>

      {/* <ProjectContainer>
        {projects
          .filter((project) => project.type === selectedTab)
          .map(
            ({ title, type, description, image, tags, source, visit, id }) => (
              <ProjectArticle key={id}>
                <ProjectTitle className="smDisplay">{title}</ProjectTitle>
                <ProjectPreview>
                  <Link
                    href={source}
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
                  <ProjectType className="mdDisplay">{type}</ProjectType>
                  <Link
                    href={source}
                    passHref
                    target="_blank"
                    rel="noopener noreferrer">
                    <ProjectTitleMd className="mdDisplay">
                      {title}
                    </ProjectTitleMd>
                  </Link>
                  <ProjectDescription>
                    <p>{description}</p>
                    {projectTagsComponent(tags, "mdDisplay")}
                    {projectButtonComponent(source, visit, "mdDisplay")}
                  </ProjectDescription>
                </ProjectDescriptionContainer>
                {projectButtonComponent(source, visit, "smDisplay")}
                {projectTagsComponent(tags, "smDisplay")}
              </ProjectArticle>
            )
          )}
      </ProjectContainer> */}
    </ProjectSection>
  );
}

export default React.forwardRef(Project);
