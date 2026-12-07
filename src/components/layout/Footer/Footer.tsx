import {
  FooterContainer,
  FooterLink,
  FooterSocialContainer,
} from "./Footer.styles";
import socialLinksData from "@/config/socialMediaLinksData";
import { getSocialIcon } from "@/components/common/SocialMedia/SocialMediaIcon";
import Button from "@/components/ui/Button/Button";

function Footer() {
  return (
    <FooterContainer>
      <FooterSocialContainer>
        {socialLinksData &&
          socialLinksData.map(({ id, url, name }) => (
            <Button
              key={id}
              style={{ transitionDelay: `${100}ms` }}
              as="a"
              ariaLabel={name}
              href={url}
              className={`${name}Button`}
              backgroundColor="#151b27"
              size="xs"
              shape="rounded">
              {getSocialIcon(name)}
            </Button>
          ))}
      </FooterSocialContainer>
      <FooterLink
        aria-label="Portfolio to Github"
        href="https://github.com/pjose92"
        target="_blank"
        rel="noreferrer noopener">
        <p>Built by Jose Perez Guerrero &copy;2026</p>
        <p>NextJS ~ Styled Components</p>
      </FooterLink>
    </FooterContainer>
  );
}

export default Footer;
