import React from "react";
import Link from "next/link";
import { 
  ExperienceContainer, 
  AboutArticle,
  AboutContainer,
  AboutHighlight,
  AboutHashtag,
  AboutTechnologies,
  AboutListItem,
  AboutListContainer, } from "./Experience.styles";
function Experience(props, ref) {
  return (
    <ExperienceContainer id={props.id} ref={ref}>
      <h2 className="title-count">Experiences</h2>
      <AboutArticle>
        <div className="about-summary">
          <p>
            I worked for an e-commerce company called Foxtrot from September 2021 to September 2022 as a Frontend Engineer.
          </p>
          <span>Some of my accomplishments </span>
          <p>
            At Foxtrot I was able to take on several features, fix many bugs, and fix, rewrite, and write many tests. 
            One of my biggests projects that I was able to accomplish with my time there was the{" "}
            <Link href="https://foxtrotco.com/stores/chicago" passHref>
              <AboutHighlight
                aria-label="Foxtrot"
                target="_blank"
                rel="noreferrer noopener"
              >
                Store's page
              </AboutHighlight>
            </Link>{" "}.
          </p>
          <p>
            On this project I worked closely with Design, QA and another engineer to bring this feature to live.
            In this project we can view all of the stores in{" "} 
            <Link href="https://foxtrotco.com/stores/chicago" passHref>
              <AboutHashtag
                aria-label="Foxtrot-List"
                target="_blank"
                rel="noreferrer noopener"
              >
                List View
              </AboutHashtag>
            </Link>{" "} 
            
            and we can nagivate through different regions to render a new set of srtores. 
            We can also change the view to{" "}  
            <Link href="https://foxtrotco.com/stores/chicago" passHref>
              <AboutHashtag
                aria-label="Foxtrot-map-view"
                target="_blank"
                rel="noreferrer noopener"
              >
                #Map View
              </AboutHashtag>
            </Link>.
          </p>
        </div>
      </AboutArticle>
    </ExperienceContainer>
  );
}

export default React.forwardRef(Experience);
