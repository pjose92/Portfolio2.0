
import Link from "next/link";

import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiArrowUp,
} from "react-icons/fi";

import contactData, {
  contactEmailUrl,
} from "@/config/contactData";

import socialLinksData from "@/config/socialMediaLinksData";
import navLinksData from "@/config/navLinksData";

import {
  FooterContainer,
  FooterInner,
  FooterTop,
  FooterBrand,
  FooterLogo,
  FooterName,
  FooterTagline,
  FooterSocialContainer,
  FooterSocialLink,
  FooterNavigation,
  FooterNavigationList,
  FooterNavigationLink,
  FooterBottom,
  FooterCopyright,
  FooterTechnology,
  BackToTop,
} from "./Footer.styles";

function Footer() {
  const currentYear = new Date().getUTCFullYear();

  return (
    <FooterContainer>
      <FooterInner>
        <FooterTop>
          <FooterBrand>
            <FooterLogo
              as={Link}
              href="/#home"
              aria-label={`${contactData.name} — Home`}
            >
              JP<span>.</span>
            </FooterLogo>

            <FooterName>
              {contactData.name}
            </FooterName>

            <FooterTagline>
              {contactData.tagline}
            </FooterTagline>
          </FooterBrand>

          <FooterSocialContainer>
            {socialLinksData.map(({ id, name, url }) => (
              <FooterSocialLink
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
              </FooterSocialLink>
            ))}

            <FooterSocialLink
              href={contactEmailUrl}
              aria-label="Send me an email"
            >
              <FiMail aria-hidden="true" />
            </FooterSocialLink>
          </FooterSocialContainer>
        </FooterTop>

        <FooterNavigation aria-label="Footer navigation">
          <FooterNavigationList>
            {navLinksData.map(({ id, name, url }) => (
              <li key={id}>
                <FooterNavigationLink
                  as={Link}
                  href={url}
                >
                  {name}
                </FooterNavigationLink>
              </li>
            ))}
          </FooterNavigationList>
        </FooterNavigation>

        <FooterBottom>
          <div>
            <FooterCopyright>
              &copy; {currentYear} {contactData.name}.
            </FooterCopyright>

            <FooterTechnology>
              Built with Next.js, TypeScript &amp; Styled
              Components.
            </FooterTechnology>
          </div>

          <BackToTop as={Link} href="/#home">
            Back to top
            <FiArrowUp aria-hidden="true" />
          </BackToTop>
        </FooterBottom>
      </FooterInner>
    </FooterContainer>
  );
}

export default Footer;
