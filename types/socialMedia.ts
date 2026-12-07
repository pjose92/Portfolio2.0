
export type SocialMediaPlatform =
  | "github"
  | "linkedIn";

export interface SocialMediaLink {
  id: string;
  name: SocialMediaPlatform;
  url: string;
}
