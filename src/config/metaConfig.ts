import type { SiteMetadata } from "@/types";

import brandingData from "./brandingData";
import contactData from "./contactData";
import socialMediaLinksData from "./socialMediaLinksData";

const metaTag: SiteMetadata = {
  language: "en_US",

  title: brandingData.seo.title,

  description: brandingData.seo.description,

  keywords: brandingData.seo.keywords.join(", "),

  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://jperezguerrero.com",

  name: contactData.name,

  location: contactData.location.city,

  email: contactData.email,

  github_account:
    socialMediaLinksData.find(
      (link) => link.name === "github"
    )?.url ?? "",

  type: "website",
};

export default metaTag;