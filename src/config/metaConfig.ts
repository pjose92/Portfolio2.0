import type { SiteMetadata } from "@/types";

import brandingData from "./brandingData";
import contactData from "./contactData";

const metaTag: SiteMetadata = {
  name: contactData.name,

  title: brandingData.seo.title,

  description: brandingData.seo.description,

  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://www.jperezguerrero.com"
  ).replace(/\/+$/, ""),

  language: "en",

  locale: "en_US",

  type: "website",

  image: {
    path: "/og-image.png",
    width: 1200,
    height: 630,
    alt: "Jose Perez Guerrero — Engineering, Analytics and Finance",
  },

  themeColor: "#FFFFFF",
};

export default metaTag;