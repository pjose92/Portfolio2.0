
import Image from "next/image";

import {
  FiArrowUpRight,
  FiCalendar,
  FiMapPin,
  FiBriefcase,
  FiCheck,
} from "react-icons/fi";

import type { Experience } from "@/types";

import {
  TimelineItem,
  TimelineMarker,
  ExperienceCardContainer,
  ExperienceCardHeader,
  CompanyLogo,
  CompanyDetails,
  ExperienceTitle,
  CompanyName,
  ExperienceMetadata,
  MetadataItem,
  ExperienceSummary,
  AccomplishmentsHeading,
  AccomplishmentsList,
  AccomplishmentItem,
  ExperienceTags,
  ExperienceTag,
  ExperienceCardFooter,
  ExperienceLink,
} from "./ExperienceCard.styles";

interface ExperienceCardProps {
  experience: Experience;
}

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function formatDate(date: string): string {
  return dateFormatter.format(new Date(date));
}

function ExperienceCard({
  experience,
}: ExperienceCardProps) {
  const {
    company,
    title,
    url,
    type,
    summary,
    jobs,
    startDate,
    endDate,
    tags,
    logo,
    location,
    featuredLink,
  } = experience;

  const dateRange = `${formatDate(startDate)} — ${
    endDate ? formatDate(endDate) : "Present"
  }`;

  return (
    <TimelineItem>
      <TimelineMarker
        $isCurrent={!endDate}
        aria-hidden="true"
      />

      <ExperienceCardContainer>
        <ExperienceCardHeader>
          <CompanyLogo>
            {logo ? (
              <Image
                src={logo}
                alt=""
                width={56}
                height={56}
                style={{ objectFit: "contain" }}
              />
            ) : (
              <FiBriefcase aria-hidden="true" />
            )}
          </CompanyLogo>

          <CompanyDetails>
            <ExperienceTitle>
              {title}
            </ExperienceTitle>

            <CompanyName
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${company} website (opens in a new tab)`}
            >
              {company}
              <FiArrowUpRight aria-hidden="true" />
            </CompanyName>
          </CompanyDetails>
        </ExperienceCardHeader>

        <ExperienceMetadata>
          <MetadataItem>
            <FiCalendar aria-hidden="true" />
            <span>{dateRange}</span>
          </MetadataItem>

          <MetadataItem>
            <FiBriefcase aria-hidden="true" />
            <span>{type}</span>
          </MetadataItem>

          {location && (
            <MetadataItem>
              <FiMapPin aria-hidden="true" />
              <span>{location}</span>
            </MetadataItem>
          )}
        </ExperienceMetadata>

        <ExperienceSummary>
          {summary}
        </ExperienceSummary>

        {jobs.length > 0 && (
          <>
            <AccomplishmentsHeading>
              Key accomplishments
            </AccomplishmentsHeading>

            <AccomplishmentsList>
              {jobs.map((job, index) => (
                <AccomplishmentItem
                  key={`${experience.id}-${index}`}
                >
                  <FiCheck aria-hidden="true" />
                  <span>{job}</span>
                </AccomplishmentItem>
              ))}
            </AccomplishmentsList>
          </>
        )}

        {tags.length > 0 && (
          <ExperienceTags>
            {tags.map((tag) => (
              <ExperienceTag key={tag}>
                {tag}
              </ExperienceTag>
            ))}
          </ExperienceTags>
        )}

        {featuredLink && (
          <ExperienceCardFooter>
            <ExperienceLink
              href={featuredLink.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {featuredLink.label}
              <FiArrowUpRight aria-hidden="true" />
            </ExperienceLink>
          </ExperienceCardFooter>
        )}
      </ExperienceCardContainer>
    </TimelineItem>
  );
}

export default ExperienceCard;
