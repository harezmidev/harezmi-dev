export type ProjectStatus = "Idea" | "WIP" | "Beta" | "Shipped" | "Archived";

export interface Project {
  slug: string;
  title: string;
  description: string;
  status: ProjectStatus;
  tags: string[];
  stack: string[];
  demoUrl?: string;
  repoUrl?: string;
  xThreadUrl?: string;
  featured?: boolean;
  date: string;
  content?: string;
}

export interface Writing {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  content?: string;
  readingTime?: string;
}

export interface Prompt {
  slug: string;
  title: string;
  description: string;
  model: string;
  category: string;
  tags: string[];
  featured?: boolean;
  date: string;
  promptText: string;
  content?: string;
}
