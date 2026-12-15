import type { ProjectItem } from "@/data/projects";
import { hasUrl } from "@/lib/projects";
import { ProjectImage } from "@/components/ui/ProjectImage";

type Props = {
  project: ProjectItem;
  compact?: boolean;
};

export function ProjectArticle({ project, compact = false }: Props) {
  return (
    <article className={compact ? "" : "mx-auto max-w-5xl"}>
      <div className="grid gap-8 border-b border-ink/25 pb-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="kicker text-ink-soft">{project.category} / {project.period}</p>
          <h1 className="mt-3 font-display text-5xl leading-[0.88] tracking-[-0.03em] uppercase md:text-7xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl font-serif text-2xl leading-relaxed text-ink-soft">{project.shortDescription}</p>
        </div>
        <div className="lg:col-span-4 lg:border-l lg:border-ink/15 lg:pl-6">
          <dl className="space-y-4 text-sm">
            <div><dt className="kicker text-ink-soft">Status</dt><dd className="mt-1 leading-7">{project.status}</dd></div>
            <div><dt className="kicker text-ink-soft">Period</dt><dd className="mt-1 leading-7">{project.period}</dd></div>
            <div><dt className="kicker text-ink-soft">Tools</dt><dd className="mt-1 leading-7">{project.technologies.join(", ")}</dd></div>
          </dl>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="editorial-frame overflow-hidden">
            <ProjectImage src={project.coverImage} alt={`${project.title} cover image`} className="aspect-[16/10] w-full bw-image" priority />
          </div>
        </div>
        <div className="lg:col-span-5">
          <p className="kicker text-ink-soft">Overview</p>
          <p className="mt-3 text-sm leading-8 text-ink-soft">{project.fullDescription}</p>
          <div className="mt-6 border-t border-ink/15 pt-5">
            <p className="kicker text-ink-soft">Purpose</p>
            <p className="mt-3 text-sm leading-8 text-ink-soft">{project.purpose}</p>
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-8 border-t border-ink/20 pt-8 lg:grid-cols-12">
        <section className="lg:col-span-7" aria-labelledby={`contrib-${project.id}`}>
          <p id={`contrib-${project.id}`} className="kicker text-ink-soft">My contribution</p>
          <ul className="mt-4 space-y-3">
            {project.contribution.map((item) => (
              <li key={item} className="flex gap-4 text-sm leading-7 text-ink-soft">
                <span className="mt-[0.8rem] h-px w-5 shrink-0 bg-ink/50" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="lg:col-span-5 lg:border-l lg:border-ink/15 lg:pl-6" aria-labelledby={`gal-${project.id}`}>
          <p id={`gal-${project.id}`} className="kicker text-ink-soft">Visual notes</p>
          <div className="mt-4 grid gap-4">
            {project.gallery.map((image) => (
              <figure key={image.src} className="editorial-frame overflow-hidden">
                <ProjectImage src={image.src} alt={image.alt} className="aspect-[16/10] w-full bw-image" />
                {image.caption ? <figcaption className="border-t border-ink/20 px-3 py-2 text-sm leading-6 text-ink-soft">{image.caption}</figcaption> : null}
              </figure>
            ))}
          </div>
        </section>
      </div>

      <div className="mt-8 flex flex-wrap gap-4 border-t border-ink/20 pt-6 text-sm">
        {hasUrl(project.githubUrl) ? (
          <a className="line-link font-semibold tracking-[0.08em] uppercase text-[0.68rem]" href={project.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
        ) : null}
        {hasUrl(project.liveUrl) ? (
          <a className="line-link font-semibold tracking-[0.08em] uppercase text-[0.68rem]" href={project.liveUrl} target="_blank" rel="noreferrer">Live / Demo</a>
        ) : null}
        {project.links?.filter((l) => hasUrl(l.href)).map((l) => (
          <a key={l.href} className="line-link font-semibold tracking-[0.08em] uppercase text-[0.68rem]" href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
        ))}
        {!hasUrl(project.githubUrl) && !hasUrl(project.liveUrl) && !(project.links?.some((l) => hasUrl(l.href))) ? (
          <p className="text-sm text-ink-soft">No public repository or demo link is listed for this entry; the evidence is described on this page.</p>
        ) : null}
      </div>
    </article>
  );
}