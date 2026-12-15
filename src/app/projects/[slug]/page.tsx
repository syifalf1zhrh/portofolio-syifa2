import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, getVisibleProjects } from "@/lib/projects";
import { ProjectArticle } from "@/components/projects/ProjectArticle";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getVisibleProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.shortDescription,
    openGraph: {
      title: `${project.title} — Syifa Alfi Zahrah`,
      description: project.shortDescription,
      images: [project.coverImage],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <main className="min-h-screen bg-paper px-4 py-8 md:py-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between gap-4 border-b border-ink/20 pb-4">
          <Link href="/#projects" className="line-link text-[0.66rem] font-semibold tracking-[0.2em] uppercase">
            ← Back to projects
          </Link>
          <p className="kicker text-ink-soft">Project detail</p>
        </div>
        <ProjectArticle project={project} />
      </div>
    </main>
  );
}