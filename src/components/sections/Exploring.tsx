"use client";

import { useState } from "react";
import { currentlyExploring } from "@/data/interests";
import { Reveal } from "@/components/ui/Reveal";
import { DrawRule } from "@/components/ui/DrawRule";
import { Illustration } from "@/components/ui/Illustration";

export function Exploring() {
  const [activeId, setActiveId] = useState(currentlyExploring[0]?.id ?? "");
  const active = currentlyExploring.find((topic) => topic.id === activeId) ?? currentlyExploring[0];

  return (
    <section id="exploring" className="section-block border-b border-ink/30" aria-labelledby="exploring-title">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="page-mark">08 / Now reading</p>
            <h2 id="exploring-title" className="mega mt-4 text-6xl md:text-7xl">
              Currently
              <span className="block font-serif italic normal-case tracking-normal text-[0.42em] leading-tight text-ink-soft">exploring</span>
            </h2>
            <DrawRule className="mt-6 max-w-[140px] bg-ink/35" delay={0.1} />
            <p className="mt-6 text-sm leading-7 text-ink-soft">
              A small study desk. These are learning interests, not finished projects and not professional claims.
            </p>
            <Illustration name="cloud-ai" className="mt-8 w-28 opacity-70 lg:w-full" />
          </Reveal>
          <Reveal className="lg:col-span-8" delay={0.08} y={18}>
            <div className="border border-ink p-6 md:p-8">
              <div className="flex flex-wrap gap-3 border-b border-ink/15 pb-6" role="tablist" aria-label="Learning topics">
                {currentlyExploring.map((topic) => {
                  const selected = topic.id === active?.id;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      className={`min-h-11 border-b px-1 py-2 text-left font-serif text-2xl transition-colors ${selected ? "border-ink text-ink" : "border-transparent text-ink-soft hover:text-ink"}`}
                      onClick={() => setActiveId(topic.id)}
                    >
                      {topic.title}
                    </button>
                  );
                })}
              </div>
              {active ? (
                <div className="pt-8" role="tabpanel">
                  <p className="kicker text-ink-soft">{active.label}</p>
                  <h3 className="mt-4 font-display text-5xl uppercase tracking-[-0.03em]">{active.title}</h3>
                  <p className="mt-5 max-w-2xl font-serif text-2xl leading-relaxed text-ink-soft">{active.note}</p>
                </div>
              ) : null}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
