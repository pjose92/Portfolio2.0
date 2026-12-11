import {
  FiCode,
  FiLayers,
  FiBarChart2,
  FiTrendingUp,
} from "react-icons/fi";

import brandingData from "./brandingData";

const aboutData = {
  heading: {
    eyebrow: "About me",

    title: "Bridging technology, data, and business.",

    description:
      "A multidisciplinary professional with an engineering foundation and a business-focused mindset.",
  },

  introduction: [
    {
      id: "professional-background",

      content:
        "I'm a Chicago-based software engineer with professional experience developing web applications, building digital experiences, and collaborating with cross-functional teams to deliver technology solutions.",
    },
    {
      id: "analytical-mindset",

      content:
        "My interests extend beyond software development. I enjoy understanding how businesses operate, leveraging data to uncover meaningful insights, and using technology to improve business performance.",
    },
    {
      id: "professional-evolution",

      content:
        "As I expand my expertise into finance, I'm developing practical skills in financial modeling, corporate finance, and financial analysis. My goal is to connect engineering, analytics, and finance to solve complex business challenges.",
    },
  ],

  competencies: [
    {
      id: "engineering",

      title: "Software Engineering",

      description:
        brandingData.pillars.engineering.description,

      icon: FiCode,
    },
    {
      id: "solutions",

      title: "Solutions Engineering",

      description:
        "Connecting technical capabilities with business requirements to deliver practical, user-focused solutions.",

      icon: FiLayers,
    },
    {
      id: "analytics",

      title: "Data & Analytics",

      description:
        brandingData.pillars.analytics.description,

      icon: FiBarChart2,
    },
    {
      id: "finance",

      title: "Finance & Business",

      description:
        brandingData.pillars.finance.description,

      icon: FiTrendingUp,
    },
  ],

  technologies: {
    title: "Technical expertise",

    description:
      "Technologies and tools I use across software development, data analytics, system integration, and business solutions.",
  },
} as const;

export default aboutData;