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
              <Link href="https://foxtrotco.com" passHref>
                <ExperienceHashtag
                  aria-label="Foxtrot-Home"
                  target="_blank"
                  rel="noreferrer noopener">
                  {url}
                </ExperienceHashtag>
              </Link>
              <p>{title}</p>
              <span>Some of my accomplishments </span>
              <p>{jobs}</p>
              <Link href="https://foxtrotco.com/stores/chicago" passHref>
                <ExperienceHighlight
                  aria-label="Foxtrot"
                  target="_blank"
                  rel="noreferrer noopener">
                  Store's page
                </ExperienceHighlight>
              </Link>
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
