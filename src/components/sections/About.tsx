import { profile } from "@/data/profile";
import { ProjectImage } from "@/components/ui/ProjectImage";
import { Reveal } from "@/components/ui/Reveal";
import { DrawRule } from "@/components/ui/DrawRule";
import { Illustration } from "@/components/ui/Illustration";
import { DoodleRail } from "@/components/ui/DoodleRail";

export function About() {
  return (
    <section id="about" className="section-block border-b border-ink/30" aria-labelledby="about-title">
      <DoodleRail names={["sticky", "plant", "headphones", "coffee"]} side="left" />
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="page-mark">02 / Editor&apos;s letter</p>
            <h2 id="about-title" className="mega mt-3 text-5xl md:text-6xl">
              About
              <span className="block font-note text-[0.55em] normal-case tracking-normal leading-none text-ink-soft">the person</span>
            </h2>
            <DrawRule className="mt-4 max-w-[140px] bg-ink/35" delay={0.1} />
            <figure className="editorial-frame mt-5 overflow-hidden">
              <ProjectImage src={profile.portraitImage} alt={profile.portraitAlt} className="aspect-[5/6] w-full bw-image" />
              <figcaption className="border-t border-ink px-3 py-2 text-xs text-ink-soft">
                Portrait slot. Replace <code>public/images/profile/</code> when a real photo is ready. No generated face is used.
              </figcaption>
            </figure>
          </Reveal>

          <div className="lg:col-span-7 lg:pt-6">
            <div className="flex items-end justify-between gap-4">
              <Reveal delay={0.08} y={18}>
                <p className="pull-quote max-w-3xl">
                  A student learning the real shape of systems, support, and responsibility.
                </p>
              </Reveal>
              <div className="flex shrink-0 items-center gap-2">
                <Illustration name="sticky" className="hidden w-14 opacity-70 md:block" />
                <Illustration name="desk" className="w-20 opacity-70 sm:w-28" />
              </div>
            </div>
            <div className="mt-5 grid gap-5 md:grid-cols-[1fr_200px]">
              <div className="space-y-4 text-sm leading-7 text-ink-soft">
                {profile.aboutParagraphs.map((paragraph, i) => (
                  <Reveal key={paragraph.slice(0, 24)} delay={0.1 + i * 0.08} y={16}>
                    <p className={i === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.75] first-letter:text-ink" : ""}>
                      {paragraph}
                    </p>
                  </Reveal>
                ))}
              </div>
              <Reveal delay={0.2} y={16}>
                <aside className="border-t border-b border-ink py-4 md:border md:px-4">
                  <div className="flex items-start justify-between gap-2">
                    <p className="kicker text-ink-soft">Studies</p>
                    <Illustration name="coffee" className="w-12 opacity-70" />
                  </div>
                  <p className="mt-2 font-serif text-lg leading-snug">{profile.academicBackground}</p>
                  <div className="mt-4 border-t border-ink/20 pt-3">
                    <p className="kicker text-ink-soft">Direction</p>
                    <p className="mt-1 text-sm leading-relaxed">{profile.careerDirection}</p>
                  </div>
                  <p className="mt-4 font-note text-2xl text-ink-soft">Still learning, on purpose.</p>
                </aside>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
