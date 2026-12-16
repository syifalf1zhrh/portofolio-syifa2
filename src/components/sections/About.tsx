import { profile } from "@/data/profile";
import { ProjectImage } from "@/components/ui/ProjectImage";
import { Reveal } from "@/components/ui/Reveal";
import { DrawRule } from "@/components/ui/DrawRule";
import { Illustration } from "@/components/ui/Illustration";

export function About() {
  return (
    <section id="about" className="section-block border-b border-ink/30" aria-labelledby="about-title">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="page-mark">02 / Editor&apos;s letter</p>
            <h2 id="about-title" className="mega mt-4 text-6xl md:text-7xl">
              About
              <span className="block font-note text-[0.55em] normal-case tracking-normal leading-none text-ink-soft">the person</span>
            </h2>
            <DrawRule className="mt-6 max-w-[140px] bg-ink/35" delay={0.1} />
            <figure className="editorial-frame mt-8 overflow-hidden">
              <ProjectImage src={profile.portraitImage} alt={profile.portraitAlt} className="aspect-[4/5] w-full bw-image" />
              <figcaption className="border-t border-ink px-4 py-3 text-sm text-ink-soft">
                Portrait slot. Replace <code>public/images/profile/</code> when a real photo is ready. No generated face is used.
              </figcaption>
            </figure>
          </Reveal>

          <div className="lg:col-span-7 lg:pt-16">
            <div className="flex items-end justify-between gap-4">
              <Reveal delay={0.08} y={18}>
                <p className="pull-quote max-w-3xl">
                  A student learning the real shape of systems, support, and responsibility.
                </p>
              </Reveal>
              <Illustration name="desk" className="hidden w-28 shrink-0 opacity-70 lg:block" />
            </div>
            <div className="mt-8 grid gap-8 md:grid-cols-[1fr_220px]">
              <div className="space-y-5 text-base leading-8 text-ink-soft">
                {profile.aboutParagraphs.map((paragraph, i) => (
                  <Reveal key={paragraph.slice(0, 24)} delay={0.1 + i * 0.08} y={16}>
                    <p className={i === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:mt-2 first-letter:font-display first-letter:text-7xl first-letter:leading-[0.75] first-letter:text-ink" : ""}>
                      {paragraph}
                    </p>
                  </Reveal>
                ))}
              </div>
              <Reveal delay={0.2} y={16}>
                <aside className="border-t border-b border-ink py-5 md:border md:px-5">
                  <p className="kicker text-ink-soft">Studies</p>
                  <p className="mt-3 font-serif text-xl leading-snug">{profile.academicBackground}</p>
                  <div className="mt-5 border-t border-ink/20 pt-4">
                    <p className="kicker text-ink-soft">Direction</p>
                    <p className="mt-2 text-sm leading-relaxed">{profile.careerDirection}</p>
                  </div>
                  <p className="mt-6 font-note text-3xl text-ink-soft">Still learning, on purpose.</p>
                </aside>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
