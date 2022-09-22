import React from "react";
import Link from "next/link";
import { 
  ExperienceContainer, 
  ExperienceArticle,
  ExperienceHighlight,
  ExperienceHashtag,
} from "./Experience.styles";
function Experience(props, ref) {
  return (
    <ExperienceContainer id={props.id} ref={ref}>
      <h2 className="title-count">Experiences</h2>
      <ExperienceArticle>
        <div className="experience-summary">
          <p>
            I worked for an e-commerce company called Foxtrot from September 2021 to September 2022 as a Frontend Engineer.
          </p>
          <span>Some of my accomplishments </span>
          <p>
            At Foxtrot I was able to take on several features, fix many bugs, and fix, rewrite, and write many tests. 
            One of my biggests projects that I was able to accomplish with my time there was the{" "}
            <Link href="https://foxtrotco.com/stores/chicago" passHref>
              <ExperienceHighlight
                aria-label="Foxtrot"
                target="_blank"
                rel="noreferrer noopener"
              >
                Store's page
              </ExperienceHighlight>
            </Link>{" "}.
          </p>
          <p>
            On this project I worked closely with Design, QA and another engineer to bring this feature to live.
            In this project we can view all of the stores in{" "} 
            <Link href="https://foxtrotco.com/stores/chicago" passHref>
              <ExperienceHashtag
                aria-label="Foxtrot-List"
                target="_blank"
                rel="noreferrer noopener"
              >
                List View
              </ExperienceHashtag>
            </Link>{" "} 
            
            and we can nagivate through different regions to render a new set of srtores. 
            We can also change the view to{" "}  
            <Link href="https://foxtrotco.com/stores/chicago" passHref>
              <ExperienceHashtag
                aria-label="Foxtrot-map-view"
                target="_blank"
                rel="noreferrer noopener"
              >
                #Map View
              </ExperienceHashtag>
            </Link>.
          </p>
        </div>
      </ExperienceArticle>
    </ExperienceContainer>
  );
}

export default React.forwardRef(Experience);
