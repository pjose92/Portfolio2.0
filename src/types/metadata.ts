export interface SiteMetadata {
  name: string;
  title: string;
  description: string;
  url: string;
  language: string;
  locale: string;
  type: "website";

  image: {
    path: string;
    width: number;
    height: number;
    alt: string;
  };

  themeColor: string;
}