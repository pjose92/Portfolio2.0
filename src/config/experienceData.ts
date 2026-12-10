
import type { Experience } from "@/types";

const experiencesData: Experience[] = [
  {
    id: 0,
    company: "iCrossing",
    url: "https://www.icrossing.com",
    type: "Full-time",
    title: "Frontend Software Engineer",

    summary:
      "Developed scalable digital experiences for marketing and e-commerce clients, collaborating with engineering and technical management teams to deliver high-quality web solutions.",

    jobs: [
      "Developed responsive, high-fidelity user interfaces for marketing and e-commerce websites.",

      "Collaborated with backend developers to integrate frontend functionality and maintain cross-browser compatibility.",

      "Partnered with technical managers to estimate development efforts, coordinate deliverables, and communicate project progress.",

      "Identified and resolved technical issues while maintaining development quality and project requirements.",
    ],

    startDate: "2023-01-16",
    endDate: "2025-01-30",

    tags: [
      "JavaScript",
      "HTML5",
      "CSS3",
      "Responsive Design",
      "E-commerce",
      "Cross-functional Collaboration",
      "Technical Problem Solving",
    ],
  },

  {
    id: 1,
    company: "Foxtrot Market",
    url: "https://foxtrotco.com",
    type: "Full-time",
    title: "Frontend Software Engineer",

    summary:
      "Contributed to digital retail and e-commerce experiences, developing customer-facing features and improving application reliability through testing and bug resolution.",

    jobs: [
      "Developed customer-facing features and resolved application bugs across the e-commerce platform.",

      "Collaborated with designers, QA engineers, and software engineers to deliver new functionality.",

      "Contributed to the development of an interactive store locator featuring regional filtering, list views, and map views.",

      "Wrote and refactored automated tests using Jest to support application reliability and maintainability.",
    ],

    startDate: "2021-09-27",
    endDate: "2022-09-16",

    tags: [
      "JavaScript",
      "Jest",
      "E-commerce",
      "Frontend Development",
      "Automated Testing",
      "UI Development",
      "Cross-functional Collaboration",
    ],
  },
];

export default experiencesData;
