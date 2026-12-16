"use client";

import { useEffect, useId, useRef, useState } from "react";
import { getFeaturedProjects, getSupportingProjects } from "@/lib/projects";
import type { ProjectItem } from "@/data/projects";
import { ProjectImage } from "@/components/ui/ProjectImage";
import { ProjectArticle } from "@/components/projects/ProjectArticle";
import { Reveal } from "@/components/ui/Reveal";
import { DrawRule } from "@/components/ui/DrawRule";
import { Illustration } from "@/components/ui/Illustration";
import { DoodleRail } from "@/components/ui/DoodleRail";

function StoryCard({
  project,
  onOpen,
  index,
}: {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
  index: number;
}) {
  const reversed = index % 2 === 1;
  return (
    <article className="group grid gap-0 border-t border-ink/25 py-5 lg:grid-cols-12 lg:gap-6 lg:py-6">
      <div className={`lg:col-span-7 ${reversed ? "lg:order-2" : ""}`}>
        <button type="button" onClick={() => onOpen(project)} className="block w-full text-left" aria-label={`Open ${project.title} details`}>
          <div className="editorial-frame overflow-hidden">
            <ProjectImage src={project.coverImage} alt={`${project.title} cover`} className="aspect-[16/9] w-full bw-image" />
          </div>
        </button>
      </div>
      <div className={`lg:col-span-5 ${reversed ? "lg:order-1" : ""}`}>
        <div className="flex h-full flex-col justify-center">
          <p className="kicker text-ink-soft">{String(index + 1).padStart(2, "0")} / {project.category}</p>
          <h3 className="mt-2 font-display text-4xl leading-[0.9] tracking-[-0.03em] uppercase md:text-5xl">{project.title}</h3>
          <p className="mt-3 font-serif text-lg leading-relaxed text-ink-soft">{project.shortDescription}</p>
          <p className="mt-2 text-sm leading-6 text-ink-soft">{project.status}</p>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
            {project.technologies.slice(0, 4).map((tech) => (
              <li key={tech} className="kicker border-b border-ink/25 pb-1 text-ink-soft">
                {tech}
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              className="lift-btn min-h-11 border border-ink bg-ink px-5 py-3 text-[0.66rem] font-semibold tracking-[0.2em] text-paper uppercase"
              onClick={() => onOpen(project)}
            >
              Open story
            </button>
            <a
              className="lift-btn inline-flex min-h-11 items-center border border-ink px-5 py-3 text-[0.66rem] font-semibold tracking-[0.2em] uppercase"
              href={`/projects/${project.slug}`}
            >
              Full page
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const featured = getFeaturedProjects();
  const supporting = getSupportingProjects();
  const [open, setOpen] = useState<ProjectItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <section id="projects" className="section-block border-b border-ink/30" aria-labelledby="projects-title">
      <DoodleRail names={["terminal", "person-typing", "mouse", "server"]} side="left" />
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="grid gap-5 pb-4 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="page-mark">04 / Selected stories</p>
              <h2 id="projects-title" className="mega mt-3 text-5xl md:text-7xl">
                Project
                <span className="block font-serif italic normal-case tracking-normal text-[0.42em] leading-tight text-ink-soft">editorials</span>
              </h2>
            </div>
            <div className="flex items-end justify-between gap-4 lg:col-span-4">
              <p className="max-w-sm text-sm leading-6 text-ink-soft">
                Academic work and practicum labs. Every project here is based on real files, coursework, or documented contributions. New active entries can be added from the project data file.
              </p>
              <div className="flex shrink-0 items-center gap-2">
                <Illustration name="person-typing" className="hidden w-14 opacity-70 md:block" />
                <Illustration name="projects" className="w-20 opacity-70" />
              </div>
            </div>
          </div>
          <DrawRule className="bg-ink" delay={0.1} />
        </Reveal>

        <div className="mt-2">
          {featured.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.06} y={24}>
              <StoryCard project={project} index={i} onOpen={setOpen} />
            </Reveal>
          ))}
        </div>

        {supporting.length > 0 ? (
          <div className="mt-6 border-t border-ink pt-5">
            <div className="flex items-center justify-between gap-4">
              <p className="kicker text-ink-soft">Also in this issue</p>
              <Illustration name="terminal" className="w-20 opacity-70" />
            </div>
            <ul className="mt-4 grid gap-4 md:grid-cols-2">
              {supporting.map((project, i) => (
                <Reveal key={project.id} delay={i * 0.06} y={18}>
                  <li className="border border-ink/20 p-4 hover-lift">
                    <p className="kicker text-ink-soft">{project.category}</p>
                    <h3 className="mt-1 font-serif text-2xl">{project.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-ink-soft">{project.shortDescription}</p>
                    <button type="button" className="mt-3 line-link min-h-11 text-[0.66rem] font-semibold tracking-[0.2em] uppercase" onClick={() => setOpen(project)}>
                      Read notes
                    </button>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        ) : null}
      </div>

      <dialog ref={dialogRef} className="project-dialog" aria-labelledby={titleId} onClose={() => setOpen(null)}>
        {open ? (
          <div className="max-h-[88vh] overflow-y-auto p-5 md:p-8">
            <div className="mb-5 flex items-center justify-between gap-3 border-b border-ink/20 pb-4">
              <p id={titleId} className="kicker text-ink-soft">Project story / {open.category}</p>
              <button type="button" className="min-h-11 border border-ink px-4 text-[0.66rem] font-semibold tracking-[0.18em] uppercase" onClick={() => dialogRef.current?.close()}>
                Close
              </button>
            </div>
            <ProjectArticle project={open} />
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
