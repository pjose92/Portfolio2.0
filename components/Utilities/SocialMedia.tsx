
import type { ReactNode } from "react";
import type { SocialMediaPlatform } from "@/types";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

export const getSocialIcon = (
  name: SocialMediaPlatform
): ReactNode => {
  switch (name) {
    case "github":
      return <FaGithub />;

    case "linkedIn":
      return <FaLinkedinIn />;

    default:
      return null;
  }
};
