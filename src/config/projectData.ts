import type { Project } from "@/types";
import { financeProjects } from "./financeData";

const softwareProjects: Project[] = [
  {
    id: 0,
    title: "SP Landscaping",
    type: "Software Engineering",

    description:
      "Designed and developed a responsive business website tailored to client requirements, delivering a streamlined online presence for a landscaping company.",

    image: "/projects/spLandscape.webp",

    caseStudy: {
      objective:
        "Establish a professional online presence for a landscaping business and provide potential customers with an accessible way to explore its services.",

      approach:
        "Translate client requirements into a responsive website with clear navigation, organized content, and a customer-focused interface.",

      implementation:
        "Developed the website using HTML5, CSS3, and JavaScript, with deployment through Netlify.",

      outcome:
        "Delivered a responsive business website that presents the company's services and supports its digital presence.",
    },

    tags: [
      { name: "HTML5", id: "0_0" },
      { name: "CSS3", id: "0_1" },
      { name: "JavaScript", id: "0_2" },
      { name: "Netlify", id: "0_3" },
    ],

    source: "https://github.com/pjose92/project",
    visit: "https://www.thesplandscaping.com/",
    status: "published",
  },

  {
    id: 1,
    title: "Magic Scroll",
    type: "Software Engineering",

    description:
      "Recreated Apple's product storytelling experience through scroll-driven animations and interactive visual transitions. Designed specifically for desktop browsers.",

    image: "/projects/Magic-Scroll.webp",

    caseStudy: {
      objective:
        "Explore how interactive frontend techniques can enhance digital product storytelling and visual engagement.",

      approach:
        "Study scroll-driven product experiences and recreate their visual behavior through coordinated animations and transitions.",

      implementation:
        "Used HTML5, CSS3, and JavaScript to implement scroll-based interactions and visual sequences for desktop browsers.",

      outcome:
        "Created an interactive frontend demonstration showcasing animation techniques and digital product presentation.",
    },

    tags: [
      { name: "HTML5", id: "1_0" },
      { name: "CSS3", id: "1_1" },
      { name: "JavaScript", id: "1_2" },
      { name: "Animation", id: "1_3" },
    ],

    source:
      "https://github.com/pjose92/Apple-Like-Magic-Scroll",

    visit: "https://magicscrolling.netlify.app/",
    status: "published",
  },

  {
    id: 2,
    title: "Password Generator",
    type: "Software Engineering",

    description:
      "Developed an interactive password generation utility with customizable length and character options, emphasizing usability and configurable password creation.",

    image: "/projects/passwordGenerator.webp",

    caseStudy: {
      objective:
        "Develop a configurable utility that allows users to generate passwords based on their preferred length and character options.",

      approach:
        "Translate user-selected preferences into application logic while maintaining a straightforward and accessible interface.",

      implementation:
        "Implemented password generation functionality and interactive controls using HTML5, CSS3, and JavaScript.",

      outcome:
        "Delivered a functional browser-based utility demonstrating configurable application logic and user-focused development.",
    },

    tags: [
      { name: "HTML5", id: "2_0" },
      { name: "CSS3", id: "2_1" },
      { name: "JavaScript", id: "2_2" },
    ],

    source:
      "https://github.com/pjose92/passwordGenerator",

    visit:
      "https://nowpasswordgenerator.netlify.app/",

    status: "published",
  },
];

