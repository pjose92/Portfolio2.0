import brandingData from "./brandingData";
import contactData from "./contactData";
import metaTag from "./metaConfig";
import socialMediaLinksData from "./socialMediaLinksData";

const siteUrl = `${metaTag.url}/`;

const personId = `${siteUrl}#person`;
const websiteId = `${siteUrl}#website`;

const structuredData = {
  "@context": "https://schema.org",

  "@graph": [
    {
      "@type": "Person",
      "@id": personId,

      name: contactData.name,

      url: siteUrl,

      description: brandingData.summary,

      homeLocation: {
        "@type": "Place",
        name: contactData.location.full,
      },

      sameAs: socialMediaLinksData.map(
        (profile) => profile.url,
      ),

      knowsAbout: [
        "Software Engineering",
        "Frontend Development",
        "Solutions Engineering",
        "Systems Integration",
        "Data Analytics",
        "Data Visualization",
        "Business Intelligence",
        "Financial Modeling",
        "Financial Statement Analysis",
      ],
    },

    {
      "@type": "WebSite",
      "@id": websiteId,

      url: siteUrl,

      name: `${contactData.name} — Portfolio`,

      description: metaTag.description,

      inLanguage: metaTag.language,

      publisher: {
        "@id": personId,
      },
    },

    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}#profile`,

      url: siteUrl,

      name: metaTag.title,

      description: metaTag.description,

      inLanguage: metaTag.language,

      isPartOf: {
        "@id": websiteId,
      },

      mainEntity: {
        "@id": personId,
      },
    },
  ],
};

export default structuredData;