import {
  FooterContainer,
  FooterLink,
  FooterSocialContainer,
} from "./Footer.styles";

import socialLinksData from "@/config/socialMediaLinksData";
import SocialLink from "@/components/common/SocialLink";

function Footer() {
  return (
    <FooterContainer>
      <FooterSocialContainer>
        {socialLinksData.map((link) => (
          <SocialLink key={link.id} link={link} />
        ))}
      </FooterSocialContainer>

      <FooterLink
        aria-label="Portfolio to Github"
        href="https://github.com/pjose92"
        target="_blank"
        rel="noreferrer noopener"
      >
        <p>Built by Jose Perez Guerrero &copy;2026</p>
        <p>NextJS ~ Styled Components</p>
      </FooterLink>
    </FooterContainer>
  );
}

export default Footer;
