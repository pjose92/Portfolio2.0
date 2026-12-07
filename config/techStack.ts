import {
  SiReact,
  SiNextdotjs,
  SiStyledcomponents,
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiJest,
  SiStorybook,
  SiFigma,
  SiJira,
  SiMysql,
  SiTableau,
  SiPython,
  SiPostgresql,
  SiNodedotjs,
  SiExpress,
} from "react-icons/si";
import type { Technology } from "@/types";
import { FaRocket, FaBolt } from "react-icons/fa";

const techStack: Technology[] = [
  // Frontend
  { id: "0", name: "React.JS", category: "Frontend", icon: SiReact },
  { id: "1", name: "Next.JS", category: "Frontend", icon: SiNextdotjs },
  {
    id: "2",
    name: "Styled-Components",
    category: "Frontend",
    icon: SiStyledcomponents,
  },
  { id: "3", name: "HTML", category: "Frontend", icon: SiHtml5 },
  { id: "4", name: "CSS", category: "Frontend", icon: SiCss3 },
  { id: "5", name: "JavaScript", category: "Frontend", icon: SiJavascript },
  { id: "6", name: "Jest", category: "Frontend", icon: SiJest },
  { id: "7", name: "Storybook", category: "Frontend", icon: SiStorybook },
  { id: "8", name: "Figma", category: "Frontend", icon: SiFigma },
  { id: "9", name: "LaunchDarkly", category: "Frontend", icon: FaRocket },

  // Backend
  { id: "16", name: "Node.js", category: "Backend", icon: SiNodedotjs },
  { id: "17", name: "Express.js", category: "Backend", icon: SiExpress },
  { id: "15", name: "Python", category: "Backend", icon: SiPython },

  // Data
  { id: "12", name: "SQL", category: "Data", icon: SiPostgresql },
  { id: "13", name: "MySQL", category: "Data", icon: SiMysql },
  { id: "14", name: "Tableau", category: "Data", icon: SiTableau },

  // Tools
  { id: "10", name: "Shortcut", category: "Tools", icon: FaBolt },
  { id: "11", name: "Jira", category: "Tools", icon: SiJira },
];

export default techStack;
