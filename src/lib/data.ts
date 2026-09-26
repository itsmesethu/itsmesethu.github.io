import rawData from "@/data/data.json";
import type { PortfolioData, ProjectItem } from "@/types/portfolio";

export const portfolioData = rawData as PortfolioData;

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export interface ProjectWithSlug extends ProjectItem {
  slug: string;
  index: number;
}

export function getProjectsWithSlugs(): ProjectWithSlug[] {
  return portfolioData.projects.list.map((project, index) => ({
    ...project,
    slug: slugify(project.name),
    index,
  }));
}

export function getProjectBySlug(slug: string): ProjectWithSlug | undefined {
  return getProjectsWithSlugs().find((project) => project.slug === slug);
}
