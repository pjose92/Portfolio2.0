import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiStyledcomponents,
  SiTailwindcss,
  SiSass,
  SiVuedotjs,
  SiRedux,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiMysql,
  SiTableau,
  SiPandas,
  SiJest,
  SiPostman,
  SiStorybook,
  SiGit,
  SiGithub,
  SiDocker,
  SiJenkins,
  SiGithubactions,
  SiVercel,
  SiFigma,
  SiJira,
  SiDatadog,
  SiSentry,
} from "react-icons/si";

import {
  FaAws,
  FaBolt,
  FaRocket,
} from "react-icons/fa";

import {
  FiDatabase,
  FiServer,
  FiBarChart2,
  FiLayers,
} from "react-icons/fi";

import type { Technology } from "@/types";

const techStack: Technology[] = [
  // Frontend Engineering
  {
    id: "react",
    name: "React",
    category: "Frontend Engineering",
    icon: SiReact,
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "Frontend Engineering",
    icon: SiNextdotjs,
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "Frontend Engineering",
    icon: SiTypescript,
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "Frontend Engineering",
    icon: SiJavascript,
  },
  {
    id: "html5",
    name: "HTML5",
    category: "Frontend Engineering",
    icon: SiHtml5,
  },
  {
    id: "css3",
    name: "CSS3",
    category: "Frontend Engineering",
    icon: SiCss3,
  },
  {
    id: "styled-components",
    name: "Styled Components",
    category: "Frontend Engineering",
    icon: SiStyledcomponents,
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "Frontend Engineering",
    icon: SiTailwindcss,
  },
  {
    id: "sass",
    name: "Sass",
    category: "Frontend Engineering",
    icon: SiSass,
  },
  {
    id: "vue",
    name: "Vue.js",
    category: "Frontend Engineering",
    icon: SiVuedotjs,
  },
  {
    id: "redux",
    name: "Redux",
    category: "Frontend Engineering",
    icon: SiRedux,
  },

  // Backend & Integration
  {
    id: "nodejs",
    name: "Node.js",
    category: "Backend & Integration",
    icon: SiNodedotjs,
  },
  {
    id: "express",
    name: "Express.js",
    category: "Backend & Integration",
    icon: SiExpress,
  },
  {
    id: "python",
    name: "Python",
    category: "Backend & Integration",
    icon: SiPython,
  },
  {
    id: "rest-api",
    name: "REST APIs",
    category: "Backend & Integration",
    icon: FiServer,
  },

  // Data & Analytics
  {
    id: "sql",
    name: "SQL",
    category: "Data & Analytics",
    icon: FiDatabase,
  },
  {
    id: "mysql",
    name: "MySQL",
    category: "Data & Analytics",
    icon: SiMysql,
  },
  {
    id: "pandas",
    name: "pandas",
    category: "Data & Analytics",
    icon: SiPandas,
  },
  {
    id: "tableau",
    name: "Tableau",
    category: "Data & Analytics",
    icon: SiTableau,
  },
  {
    id: "power-bi",
    name: "Power BI",
    category: "Data & Analytics",
    icon: FiBarChart2,
  },
  {
    id: "looker",
    name: "Looker",
    category: "Data & Analytics",
    icon: FiBarChart2,
  },

  // Testing & Quality
  {
    id: "jest",
    name: "Jest",
    category: "Testing & Quality",
    icon: SiJest,
  },
  {
    id: "postman",
    name: "Postman",
    category: "Testing & Quality",
    icon: SiPostman,
  },
  {
    id: "storybook",
    name: "Storybook",
    category: "Testing & Quality",
    icon: SiStorybook,
  },

  // DevOps & Cloud
  {
    id: "git",
    name: "Git",
    category: "DevOps & Cloud",
    icon: SiGit,
  },
  {
    id: "github",
    name: "GitHub",
    category: "DevOps & Cloud",
    icon: SiGithub,
  },
  {
    id: "docker",
    name: "Docker",
    category: "DevOps & Cloud",
    icon: SiDocker,
  },
  {
    id: "aws",
    name: "AWS",
    category: "DevOps & Cloud",
    icon: FaAws,
  },
  {
    id: "jenkins",
    name: "Jenkins",
    category: "DevOps & Cloud",
    icon: SiJenkins,
  },
  {
    id: "github-actions",
    name: "GitHub Actions",
    category: "DevOps & Cloud",
    icon: SiGithubactions,
  },
  {
    id: "vercel",
    name: "Vercel",
    category: "DevOps & Cloud",
    icon: SiVercel,
  },

  // Professional Tools
  {
    id: "figma",
    name: "Figma",
    category: "Professional Tools",
    icon: SiFigma,
  },
  {
    id: "jira",
    name: "Jira",
    category: "Professional Tools",
    icon: SiJira,
  },
  {
    id: "shortcut",
    name: "Shortcut",
    category: "Professional Tools",
    icon: FaBolt,
  },
  {
    id: "launchdarkly",
    name: "LaunchDarkly",
    category: "Professional Tools",
    icon: FaRocket,
  },
  {
    id: "datadog",
    name: "Datadog",
    category: "Professional Tools",
    icon: SiDatadog,
  },
  {
    id: "sentry",
    name: "Sentry",
    category: "Professional Tools",
    icon: SiSentry,
  },
  {
    id: "aem",
    name: "Adobe Experience Manager",
    category: "Professional Tools",
    icon: FiLayers,
  },
];

export default techStack;