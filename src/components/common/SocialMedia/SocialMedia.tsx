import {
  SocialMediaContainer,
  SocialMediaList,
} from "./SocialMedia.styles";

import socialLinksData from "@/config/socialMediaLinksData";
import SocialLink from "../SocialLink";

function SocialMedia() {
  return (
    <SocialMediaContainer>
      <SocialMediaList>
        {socialLinksData.map((link) => (
          <SocialLink key={link.id} link={link} />
        ))}
      </SocialMediaList>
    </SocialMediaContainer>
  );
}

export default SocialMedia;
