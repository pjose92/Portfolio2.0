import {
  FiBarChart2,
  FiTrendingUp,
  FiBriefcase,
  FiDatabase,
} from "react-icons/fi";

import type {
  FinanceProfile,
  FinanceEducation,
  FinanceFocus,
  FinanceProject,
} from "@/types/finance";

export const financeProfile: FinanceProfile = {
  heading: {
    eyebrow: "Finance & Business",
    title: "Connecting finance, data, and technology.",
    description:
      "Combining an engineering foundation with financial analysis to better understand business performance and support informed decision-making.",
  },

  introduction:
    "My professional development in finance builds on my background in software engineering, data analytics, and industrial operations. I am developing practical expertise in financial modeling, financial planning, and corporate finance, with a particular interest in leveraging technology to improve financial reporting, analysis, and business performance.",

  careerInterests: [
    "Financial Analysis",
    "Financial Planning & Analysis (FP&A)",
    "Finance Systems",
    "Business Analysis",
  ],
};

export const financeEducation: FinanceEducation = {
  degree: "Bachelor of Science in Finance",
  institution: "Western Governors University",
  startDate: "January 2027",
  status: "planned",
};

export const financeFocusAreas: FinanceFocus[] = [
  {
    id: "financial-modeling",
    title: "Financial Modeling & Analysis",
    description:
      "Developing integrated financial models, analyzing financial statements, and evaluating business performance through financial projections and key metrics.",
    icon: FiBarChart2,
  },
  {
    id: "fpa",
    title: "Financial Planning & Analysis",
    description:
      "Developing skills in budgeting, forecasting, variance analysis, and scenario modeling to support financial planning and business decisions.",
    icon: FiTrendingUp,
  },
  {
    id: "corporate-finance",
    title: "Corporate Finance",
    description:
      "Building knowledge of business valuation, capital allocation, investment evaluation, profitability, and long-term financial strategy.",
    icon: FiBriefcase,
  },
  {
    id: "finance-systems",
    title: "Finance Systems & Automation",
    description:
      "Leveraging software engineering, data analytics, and system integration to support financial reporting, business intelligence, and process automation.",
    icon: FiDatabase,
  },
];

export const financeToolkit: string[] = [
  "Microsoft Excel",
  "SQL",
  "Python",
  "pandas",
  "Tableau",
  "Power BI",
];

export const financeProjects: FinanceProject[] = [
  {
    id: "apple-financial-model",
    company: "Apple Inc.",
    ticker: "AAPL",
    title: "Three-Statement Financial Model",

    description:
      "An independent financial modeling project examining Apple's financial performance through an integrated income statement, balance sheet, and cash flow statement.",

    caseStudy: {
      objective:
        "Develop practical financial modeling skills and examine the relationships between Apple's three primary financial statements.",

      approach:
        "Study the company's financial statements and their relationships within an integrated financial modeling framework.",

      implementation:
        "Developed a three-statement financial model incorporating the income statement, balance sheet, and cash flow statement.",

      outcome:
        "An independent financial modeling project demonstrating the practical application of financial statement analysis and corporate finance concepts. Public documentation is pending.",
    },

    tags: [
      "Financial Modeling",
      "Financial Statement Analysis",
      "Corporate Finance",
      "Three-Statement Modeling",
    ],
  },
];
