
import {
  FiMail,
  FiFileText,
  FiGithub,
  FiLinkedin,
  FiMapPin,
  FiArrowUpRight,
} from "react-icons/fi";

import type { SectionProps } from "@/types";

import SectionHeading from "@/components/ui/SectionHeading";

import contactData, {
  contactEmailUrl,
} from "@/config/contactData";

import socialLinksData from "@/config/socialMediaLinksData";

import {
  ContactSection,
  ContactCard,
  ContactAvailability,
  AvailabilityIndicator,
  ContactCardHeading,
  ContactCardDescription,
  ContactActions,
  ContactPrimaryAction,
  ContactSecondaryAction,
  ContactSocialGrid,
  ContactSocialCard,
  ContactSocialIcon,
  ContactSocialContent,
  ContactSocialTitle,
  ContactSocialDescription,
  ContactLocation,
} from "./Contact.styles";

const socialDetails = {
  github: {
    title: "GitHub",
    description: "Projects and source code",
    icon: FiGithub,
  },
  linkedIn: {
    title: "LinkedIn",
    description: "Professional network",
    icon: FiLinkedin,
  },
};

function Contact({ id, ref }: SectionProps) {
  return (
    <ContactSection
      id={id}
      ref={ref}
      aria-labelledby="contact-heading"
    >
      <SectionHeading
        id="contact-heading"
        eyebrow="Get in touch"
        description="I'm open to opportunities in software engineering, solutions engineering, financial analysis, and roles that bridge technology and business."
      >
        Let&apos;s build something meaningful.
      </SectionHeading>

      <ContactCard>
        {contactData.availability.isAvailable && (
          <ContactAvailability>
            <AvailabilityIndicator aria-hidden="true" />

            {contactData.availability.label}
          </ContactAvailability>
        )}

        <ContactCardHeading>
          Have an opportunity in mind?
        </ContactCardHeading>

        <ContactCardDescription>
          Whether you&apos;re hiring, looking to collaborate,
          or simply want to connect, I&apos;d love to hear
          from you.
        </ContactCardDescription>

        <ContactActions>
          <ContactPrimaryAction href={contactEmailUrl}>
            <FiMail aria-hidden="true" />
            Send me an email
            <FiArrowUpRight aria-hidden="true" />
          </ContactPrimaryAction>

          <ContactSecondaryAction
            href={contactData.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View my résumé (opens in a new tab)"
          >
            <FiFileText aria-hidden="true" />
            View résumé
          </ContactSecondaryAction>
        </ContactActions>
      </ContactCard>

      <ContactSocialGrid>
        {socialLinksData.map(({ id, name, url }) => {
          const details = socialDetails[name];
          const SocialIcon = details.icon;

          return (
            <ContactSocialCard
              key={id}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit my ${details.title} profile (opens in a new tab)`}
            >
              <ContactSocialIcon>
                <SocialIcon aria-hidden="true" />
              </ContactSocialIcon>

              <ContactSocialContent>
                <ContactSocialTitle>
                  {details.title}
                </ContactSocialTitle>

                <ContactSocialDescription>
                  {details.description}
                </ContactSocialDescription>
              </ContactSocialContent>

              <FiArrowUpRight aria-hidden="true" />
            </ContactSocialCard>
          );
        })}
      </ContactSocialGrid>

      <ContactLocation>
        <FiMapPin aria-hidden="true" />
        Based in {contactData.location.full}
      </ContactLocation>
    </ContactSection>
  );
}

export default Contact;
