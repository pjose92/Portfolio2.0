export interface Experience {
  id: number;
  company: string;
  url: string;
  type: string;
  title: string;
  summary: string;
  jobs: string[];
  startDate: string;
  endDate: string | null;
  tags: string[];
  logo?: string;
  location?: string;
  featuredLink?: {
    label: string;
    url: string;
  };
}