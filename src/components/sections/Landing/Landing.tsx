
import type { SectionProps } from "@/types";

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

function Landing({ id, ref }: SectionProps) {
  return (
    <LandingSection id={id} ref={ref}>
      <IntroductionContainer>
        <HeroContainer>
          <HeroGreet>Hi there, my name is</HeroGreet>

          <HeroName>Jose Perez Guerrero</HeroName>

          <HeroDoing>Let&apos;s build things together.</HeroDoing>

          <HeroSummary>
            Frontend Software Engineer building scalable eCommerce, data
            dashboards, and user-focused web applications.
            <br />
          </HeroSummary>

          <HeroActions>
            <a
              href="https://docs.google.com/document/d/14wHyRBLSzkqMdSVVo5pgYPOPM74IW8BTFRcnyfbyw58/edit"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get my Resume"
            >
              Get My Resume
            </a>

            <a
              href="mailto:pjose14.jp38@yahoo.com"
              aria-label="Contact Jose"
            >
              Contact Jose
            </a>
          </HeroActions>
        </HeroContainer>
      </IntroductionContainer>
    </LandingSection>
  );
}

export default Landing;
