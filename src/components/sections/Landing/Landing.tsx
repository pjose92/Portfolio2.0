import Link from "next/link";

import { FiArrowUpRight, FiGithub, FiLinkedin, FiMapPin } from "react-icons/fi";

import type { SectionProps } from "@/types";

import brandingData from "@/config/brandingData";
import contactData from "@/config/contactData";
import socialLinksData from "@/config/socialMediaLinksData";
import ResumeSelector from "@/components/common/ResumeSelector";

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

        <HeroGreet>Hi, I&apos;m {contactData.name}.</HeroGreet>

        {/* Professional brand headline */}
        <HeroHeading>
          {brandingData.headline.primary} <br />
          {brandingData.headline.secondary} <br />
          <HeroAccent>{brandingData.headline.accent}</HeroAccent>
        </HeroHeading>

        {/* Professional role labels */}
        <HeroRole>
          {brandingData.roles[0]}
          <span aria-hidden="true"> · </span>
          {brandingData.roles[1]}
        </HeroRole>

        <HeroSummary>{brandingData.summary}</HeroSummary>

        <HeroActions>
          <HeroPrimaryAction as={Link} href="/#projects">
            Explore my work
            <FiArrowUpRight aria-hidden="true" />
          </HeroPrimaryAction>

          <HeroSecondaryAction as={Link} href="/#contact">
            Get in touch
          </HeroSecondaryAction>

          <ResumeSelector label="Résumés" />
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
                }>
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
