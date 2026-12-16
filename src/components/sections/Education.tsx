import { educationList } from "@/data/education";
import { Reveal } from "@/components/ui/Reveal";
import { DrawRule } from "@/components/ui/DrawRule";
import { Illustration } from "@/components/ui/Illustration";
import { DoodleRail } from "@/components/ui/DoodleRail";

export function Education() {
  return (
    <section id="education" className="section-block border-b border-ink/30 bg-[#ece8e1]" aria-labelledby="education-title">
      <DoodleRail names={["books", "sticky", "globe", "lightbulb"]} side="left" />
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-10">
          <Reveal className="min-w-0 lg:col-span-5">
            <p className="page-mark">06 / Campus column</p>
            <div className="mt-4 flex items-start justify-between gap-4">
              <h2
                id="education-title"
                className="mega max-w-[9ch] text-5xl leading-[0.92] md:text-6xl lg:text-5xl xl:text-6xl"
              >
                Education
              </h2>
              <div className="flex shrink-0 items-center gap-2">
                <Illustration name="globe" className="hidden w-12 opacity-70 md:block" />
                <Illustration name="books" className="hidden w-20 opacity-70 sm:block md:w-24" />
              </div>
            </div>
            <DrawRule className="mt-5 max-w-[130px] bg-ink/35" delay={0.1} />
            <p className="mt-5 font-serif text-xl leading-snug text-ink-soft md:text-2xl">
              The academic foundation behind the labs, projects, and technical habits.
            </p>
            <Illustration name="person-typing" className="mt-6 w-44 opacity-80 md:w-56 lg:w-full lg:max-w-[340px]" />
          </Reveal>
          <div className="min-w-0 lg:col-span-7">
            <ol className="space-y-4">
              {educationList.map((item, i) => (
                <Reveal key={item.id} delay={i * 0.08} y={18}>
                  <li className="border border-ink bg-paper/60 p-5 md:p-6">
                    <div className="grid gap-4 md:grid-cols-12 md:gap-6">
                      <div className="min-w-0 md:col-span-5">
                        <p className="kicker text-ink-soft">{item.period}</p>
                        <h3 className="mt-2 font-serif text-2xl leading-tight md:text-3xl">{item.institution}</h3>
                        <p className="mt-1 text-sm text-ink-soft">{item.location}</p>
                      </div>
                      <div className="min-w-0 md:col-span-7 md:border-l md:border-ink/15 md:pl-6">
                        <p className="font-display text-xl uppercase tracking-[-0.02em] md:text-2xl">{item.program}</p>
                        <p className="mt-2 text-sm leading-6 text-ink-soft">{item.degreeDescription}</p>
                        {item.localProgramName ? (
                          <p className="mt-2 font-note text-2xl text-ink-soft md:text-3xl">{item.localProgramName}</p>
                        ) : null}
                        <ul className="mt-3 space-y-1.5 text-sm leading-6 text-ink-soft">
                          {item.notes.map((note) => (
                            <li key={note} className="flex gap-3">
                              <span className="mt-[0.65rem] h-px w-4 shrink-0 bg-ink/50" aria-hidden="true" />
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
