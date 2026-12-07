import SectionHeading from "@/components/ui/SectionHeading";

import type { SectionProps } from "@/types";
import experiencesData from "@/config/experienceData";

import {
  ExperienceContainer,
  ExperienceArticle,
  ExperienceHighlight,
  ExperienceHashtag,
} from "./Experience.styles";

function Experience({ id, ref }: SectionProps) {
  return (
    <ExperienceContainer id={id} ref={ref}>
      <SectionHeading>Experiences</SectionHeading>

      {experiencesData.map(
        ({ company, url, title, jobs, startDate, endDate, id }) => (
          <ExperienceArticle key={id}>
            <div className="experience-summary">
              <h4>{company}</h4>

              <ExperienceHashtag
                as="a"
                href={`https://${url}`}
                aria-label={`${company}-Home`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {url}
              </ExperienceHashtag>

              <p>{title}</p>

              <span>Accomplishments </span>

              <p>{jobs}</p>

              {company === "Foxtrot" && (
                <ExperienceHighlight
                  href={`https://${url}/stores/chicago`}
                  aria-label={`${company}-Store`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Store&apos;s Page
                </ExperienceHighlight>
              )}

              <p>Start Date: {startDate}</p>
              <p>End Date: {endDate}</p>
            </div>
          </ExperienceArticle>
        )
      )}
    </ExperienceContainer>
  );
}

export default Experience;
