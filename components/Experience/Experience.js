import React from "react";
import Link from "next/link";
import {
  ExperienceContainer,
  ExperienceArticle,
  ExperienceHighlight,
  ExperienceHashtag,
} from "./Experience.styles";
import experiencesData from "@/config/experienceData";

function Experience(props, ref) {
  return (
    <ExperienceContainer id={props.id} ref={ref}>
      <h2 className="title-count">Experiences</h2>
      {experiencesData.map(
        ({ company, url, title, jobs, startDate, endDate, id }) => (
          <ExperienceArticle key={id}>
            <div className="experience-summary">
              <h4>{company}</h4>
              <Link href={`https://${url}`} passHref legacyBehavior>
                <ExperienceHashtag
                  aria-label={`${company}-Home`}
                  target="_blank"
                  rel="noreferrer noopener">
                  {url}
                </ExperienceHashtag>
              </Link>
              <p>{title}</p>
              <span>Accomplishments </span>
              <p>{jobs}</p>
              {company === "Foxtrot" && (
                <Link href={`https://${url}/stores/chicago`} passHref legacyBehavior>
                  <ExperienceHighlight
                    aria-label={`${company}-Store`}
                    target="_blank"
                    rel="noreferrer noopener">
                    Store's Page
                  </ExperienceHighlight>
                </Link>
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

export default React.forwardRef(Experience);
