import { experiences } from "@/data/experience";
import { Reveal } from "@/components/ui/Reveal";
import { DrawRule } from "@/components/ui/DrawRule";
import { Illustration } from "@/components/ui/Illustration";
import { DoodleRail } from "@/components/ui/DoodleRail";

export function Activities() {
  return (
    <section id="activities" className="section-block border-b border-ink/30" aria-labelledby="activities-title">
      <DoodleRail names={["megaphone", "headphones", "clock", "sticky"]} />
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="page-mark">07 / Beyond the classroom</p>
              <div className="flex items-end justify-between gap-4">
                <h2 id="activities-title" className="mega mt-3 text-5xl md:text-6xl">
                  Activities
                  <span className="block font-serif italic normal-case tracking-normal text-[0.42em] leading-tight text-ink-soft">& experience</span>
                </h2>
                <div className="flex shrink-0 items-center gap-2">
                  <Illustration name="megaphone" className="hidden w-14 opacity-70 md:block" />
                  <Illustration name="clock" className="hidden w-20 opacity-70 sm:block" />
                </div>
              </div>
              <DrawRule className="mt-4 max-w-[140px] bg-ink/35" delay={0.1} />
            </div>
            <p className="max-w-sm text-sm leading-6 text-ink-soft lg:col-span-5">
              No internship or professional IT job yet. These are community and event roles showing communication, coordination, documentation, and responsibility.
            </p>
          </div>
        </Reveal>

        <ol className="mt-6 border-t border-ink">
          {experiences.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.04} y={14}>
              <li className="grid gap-3 border-b border-ink/20 py-4 md:grid-cols-12 md:gap-6">
                <p className="font-display text-2xl text-ink/30 md:col-span-1">{String(index + 1).padStart(2, "0")}</p>
                <div className="md:col-span-4">
                  <p className="kicker text-ink-soft">{item.kind}</p>
                  <h3 className="mt-1 font-serif text-xl leading-tight md:text-2xl">{item.role}</h3>
                  <p className="mt-1 text-sm font-medium">{item.organization}</p>
                  <p className="mt-1 text-xs text-ink-soft">{item.location} / {item.period}</p>
                </div>
                <div className="md:col-span-7">
                  <p className="text-sm leading-6 text-ink-soft">{item.description}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {item.transferable.map((skill) => (
                      <li key={skill} className="border border-ink/25 px-2 py-1 text-[0.62rem] font-semibold tracking-[0.12em] uppercase text-ink-soft">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
