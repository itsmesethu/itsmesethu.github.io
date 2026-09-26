import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug, getProjectsWithSlugs, portfolioData } from "@/lib/data";
import { ProjectDetail } from "@/components/sections/ProjectDetail/ProjectDetail";

export function generateStaticParams() {
  return getProjectsWithSlugs().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(props: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const title = `${project.name} — ${portfolioData.hero.name}`;
  const description = project.description.split("\n")[0];

  return {
    title,
    description,
    openGraph: { title, description, type: "article" },
    twitter: { card: "summary", title, description },
  };
}

export default async function ProjectPage(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  return <ProjectDetail project={project} />;
}
