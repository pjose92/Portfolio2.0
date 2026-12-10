
import type { SiteMetadata } from "@/types";

import contactData from "./contactData";
import socialMediaLinksData from "./socialMediaLinksData";

const metaTag: SiteMetadata = {
  language: "en_US",

  title:
    "Jose Perez Guerrero | Software Engineering, Analytics & Finance",

  description:
    "Chicago-based software engineer with experience in frontend development, data analytics, and an expanding focus on financial analysis and business solutions.",

  keywords:
    "Jose Perez Guerrero, Chicago, Software Engineer, Solutions Engineer, Data Analytics, Financial Analysis, Financial Modeling, TypeScript, React, Next.js",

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
