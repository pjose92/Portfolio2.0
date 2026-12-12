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
      "An integrated Excel financial model analyzing Apple's FY2024–FY2026 historical performance and developing driver-based financial forecasts for FY2027–FY2029. Includes financial statement integration, scenario analysis, sensitivity analysis, and reconciliation controls.",

    repositoryUrl:
      "https://github.com/pjose92/Apple-Inc.-Three-Statement-Financial-Model",

    caseStudy: {
      objective:
        "Develop an integrated financial model to analyze Apple's historical financial performance, forecast future operating results, and evaluate the impact of changing business assumptions.",

      approach:
        "Analyzed historical financial statements from Apple's FY2026 SEC Form 10-K and developed driver-based forecasts using separate Products and Services revenue assumptions, profitability metrics, working capital, capital expenditures, and financing assumptions.",

      implementation:
        "Built a 14-worksheet Excel model containing 502 formula cells, integrated income statement, balance sheet, and cash flow projections, financial dashboards, editable assumptions, Bear/Base/Bull operating scenarios, sensitivity analysis, and financial reconciliation controls.",

      outcome:
        "The illustrative FY2027 base case projects $526.9 billion in revenue and $174.3 billion in operating income. The saved workbook documents 58 historical source line-item matches and nine passing forecast reconciliation checks. Forecasts are independent educational estimates and do not represent Apple management guidance.",
    },

    tags: [
      "Microsoft Excel",
      "Financial Modeling",
      "Financial Statement Analysis",
      "FP&A",
      "Financial Forecasting",
      "Scenario Analysis",
      "Sensitivity Analysis",
      "SEC Filings",
    ],
  },
];
