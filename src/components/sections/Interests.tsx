import { technicalInterests } from "@/data/interests";
import { Reveal } from "@/components/ui/Reveal";
import { DrawRule } from "@/components/ui/DrawRule";
import { Illustration } from "@/components/ui/Illustration";
import { DoodleRail } from "@/components/ui/DoodleRail";

export function Interests() {
  return (
    <section id="interests" className="section-block border-b border-ink/30" aria-labelledby="interests-title">
      <DoodleRail names={["magnifier", "globe", "lightbulb", "mouse"]} />
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="page-mark">03 / Index</p>
            <h2 id="interests-title" className="mega mt-3 text-5xl md:text-6xl">
              Areas
              <span className="block italic normal-case tracking-normal font-serif text-[0.45em] leading-tight text-ink-soft">of practice & curiosity</span>
            </h2>
            <DrawRule className="mt-4 max-w-[140px] bg-ink/35" delay={0.1} />
            <p className="mt-4 max-w-sm text-sm leading-6 text-ink-soft">
              A clear line between lab practice and topics I am still studying. Cloud and AI remain learning interests, not claimed professional skills.
            </p>
            <div className="mt-5 flex items-end gap-3">
              <Illustration name="network" className="w-28 opacity-70 lg:w-full" />
              <Illustration name="magnifier" className="hidden w-14 shrink-0 opacity-70 lg:block" />
            </div>
          </Reveal>
          <div className="lg:col-span-8">
            <ol className="divide-y divide-ink/20 border-t border-b border-ink/20">
              {technicalInterests.map((item, index) => (
                <Reveal key={item.id} delay={index * 0.05} y={18}>
                  <li className="grid gap-3 py-4 md:grid-cols-12 md:gap-6">
                    <div className="md:col-span-2">
                      <p className="font-display text-3xl leading-none text-ink/35">{item.number}</p>
                    </div>
                    <div className="md:col-span-7">
                      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                        <h3 className="font-serif text-2xl leading-none md:text-3xl">{item.title}</h3>
                        <span className="kicker text-ink-soft">{item.level}</span>
                      </div>
                      <p className="mt-2 text-sm leading-6 text-ink-soft">{item.summary}</p>
                    </div>
                    <div className="md:col-span-3 md:border-l md:border-ink/15 md:pl-5">
                      <p className="kicker text-ink-soft">Evidence</p>
                      <p className="mt-1 text-sm leading-6">{item.evidence}</p>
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
