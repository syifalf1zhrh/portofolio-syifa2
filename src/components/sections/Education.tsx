import { educationList } from "@/data/education";
import { Reveal } from "@/components/ui/Reveal";
import { DrawRule } from "@/components/ui/DrawRule";

export function Education() {
  return (
    <section id="education" className="section-block border-b border-ink/30 bg-[#ece8e1]" aria-labelledby="education-title">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="page-mark">06 / Campus column</p>
            <h2 id="education-title" className="mega mt-4 text-6xl md:text-7xl">Education</h2>
            <DrawRule className="mt-6 max-w-[140px] bg-ink/35" delay={0.1} />
            <p className="mt-6 font-serif text-2xl leading-snug text-ink-soft">
              The academic foundation behind the labs, projects, and technical habits.
            </p>
          </Reveal>
          <div className="lg:col-span-8">
            <ol className="space-y-6">
              {educationList.map((item, i) => (
                <Reveal key={item.id} delay={i * 0.08} y={18}>
                  <li className="border border-ink bg-paper/60 p-6 md:p-8">
                    <div className="grid gap-5 md:grid-cols-12">
                      <div className="md:col-span-4">
                        <p className="kicker text-ink-soft">{item.period}</p>
                        <h3 className="mt-3 font-serif text-3xl leading-tight">{item.institution}</h3>
                        <p className="mt-2 text-sm text-ink-soft">{item.location}</p>
                      </div>
                      <div className="md:col-span-8 md:border-l md:border-ink/15 md:pl-6">
                        <p className="font-display text-2xl uppercase tracking-[-0.02em]">{item.program}</p>
                        <p className="mt-2 text-sm leading-7 text-ink-soft">{item.degreeDescription}</p>
                        {item.localProgramName ? (
                          <p className="mt-3 font-note text-3xl text-ink-soft">{item.localProgramName}</p>
                        ) : null}
                        <ul className="mt-4 space-y-2 text-sm leading-7 text-ink-soft">
                          {item.notes.map((note) => (
                            <li key={note} className="flex gap-3">
                              <span className="mt-[0.7rem] h-px w-4 shrink-0 bg-ink/50" aria-hidden="true" />
                              <span>{note}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
