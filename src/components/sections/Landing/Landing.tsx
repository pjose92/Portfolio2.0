
import Link from "next/link";

import {
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiMapPin,
} from "react-icons/fi";

import type { SectionProps } from "@/types";

import contactData from "@/config/contactData";
import socialLinksData from "@/config/socialMediaLinksData";

import {
  LandingSection,
  HeroContainer,
  HeroAvailability,
  AvailabilityDot,
  HeroGreet,
  HeroHeading,
  HeroAccent,
  HeroRole,
  HeroSummary,
  HeroActions,
  HeroPrimaryAction,
  HeroSecondaryAction,
  HeroResumeAction,
  HeroMeta,
  HeroSocialLinks,
  HeroLocation,
  HeroDivider,
} from "./Landing.styles";

function Landing({ id, ref }: SectionProps) {
  return (
    <LandingSection id={id} ref={ref}>
      <HeroContainer>
        {contactData.availability.isAvailable && (
          <HeroAvailability>
            <AvailabilityDot aria-hidden="true" />

            {contactData.availability.label}
          </HeroAvailability>
        )}

        <HeroGreet>
          Hi, I&apos;m {contactData.name}.
        </HeroGreet>

        <HeroHeading>
          Building digital{" "}
          <br />
          experiences that{" "}
          <br />
          <HeroAccent>make an impact.</HeroAccent>
        </HeroHeading>

        <HeroRole>
          Software Engineer
          <span aria-hidden="true"> · </span>
          Solutions Engineer
        </HeroRole>

        <HeroSummary>
          I build scalable, accessible, and user-focused
          applications that bridge technology and business
          needs.
        </HeroSummary>

        <HeroActions>
          <HeroPrimaryAction as={Link} href="/#projects">
            Explore my work
            <FiArrowUpRight aria-hidden="true" />
          </HeroPrimaryAction>

          <HeroSecondaryAction as={Link} href="/#contact">
            Get in touch
          </HeroSecondaryAction>

          <HeroResumeAction
            href={contactData.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View my résumé (opens in a new tab)"
          >
            Résumé
            <FiArrowUpRight aria-hidden="true" />
          </HeroResumeAction>
        </HeroActions>

        <HeroMeta>
          <HeroSocialLinks>
            {socialLinksData.map(({ id, name, url }) => (
              <a
                key={id}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={
                  name === "github"
                    ? "GitHub (opens in a new tab)"
                    : "LinkedIn (opens in a new tab)"
                }
              >
                {name === "github" ? (
                  <FiGithub aria-hidden="true" />
                ) : (
                  <FiLinkedin aria-hidden="true" />
                )}
              </a>
            ))}
          </HeroSocialLinks>

          <HeroDivider aria-hidden="true" />

          <HeroLocation>
            <FiMapPin aria-hidden="true" />
            {contactData.location.short}
          </HeroLocation>
        </HeroMeta>
      </HeroContainer>
    </LandingSection>
  );
}

export default Landing;
