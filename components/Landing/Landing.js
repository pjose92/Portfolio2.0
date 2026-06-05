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
            Frontend Software Engineer building scalable eCommerce, data dashboards, and user-focused web applications.<br />
            {/* I&apos;m currently working as a Software Engineer and Data Analyst at Foxtrot. */}
          </HeroSummary>
          <HeroActions>
            <Link
              href="https://docs.google.com/document/d/14wHyRBLSzkqMdSVVo5pgYPOPM74IW8BTFRcnyfbyw58/edit"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get my Resume">
              
                Get My Resume
              
            </Link>
            <Link
              href="mailto:pjose14.jp38@yahoo.com"
              passHref={true}
              rel="noopener noreferrer"
              aria-label="Contact Jose">
              
                Contact Jose
              
            </Link>
          </HeroActions>
        </HeroContainer>
      </IntroductionContainer>
    </LandingSection>
  );
}
export default React.forwardRef(Landing);
