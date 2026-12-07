import socialLinksData from "@/config/socialMediaLinksData";
import SocialLink from "@/components/common/SocialLink";
import { AsideSocialContainer } from "./NavSocialMedia.styles";

function NavSocialMedia() {
  return (
    <AsideSocialContainer>
      {socialLinksData.map((link) => (
        <SocialLink key={link.id} link={link} />
      ))}
    </AsideSocialContainer>
  );
}

export default NavSocialMedia;
