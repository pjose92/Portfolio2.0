
import { FiGithub, FiLinkedin } from "react-icons/fi";

import type { SocialMediaLink } from "@/types";

import { SocialAnchor } from "./SocialLink.styles";

interface SocialLinkProps {
  link: SocialMediaLink;
}

const socialDetails = {
  github: {
    label: "GitHub",
    icon: FiGithub,
  },

  linkedIn: {
    label: "LinkedIn",
    icon: FiLinkedin,
  },
};

function SocialLink({ link }: SocialLinkProps) {
  const { name, url } = link;

  const { label, icon: SocialIcon } =
    socialDetails[name];

  return (
    <SocialAnchor
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (opens in a new tab)`}
    >
      <SocialIcon aria-hidden="true" />
    </SocialAnchor>
  );
}

export default SocialLink;
