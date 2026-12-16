import { experiences } from "@/data/experience";
import { Reveal } from "@/components/ui/Reveal";
import { DrawRule } from "@/components/ui/DrawRule";

export function Activities() {
  return (
    <section id="activities" className="section-block border-b border-ink/30" aria-labelledby="activities-title">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="page-mark">07 / Beyond the classroom</p>
              <h2 id="activities-title" className="mega mt-4 text-6xl md:text-7xl">
                Activities
                <span className="block font-serif italic normal-case tracking-normal text-[0.42em] leading-tight text-ink-soft">& experience</span>
              </h2>
              <DrawRule className="mt-6 max-w-[140px] bg-ink/35" delay={0.1} />
            </div>
            <p className="max-w-sm text-sm leading-7 text-ink-soft lg:col-span-5">
              No internship or professional IT job yet. These are community and event roles showing communication, coordination, documentation, and responsibility.
            </p>
          </div>
        </Reveal>

        <ol className="mt-10 border-t border-ink">
          {experiences.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.04} y={14}>
              <li className="grid gap-4 border-b border-ink/20 py-6 md:grid-cols-12 md:gap-6">
                <p className="font-display text-3xl text-ink/30 md:col-span-1">{String(index + 1).padStart(2, "0")}</p>
                <div className="md:col-span-4">
                  <p className="kicker text-ink-soft">{item.kind}</p>
                  <h3 className="mt-2 font-serif text-2xl leading-tight">{item.role}</h3>
                  <p className="mt-2 text-sm font-medium">{item.organization}</p>
                  <p className="mt-1 text-sm text-ink-soft">{item.location} / {item.period}</p>
                </div>
                <div className="md:col-span-7">
                  <p className="text-sm leading-7 text-ink-soft">{item.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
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
