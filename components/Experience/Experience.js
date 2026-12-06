import React from "react";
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

              <ExperienceHashtag
                href={`https://${url}`}
                aria-label={`${company}-Home`}
                target="_blank"
                rel="noopener noreferrer">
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
                  rel="noopener noreferrer">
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

export default React.forwardRef(Experience);