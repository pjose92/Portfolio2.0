import {
  LandingSection,
  IntroductionContainer,
  HeroGreet,
  HeroName,
  HeroDoing,
  HeroSummary,
  HeroActions,
  HeroContainer,
} from "./Landing.styles";
import Link from "next/link";
import React from "react";

function Landing(props, ref) {
  return (
    <LandingSection props={props} ref={ref}>
      <IntroductionContainer>
        <HeroContainer>
          <HeroGreet>Hi there, my name is</HeroGreet>
          <HeroName>Jose Perez Guerrero</HeroName>
          <HeroDoing>Let&apos;s build things together.</HeroDoing>
          <HeroSummary>
            Frontend Engineer based in Chicago. <br />
            {/* I&apos;m currently working as a Frontend Engineer at Foxtrot. */}
          </HeroSummary>
          <HeroActions>
            <Link href="https://docs.google.com/document/d/14wHyRBLSzkqMdSVVo5pgYPOPM74IW8BTFRcnyfbyw58/edit">
              <a
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download Jose's resume">
                Download My Resume
              </a>
            </Link>
            <Link href="mailto:pjose14.jp38@yahoo.com.com" passHref={true}>
              <a rel="noopener noreferrer" aria-label="Contact Jose via email">
                Contact Me
              </a>
            </Link>
          </HeroActions>
        </HeroContainer>
      </IntroductionContainer>
    </LandingSection>
  );
}

export default Landing;
