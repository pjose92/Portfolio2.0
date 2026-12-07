import Image from "next/image";
import type { Project } from "@/types";

import {
  ProjectArticle,
  ProjectButtons,
  ProjectDescription,
  ProjectDescriptionContainer,
  ProjectPreview,
  ProjectTag,
  ProjectTags,
  ProjectTitle,
  ProjectType,
} from "./ProjectCard.styles";

export interface ProjectCardProps {
  project: Project;
}

function ProjectCard({ project }: ProjectCardProps) {
  const {
    title,
    type,
    description,
    image,
    tags,
    source,
    visit,
  } = project;

  // Prefer the live project, falling back to its source code.
  const projectUrl = visit || source;

  const projectTitle = (
    <ProjectTitle className="smDisplay">
      {title}
    </ProjectTitle>
  );

  const projectImage = (
    <Image
      title={title}
      src={image}
      alt={`Featured project ${title}`}
      loading="lazy"
      width={800}
      height={500}
      style={{
        width: "100%",
        height: "auto",
      }}
    />
  );

  return (
    <ProjectArticle>
      {projectUrl ? (
        <a
          href={projectUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {projectTitle}
        </a>
      ) : (
        projectTitle
      )}

      <ProjectType className="mdDisplay">
        {type}
      </ProjectType>

      <ProjectPreview>
        {projectUrl ? (
          <a
            href={projectUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {projectImage}
          </a>
        ) : (
          projectImage
        )}
      </ProjectPreview>

      <ProjectDescriptionContainer>
        <ProjectDescription>
          <p>{description}</p>

          {tags.length > 0 && (
            <ProjectTags className="mdDisplay">
              {tags.map(({ name, id }) => (
                <ProjectTag key={id}>
                  #{name}
                </ProjectTag>
              ))}
            </ProjectTags>
          )}

          {(source || visit) && (
            <ProjectButtons className="mdDisplay">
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
          )}
        </ProjectDescription>
      </ProjectDescriptionContainer>
    </ProjectArticle>
  );
}

export default ProjectCard;
