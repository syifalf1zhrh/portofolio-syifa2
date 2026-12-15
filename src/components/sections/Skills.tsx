import { certifications, languages, skillGroups } from "@/data/skills";
import { Reveal } from "@/components/ui/Reveal";

export function Skills() {
  return (
    <section id="skills" className="section-block border-b border-ink/30" aria-labelledby="skills-title">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="page-mark">05 / Toolkit</p>
              <h2 id="skills-title" className="mega mt-4 text-6xl md:text-7xl">
                Skills
                <span className="block font-note text-[0.55em] normal-case tracking-normal leading-none text-ink-soft">& tools</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-ink-soft lg:col-span-5">
              No percentage bars. Each item includes the context where I met it: practicum, coursework, familiarity, or a topic I am still learning.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-x-10 gap-y-10 lg:grid-cols-2">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.id} delay={gi * 0.05} y={18}>
              <section className="border-t border-ink pt-5" aria-labelledby={`skill-${group.id}`}>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 id={`skill-${group.id}`} className="font-serif text-3xl">{group.category}</h3>
                  <span className="kicker text-ink-soft">0{gi + 1}</span>
                </div>
                <p className="mt-2 text-sm leading-7 text-ink-soft">{group.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item.name} className="border border-ink/35 px-3 py-2">
                      <span className="text-[0.7rem] font-semibold tracking-[0.08em] uppercase">{item.name}</span>
                      <span className="ml-2 text-[0.68rem] text-ink-soft">{item.context}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 grid gap-8 border-t border-ink pt-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7" delay={0.05}>
            <section aria-labelledby="certs-title">
              <p className="kicker text-ink-soft">Courses & certificates</p>
              <h3 id="certs-title" className="mt-3 font-display text-4xl uppercase tracking-[-0.02em]">Learning record</h3>
              <ul className="mt-5 divide-y divide-ink/15 border-t border-b border-ink/15">
                {certifications.map((item) => (
                  <li key={item.title} className="grid gap-1 py-4 md:grid-cols-12 md:gap-4">
                    <p className="font-serif text-xl md:col-span-7">{item.title}</p>
                    <p className="text-sm text-ink-soft md:col-span-3">{item.issuer}</p>
                    <p className="kicker text-ink-soft md:col-span-2 md:text-right">{item.year}</p>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <section className="border border-ink p-6" aria-labelledby="lang-title">
              <p className="kicker text-ink-soft">Languages</p>
              <h3 id="lang-title" className="mt-3 font-display text-4xl uppercase tracking-[-0.02em]">Communication</h3>
              <ul className="mt-6 space-y-5">
                {languages.map((item) => (
                  <li key={item.language} className="border-t border-ink/15 pt-4">
                    <p className="font-serif text-2xl">{item.language}</p>
                    <p className="kicker mt-1 text-ink-soft">{item.proficiency}</p>
                    {item.note ? <p className="mt-2 text-sm leading-7 text-ink-soft">{item.note}</p> : null}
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
