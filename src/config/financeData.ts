
import {
  FiBarChart2,
  FiTrendingUp,
  FiBriefcase,
  FiDatabase,
} from "react-icons/fi";

import type {
  FinanceEducation,
  FinanceFocus,
  FinanceProject,
} from "@/types/finance";

export const financeEducation: FinanceEducation = {
  degree: "Bachelor of Science in Finance",
  institution: "Western Governors University",
  startDate: "January 2027",
  status: "planned",
};

export const financeFocusAreas: FinanceFocus[] = [
  {
    id: "financial-modeling",
    title: "Financial Modeling",
    description:
      "Developing integrated financial statements, scenario analysis, and financial projections.",
    icon: FiBarChart2,
  },
  {
    id: "fpa",
    title: "Financial Planning & Analysis",
    description:
      "Exploring budgeting, forecasting, variance analysis, and business performance.",
    icon: FiTrendingUp,
  },
  {
    id: "corporate-finance",
    title: "Corporate Finance",
    description:
      "Developing knowledge of business valuation, capital allocation, and financial strategy.",
    icon: FiBriefcase,
  },
  {
    id: "finance-systems",
    title: "Finance Systems",
    description:
      "Applying software engineering and analytics to financial reporting, automation, and decision-making.",
    icon: FiDatabase,
  },
];

export const financeToolkit: string[] = [
  "Excel",
  "SQL",
  "Python",
  "Tableau",
  "Power BI",
  "Financial Modeling",
  "Data Visualization",
];

export const financeProjects: FinanceProject[] = [
  {
    id: "apple-financial-model",
    company: "Apple Inc.",
    ticker: "AAPL",
    title: "Three-Statement Financial Model",
    description:
      "An integrated financial modeling project focused on Apple's income statement, balance sheet, and cash flow statement.",
    tags: [
      "Financial Modeling",
      "Financial Statements",
      "Corporate Finance",
    ],
  },
];
