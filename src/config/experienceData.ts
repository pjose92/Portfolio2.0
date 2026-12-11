import type { Experience } from "@/types";

const experiencesData: Experience[] = [
  {
    id: 2,
    company: "Fareva",
    url: "https://www.fareva.com",
    type: "Full-time",
    title: "Wastewater Treatment Plant Operator",
    location: "Morton Grove, IL",

    summary:
      "Responsible for monitoring and analyzing industrial wastewater treatment processes, applying quantitative analysis, technical troubleshooting, and data-driven decision-making to support operational efficiency and environmental compliance.",

    jobs: [
      "Analyze treatment parameters, including pH, flow rates, chemical dosage, and wastewater characteristics, to guide operational decisions.",

      "Conduct laboratory jar tests and evaluate chemical treatment effectiveness to determine appropriate process adjustments.",

      "Perform quantitative calculations to determine chemical dosing requirements based on wastewater volumes and treatment conditions.",

      "Monitor equipment performance, identify operational abnormalities, and troubleshoot technical issues to support process reliability.",

      "Maintain operational records, track treatment volumes, and communicate process conditions and equipment status to management and team members.",

      "Support environmental compliance through process monitoring, accurate documentation, and adherence to established operating procedures.",
    ],

    startDate: "2026-08-31",
    endDate: null,

    tags: [
      "Quantitative Analysis",
      "Operations Analysis",
      "Process Control",
      "Data Interpretation",
      "Technical Troubleshooting",
      "Operational Reporting",
      "Regulatory Compliance",
      "Process Optimization",
    ],
  },

  {
    id: 0,
    company: "iCrossing",
    url: "https://www.icrossing.com",
    type: "Full-time",
    title: "Frontend Software Engineer",

    summary:
      "Developed enterprise digital solutions for marketing and e-commerce clients, translating business requirements into scalable web applications while collaborating with engineering and technical management teams.",

    jobs: [
      "Translated design specifications and business requirements into responsive, high-fidelity user interfaces for marketing and e-commerce websites.",

      "Collaborated with backend developers to integrate frontend functionality and support reliable, cross-browser digital experiences.",

      "Partnered with technical managers to evaluate project requirements, estimate development efforts, coordinate deliverables, and communicate project progress.",

      "Analyzed and resolved technical issues while maintaining application quality and alignment with project requirements.",
    ],

    startDate: "2023-01-16",
    endDate: "2025-01-30",

    tags: [
      "Frontend Engineering",
      "JavaScript",
      "HTML5",
      "CSS3",
      "E-commerce",
      "Requirements Analysis",
      "Project Estimation",
      "Technical Problem Solving",
      "Cross-functional Collaboration",
    ],
  },

  {
    id: 1,
    company: "Foxtrot Market",
    url: "https://foxtrotco.com",
    type: "Full-time",
    title: "Frontend Software Engineer",

    summary:
      "Contributed to technology-driven retail and e-commerce solutions, developing customer-facing functionality and supporting application reliability through analytical troubleshooting, automated testing, and cross-functional collaboration.",

    jobs: [
      "Developed customer-facing features and resolved application issues across the e-commerce platform to support digital retail operations.",

      "Collaborated with designers, QA engineers, and software engineers to translate product requirements into functional application features.",

      "Contributed to the development of an interactive store locator featuring regional filtering, list views, and map views.",

      "Wrote and refactored automated tests using Jest to support application reliability, maintainability, and software quality.",

      "Investigated application defects and implemented technical solutions to address identified issues.",
    ],

    startDate: "2021-09-27",
    endDate: "2022-09-16",

    tags: [
      "Frontend Engineering",
      "JavaScript",
      "Jest",
      "E-commerce",
      "Digital Retail",
      "Automated Testing",
      "Technical Analysis",
      "Product Development",
      "Cross-functional Collaboration",
    ],
  },
];

export default experiencesData;