const analyticsProjects: Project[] = [
  {
    id: 3,
    title: "Global Cybersecurity Analysis",
    type: "Data Analytics",

    description:
      "Built an interactive Tableau dashboard exploring global cybersecurity incidents by attack type, frequency, and geographic region to identify patterns and emerging trends.",

    image: "/projects/cybersec.webp",

    caseStudy: {
      objective:
        "Explore global cybersecurity incidents to better understand the distribution, frequency, and characteristics of reported attacks.",

      approach:
        "Examine incident data across attack categories and geographic regions to identify patterns and support comparative analysis.",

      implementation:
        "Developed an interactive Tableau dashboard combining visualizations of incident frequency, attack types, and geographic distribution.",

      outcome:
        "Created a visual analytical resource for exploring cybersecurity trends and supporting risk-related discussions.",
    },

    tags: [
      { name: "Tableau", id: "3_0" },
      { name: "Data Visualization", id: "3_1" },
      { name: "Exploratory Analysis", id: "3_2" },
      { name: "Risk Analysis", id: "3_3" },
    ],

    visit:
      "https://public.tableau.com/views/CybersecurityAttacks_17439584547950/Dashboard1?:language=en-US&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link",

    featured: true,
    status: "published",
  },

  {
    id: 4,
    title: "Seattle Airbnb Market Analysis",
    type: "Data Analytics",

    description:
      "Analyzed Seattle Airbnb listings through an interactive Tableau dashboard, examining pricing, availability, ratings, and neighborhood-level trends to support rental market analysis.",

    image: "/projects/airbnb.webp",

    caseStudy: {
      objective:
        "Explore the Seattle short-term rental market and understand differences in listing prices, availability, and neighborhood characteristics.",

      approach:
        "Compare listing attributes across geographic areas, pricing levels, availability, and customer ratings.",

      implementation:
        "Developed an interactive Tableau dashboard to visualize rental market characteristics and support comparative market analysis.",

      outcome:
        "Delivered an analytical resource for exploring rental pricing patterns, listing characteristics, and geographic market differences.",
    },

    tags: [
      { name: "Tableau", id: "4_0" },
      { name: "Market Analysis", id: "4_1" },
      { name: "Data Visualization", id: "4_2" },
      { name: "Business Intelligence", id: "4_3" },
      { name: "Pricing Analysis", id: "4_4" },
    ],

    visit:
      "https://public.tableau.com/views/AirBnb-SeattleProject/Dashboard1?:language=en-US&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link",

    featured: true,
    status: "published",
  },

  {
    id: 5,
    title: "Chicago Public Arrest Data",
    type: "Data Analytics",

    description:
      "Processed and cleaned a public dataset exceeding 2 GB using Python and pandas, addressing data inconsistencies, formatting issues, and unnecessary records to prepare it for further analysis.",

    image: "/projects/data-analyst-bg.webp",

    caseStudy: {
      objective:
        "Prepare a large public dataset for reliable downstream analysis by addressing data quality and formatting challenges.",

      approach:
        "Identify inconsistencies, unnecessary records, and formatting issues that could affect analytical reliability.",

      implementation:
        "Used Python and pandas to process and clean a public dataset exceeding 2 GB.",

      outcome:
        "Produced a cleaned dataset suitable for further exploration, demonstrating large-scale data preparation and data quality management.",
    },

    tags: [
      { name: "Python", id: "5_0" },
      { name: "pandas", id: "5_1" },
      { name: "Data Cleaning", id: "5_2" },
      { name: "Data Processing", id: "5_3" },
      { name: "Data Quality", id: "5_4" },
    ],

    source:
      "https://github.com/pjose92/Chicago-Public-Arrest-Data",

    status: "published",
  },
];

// Convert finance projects into the shared project format.
// Finance data remains the single source of truth.
const financialProjects: Project[] = financeProjects.map(
  (project) => ({
    id: project.id,
    title: `${project.company} — ${project.title}`,
    type: "Finance",
    description: project.description,
    caseStudy: project.caseStudy,

    tags: project.tags.map((tag, index) => ({
      id: `${project.id}-${index}`,
      name: tag,
    })),

    source: project.repositoryUrl,
    featured: true,

    status: project.repositoryUrl
      ? "published"
      : "pending",
  })
);

const projects: Project[] = [
  ...financialProjects,
  ...analyticsProjects,
  ...softwareProjects,
];

export default projects;
