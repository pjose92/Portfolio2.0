
import Image from "next/image";

import {
  FiArrowUpRight,
  FiGithub,
  FiCode,
  FiBarChart2,
  FiTrendingUp,
  FiClock,
} from "react-icons/fi";

import type { Project, ProjectType } from "@/types";

import {
  ProjectArticle,
  ProjectPreview,
  ProjectPlaceholder,
  PlaceholderIcon,
  PlaceholderLabel,
  ProjectContent,
  ProjectMeta,
  ProjectCategoryLabel,
  FeaturedLabel,
  ProjectTitle,
  ProjectDescription,
  ProjectTags,
  ProjectTag,
  ProjectFooter,
  ProjectLink,
  ProjectPending,
} from "./ProjectCard.styles";

export interface ProjectCardProps {
  project: Project;
}

const categoryIcons = {
  "Software Engineering": FiCode,
  "Data Analytics": FiBarChart2,
  Finance: FiTrendingUp,
} satisfies Record<ProjectType, typeof FiCode>;

function ProjectCard({ project }: ProjectCardProps) {
  const {
    title,
    type,
    description,
    image,
    tags,
    source,
    visit,
    featured,
    status,
  } = project;

  const CategoryIcon = categoryIcons[type];

  const visitLabel =
    type === "Data Analytics"
      ? "View dashboard"
      : "Live demo";

  return (
    <ProjectArticle>
      <ProjectPreview>
        {image ? (
          <Image
            src={image}
            alt={`${title} project preview`}
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
            style={{
              objectFit: "cover",
              objectPosition: "top center",
            }}
          />
        ) : (
          <ProjectPlaceholder>
            <PlaceholderIcon>
              <CategoryIcon aria-hidden="true" />
            </PlaceholderIcon>

            <PlaceholderLabel>
              {type}
            </PlaceholderLabel>
          </ProjectPlaceholder>
        )}
      </ProjectPreview>

      <ProjectContent>
        <ProjectMeta>
          <ProjectCategoryLabel>
            {type}
          </ProjectCategoryLabel>

          {featured && (
            <FeaturedLabel>
              Featured
            </FeaturedLabel>
          )}
        </ProjectMeta>

        <ProjectTitle>
          {title}
        </ProjectTitle>

        <ProjectDescription>
          {description}
        </ProjectDescription>

        {tags.length > 0 && (
          <ProjectTags>
            {tags.map(({ name, id }) => (
              <ProjectTag key={id}>
                {name}
              </ProjectTag>
            ))}
          </ProjectTags>
        )}

        <ProjectFooter>
          {source && (
            <ProjectLink
              href={source}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${title} source code on GitHub (opens in a new tab)`}
            >
              <FiGithub aria-hidden="true" />
              Source code
            </ProjectLink>
          )}

          {visit && (
            <ProjectLink
              href={visit}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${visitLabel}: ${title} (opens in a new tab)`}
            >
              {visitLabel}
              <FiArrowUpRight aria-hidden="true" />
            </ProjectLink>
          )}

          {status === "pending" &&
            !source &&
            !visit && (
              <ProjectPending>
                <FiClock aria-hidden="true" />
                Publication pending
              </ProjectPending>
            )}
        </ProjectFooter>
      </ProjectContent>
    </ProjectArticle>
  );
}

export default ProjectCard;
