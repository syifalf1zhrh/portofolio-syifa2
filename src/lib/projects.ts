import { projects, type ProjectItem } from "@/data/projects";

export function hasUrl(value?: string): value is string {
  return Boolean(value && value.trim().length > 0 && value.trim() !== "#");
}

export function getVisibleProjects(): ProjectItem[] {
  return projects.filter((project) => project.active);
}

export function getFeaturedProjects(): ProjectItem[] {
  return getVisibleProjects().filter((project) => project.featured);
}

export function getSupportingProjects(): ProjectItem[] {
  return getVisibleProjects().filter((project) => !project.featured);
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return getVisibleProjects().find((project) => project.slug === slug);
}

export function projectImages(project: ProjectItem) {
  if (project.gallery.length > 0) return project.gallery;
  if (project.coverImage) {
    return [{ src: project.coverImage, alt: project.title, caption: project.shortDescription }];
  }
  return [];
}
