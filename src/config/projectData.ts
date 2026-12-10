
import type { Project } from "@/types";
import { financeProjects } from "./financeData";

const softwareProjects: Project[] = [
  {
    id: 0,
    title: "SP Landscaping",
    type: "Software Engineering",
    description:
      "Designed and developed a responsive business website tailored to client requirements, delivering a streamlined online presence for a landscaping company.",
    image: "/projects/spLandscape.png",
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
    image: "/projects/Magic-Scroll.png",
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
    image: "/projects/passwordGenerator.png",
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
    image: "/projects/cybersec.png",
    tags: [
      { name: "Tableau", id: "3_0" },
      { name: "Data Visualization", id: "3_1" },
      { name: "Exploratory Analysis", id: "3_2" },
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
    image: "/projects/airbnb.png",
    tags: [
      { name: "Tableau", id: "4_0" },
      { name: "Market Analysis", id: "4_1" },
      { name: "Data Visualization", id: "4_2" },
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
    image: "/projects/data-analyst-bg.jpg",
    tags: [
      { name: "Python", id: "5_0" },
      { name: "pandas", id: "5_1" },
      { name: "Data Cleaning", id: "5_2" },
      { name: "Data Processing", id: "5_3" },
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
