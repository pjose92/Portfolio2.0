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
            I was a Frontend Engineer at Foxtrot, an e-commerce company, from
            September 2021 to September 2022.
          </p>
          <span>Some of my accomplishments </span>
          <p>
            During my time at Foxtrot, I contributed to a number of features and
            resolved numerous bugs. I also wrote and rewrote various tests. One
            of my major projects was the{" "}
            <Link href="https://foxtrotco.com/stores/chicago" passHref>
              <ExperienceHighlight
                aria-label="Foxtrot"
                target="_blank"
                rel="noreferrer noopener">
                Store's page
              </ExperienceHighlight>
            </Link>{" "}
            , which I collaborated on with Designers, QA, and other engineering
            team members. This feature allows users to view all stores in{" "}
            <Link href="https://foxtrotco.com/stores/chicago" passHref>
              <ExperienceHashtag
                aria-label="Foxtrot-List"
                target="_blank"
                rel="noreferrer noopener">
                List View
              </ExperienceHashtag>
            </Link>{" "}
            and navigate through different regions to display a new set of
            stores. They can also switch to{" "}
            <Link href="https://foxtrotco.com/stores/chicago" passHref>
              <ExperienceHashtag
                aria-label="Foxtrot-map-view"
                target="_blank"
                rel="noreferrer noopener">
                Map View
              </ExperienceHashtag>
            </Link>
            . It was a rewarding experience to bring this feature to life.
            {/* At Foxtrot I was able to take on several features,
            fix many bugs, and fix, rewrite, and write many tests. One of my
            biggests projects that I was able to accomplish with my time there
            was the{" "}
            <Link href="https://foxtrotco.com/stores/chicago" passHref>
              <ExperienceHighlight
                aria-label="Foxtrot"
                target="_blank"
                rel="noreferrer noopener">
                Store's page
              </ExperienceHighlight>
            </Link>{" "}
            .
          </p>
          <p>
            On this project I worked closely with Design, QA and another
            engineer to bring this feature to live. In this project we can view
            all of the stores in{" "}
            <Link href="https://foxtrotco.com/stores/chicago" passHref>
              <ExperienceHashtag
                aria-label="Foxtrot-List"
                target="_blank"
                rel="noreferrer noopener">
                List View
              </ExperienceHashtag>
            </Link>{" "}
            and we can nagivate through different regions to render a new set of
            srtores. We can also change the view to{" "}
            <Link href="https://foxtrotco.com/stores/chicago" passHref>
              <ExperienceHashtag
                aria-label="Foxtrot-map-view"
                target="_blank"
                rel="noreferrer noopener">
                #Map View
              </ExperienceHashtag>
            </Link>
            . */}
          </p>
        </div>
      </ExperienceArticle>
    </ExperienceContainer>
  );
}

export default React.forwardRef(Experience);
