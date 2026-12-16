import Image from "next/image";
import { certifications, languages, skillGroups } from "@/data/skills";
import { Reveal } from "@/components/ui/Reveal";
import { DrawRule } from "@/components/ui/DrawRule";
import { Illustration } from "@/components/ui/Illustration";
import { DoodleRail } from "@/components/ui/DoodleRail";

export function Skills() {
  return (
    <section id="skills" className="section-block border-b border-ink/30" aria-labelledby="skills-title">
      <DoodleRail names={["server", "cable", "coffee", "mouse"]} />
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="page-mark">05 / Toolkit</p>
              <h2 id="skills-title" className="mega mt-3 text-5xl md:text-6xl">
                Skills
                <span className="block font-note text-[0.55em] normal-case tracking-normal leading-none text-ink-soft">& tools</span>
              </h2>
              <DrawRule className="mt-4 max-w-[140px] bg-ink/35" delay={0.1} />
            </div>
            <div className="lg:col-span-5">
              <p className="max-w-sm text-sm leading-6 text-ink-soft">
                No percentage bars. Each item includes the context where I met it: practicum, coursework, familiarity, or a topic I am still learning.
              </p>
              <div className="mt-4 flex items-end gap-3">
                <Illustration name="network" className="w-28 opacity-70 md:w-36" />
                <Illustration name="server" className="hidden w-14 shrink-0 opacity-70 md:block" />
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-x-6 gap-y-6 lg:grid-cols-2">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.id} delay={gi * 0.05} y={18}>
              <section className="border-t border-ink pt-4" aria-labelledby={`skill-${group.id}`}>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 id={`skill-${group.id}`} className="font-serif text-2xl">{group.category}</h3>
                  <span className="kicker text-ink-soft">0{gi + 1}</span>
                </div>
                <p className="mt-1 text-sm leading-6 text-ink-soft">{group.description}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item.name} className="border border-ink/35 px-2 py-1.5">
                      <span className="text-[0.7rem] font-semibold tracking-[0.08em] uppercase">{item.name}</span>
                      <span className="ml-2 text-[0.68rem] text-ink-soft">{item.context}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          ))}
        </div>

        <div className="mt-7 grid gap-5 border-t border-ink pt-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7" delay={0.05}>
            <section aria-labelledby="certs-title">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="kicker text-ink-soft">Courses & certificates</p>
                  <h3 id="certs-title" className="mt-2 font-display text-3xl uppercase tracking-[-0.02em]">Learning record</h3>
                </div>
                <Illustration name="coffee" className="w-16 opacity-70" />
              </div>
              <ul className="mt-4 divide-y divide-ink/15 border-t border-b border-ink/15">
                {certifications.map((item) => (
                  <li key={item.title} className="grid gap-3 py-3 md:grid-cols-12 md:items-start md:gap-4">
                    <div className={item.image ? "md:col-span-6" : "md:col-span-7"}>
                      <p className="font-serif text-lg">{item.title}</p>
                      {item.image ? <p className="mt-2 text-sm text-ink-soft md:hidden">{item.issuer}</p> : null}
                    </div>
                    <p className={`text-sm text-ink-soft ${item.image ? "hidden md:block md:col-span-3" : "md:col-span-3"}`}>{item.issuer}</p>
                    <div className="flex items-start justify-between gap-3 md:col-span-2 md:block">
                      <p className="kicker text-ink-soft md:text-right">{item.year}</p>
                      {item.image ? (
                        <a
                          href={item.image}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-0 block w-24 shrink-0 border border-ink/20 bg-cream md:mt-3 md:ml-auto md:w-full"
                          aria-label={`Open certificate image for ${item.title}`}
                        >
                          <Image
                            src={item.image}
                            alt={item.imageAlt || `${item.title} certificate`}
                            width={320}
                            height={220}
                            className="h-auto w-full bw-image"
                          />
                        </a>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs leading-5 text-ink-soft">
                Certificate images can be added from the CMS (Skills &amp; Certificates).
              </p>
            </section>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <section className="border border-ink p-5" aria-labelledby="lang-title">
              <p className="kicker text-ink-soft">Languages</p>
              <h3 id="lang-title" className="mt-2 font-display text-3xl uppercase tracking-[-0.02em]">Communication</h3>
              <ul className="mt-4 space-y-3">
                {languages.map((item) => (
                  <li key={item.language} className="border-t border-ink/15 pt-3">
                    <p className="font-serif text-xl">{item.language}</p>
                    <p className="kicker mt-1 text-ink-soft">{item.proficiency}</p>
                    {item.note ? <p className="mt-1 text-sm leading-6 text-ink-soft">{item.note}</p> : null}
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
