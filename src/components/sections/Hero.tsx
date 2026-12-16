import { profile } from "@/data/profile";
import { issue } from "@/data/navigation";
import { ProjectImage } from "@/components/ui/ProjectImage";
import { Reveal } from "@/components/ui/Reveal";
import { DrawRule } from "@/components/ui/DrawRule";
import { Illustration } from "@/components/ui/Illustration";
import { DoodleRail } from "@/components/ui/DoodleRail";

export function Hero() {
  return (
    <section id="cover" className="section-block overflow-hidden border-b border-ink/30 pt-10 md:pt-14" aria-labelledby="cover-title">
      <DoodleRail names={["person-typing", "server", "mouse", "cable"]} />
      <div className="mx-auto max-w-6xl px-4">
        <Reveal y={14}>
          <div className="flex items-end justify-between gap-4 pb-3">
            <div>
              <p className="kicker text-ink-soft">{issue.magazine} / Personal Portfolio</p>
              <p className="mt-1 font-serif text-lg italic text-ink-soft">A black-and-white editorial issue by {profile.name}</p>
            </div>
            <div className="hidden items-center gap-3 md:flex">
              <Illustration name="person-typing" className="w-14 opacity-70" />
              <Illustration name="clock" className="w-12 opacity-70" />
              <div className="text-right">
                <p className="kicker text-ink-soft">Vol. {issue.number}</p>
                <p className="kicker mt-1 text-ink-soft">{issue.place} / 2026</p>
              </div>
            </div>
          </div>
        </Reveal>
        <DrawRule className="bg-ink" />

        <div className="grid gap-6 pt-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal delay={0.05} y={24}>
              <p className="kicker text-ink-soft">The internship issue</p>
            </Reveal>
            <Reveal delay={0.1} y={40} blur>
              <h1 id="cover-title" className="mega mt-3 text-[15vw] sm:text-7xl lg:text-[7rem]">
                Syifa
                <span className="block font-note text-[0.52em] normal-case tracking-normal leading-[0.9] text-ink-soft">Alfi</span>
                Zahrah
              </h1>
            </Reveal>
            <Reveal delay={0.2} y={18}>
              <div className="mt-6 grid gap-5 border-t border-ink/30 pt-5 md:grid-cols-[1fr_auto] md:items-end">
                <div>
                  <p className="max-w-xl font-serif text-xl leading-snug md:text-2xl">{profile.headline}</p>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-ink-soft">{profile.introduction}</p>
                </div>
                <div className="flex flex-col gap-3 md:items-start">
                  <a
                    href="#projects"
                    className="lift-btn inline-flex min-h-11 items-center justify-center border border-ink bg-ink px-6 py-3 text-[0.68rem] font-semibold tracking-[0.2em] text-paper uppercase"
                  >
                    View selected work
                  </a>
                  <a
                    href={profile.cvPath}
                    download
                    className="lift-btn inline-flex min-h-11 items-center justify-center border border-ink px-6 py-3 text-[0.68rem] font-semibold tracking-[0.2em] text-ink uppercase"
                  >
                    Download CV
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal className="relative lg:col-span-5" delay={0.16} x={24} y={0}>
            <div className="grid grid-cols-[auto_1fr] gap-4 items-stretch">
              <p className="vertical-label hidden self-center sm:block">IT Support / Infrastructure / Student Portfolio</p>
              <figure className="editorial-frame overflow-hidden">
                <div className="relative">
                  <ProjectImage
                    src={profile.heroImage}
                    alt={profile.heroImageAlt}
                    className="aspect-[5/6] w-full bw-image"
                    priority
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/45 to-transparent p-5 text-paper">
                    <p className="kicker text-paper/75">Cover story</p>
                    <p className="mt-1 font-serif text-2xl italic">{profile.heroCaption}</p>
                  </div>
                </div>
                <figcaption className="flex items-center justify-between gap-4 border-t border-ink px-4 py-3">
                  <span className="kicker text-ink-soft">Issue 01 / Cover still</span>
                  <span className="scroll-cue font-note text-2xl text-ink-soft" aria-hidden="true">
                    <span className="scroll-cue-line" />
                    scroll
                  </span>
                </figcaption>
              </figure>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.28} y={10}>
          <div className="mt-7 grid gap-3 border-t border-ink pt-4 md:grid-cols-4">
            {[
              ["Focus", profile.careerDirection],
              ["Status", profile.availability],
              ["Based in", profile.location],
              ["Contact", profile.email],
            ].map(([label, value]) => (
              <div key={label} className="border-t border-ink/20 pt-3 md:border-t-0 md:pt-0">
                <p className="kicker text-ink-soft">{label}</p>
                <p className="mt-2 text-sm leading-relaxed break-words">{value}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="marquee mt-7" aria-hidden="true">
        <div className="marquee-track">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="marquee-item">
              IT SUPPORT <span className="marquee-dot" /> NETWORKING <span className="marquee-dot" /> LINUX <span className="marquee-dot" /> TROUBLESHOOTING <span className="marquee-dot" /> CLOUD LEARNING <span className="marquee-dot" /> AI CURIOSITY <span className="marquee-dot" /> UGM <span className="marquee-dot" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
