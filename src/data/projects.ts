import data from "./content/projects.json";

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export type ProjectPresentation = "poster" | "comic" | "spread";

/**
 * One object = one project on the site.
 * Copy an object, edit the fields, save. No new React component is required.
 * Set active to false to hide a project without deleting it.
 * Leave githubUrl or liveUrl as "" when you do not have that link.
 */
export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  purpose: string;
  category: string;
  period: string;
  contribution: string[];
  technologies: string[];
  status: string;
  featured: boolean;
  active: boolean;
  presentation?: ProjectPresentation;
  coverImage: string;
  gallery: ProjectImage[];
  githubUrl?: string;
  liveUrl?: string;
  links?: ProjectLink[];
}

export const projects: ProjectItem[] = data.projects as unknown as ProjectItem[];
