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

import ProjectCaseStudy from "../ProjectCaseStudy";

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
  ProfessionalProjectDetails,
  ProfessionalProjectLabel,
  ProfessionalProjectRole,
  ProfessionalProjectAttribution,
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
    caseStudy,
    professional,
  } = project;

  const CategoryIcon = categoryIcons[type];

  // Distinguish production client applications
  // from personal software demonstrations.
  const visitLabel = professional
    ? "View live project"
    : type === "Data Analytics"
    ? "View dashboard"
    : "Live demo";

  const sourceLabel =
    type === "Finance"
      ? "View financial project"
      : type === "Data Analytics"
      ? "View repository"
      : "Source code";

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

            <PlaceholderLabel>{type}</PlaceholderLabel>
          </ProjectPlaceholder>
        )}
      </ProjectPreview>

      <ProjectContent>
        <ProjectMeta>
          <ProjectCategoryLabel>{type}</ProjectCategoryLabel>

          {featured && <FeaturedLabel>Featured</FeaturedLabel>}
        </ProjectMeta>

        <ProjectTitle>{title}</ProjectTitle>

        {/* Display employment and client attribution
            only for professional projects. */}
        {professional && (
          <ProfessionalProjectDetails>
            <ProfessionalProjectLabel>
              Professional Client Project
            </ProfessionalProjectLabel>

            <ProfessionalProjectRole>
              {professional.role}
            </ProfessionalProjectRole>

            <ProfessionalProjectAttribution>
              {professional.employer}
              {" · Client: "}
              {professional.client}
            </ProfessionalProjectAttribution>
          </ProfessionalProjectDetails>
        )}

        <ProjectDescription>{description}</ProjectDescription>

        {tags.length > 0 && (
          <ProjectTags>
            {tags.map(({ name, id }) => (
              <ProjectTag key={id}>{name}</ProjectTag>
            ))}
          </ProjectTags>
        )}

        {caseStudy && (
          <ProjectCaseStudy caseStudy={caseStudy} projectTitle={title} />
        )}

        <ProjectFooter>
          {source && (
            <ProjectLink
              href={source}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${sourceLabel}: ${title} on GitHub (opens in a new tab)`}>
              <FiGithub aria-hidden="true" />
              {sourceLabel}
            </ProjectLink>
          )}

          {visit && (
            <ProjectLink
              href={visit}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${visitLabel}: ${title} (opens in a new tab)`}>
              {visitLabel}
              <FiArrowUpRight aria-hidden="true" />
            </ProjectLink>
          )}

          {status === "pending" && !source && !visit && (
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
