import Button from "@/components/ui/Button";
import { getSocialIcon } from "../SocialMedia/SocialMediaIcon";
import type { SocialMediaLink } from "@/types";

interface SocialLinkProps {
  link: SocialMediaLink;
}

function SocialLink({ link }: SocialLinkProps) {
  const { name, url } = link;

  return (
    <Button
      as="a"
      href={url}
      ariaLabel={name === "github" ? "GitHub" : "LinkedIn"}
      className={`${name}Button`}
      backgroundColor="#151b27"
      size="xs"
      shape="rounded"
      style={{ transitionDelay: "100ms" }}
    >
      {getSocialIcon(name)}
    </Button>
  );
}

export default SocialLink;
