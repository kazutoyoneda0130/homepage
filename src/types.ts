export type ProjectStatus = "稼働中" | "開発中";

export type Project = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  status: ProjectStatus;
  url?: string;
};
