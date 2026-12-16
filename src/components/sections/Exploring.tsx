"use client";

import { useState } from "react";
import { currentlyExploring } from "@/data/interests";
import { Reveal } from "@/components/ui/Reveal";
import { DrawRule } from "@/components/ui/DrawRule";
import { Illustration } from "@/components/ui/Illustration";
import { DoodleRail } from "@/components/ui/DoodleRail";

export function Exploring() {
  const [activeId, setActiveId] = useState(currentlyExploring[0]?.id ?? "");
  const active = currentlyExploring.find((topic) => topic.id === activeId) ?? currentlyExploring[0];

  return (
    <section id="exploring" className="section-block border-b border-ink/30" aria-labelledby="exploring-title">
      <DoodleRail names={["lightbulb", "magnifier", "plant", "headphones"]} side="left" />
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="page-mark">08 / Now reading</p>
            <h2 id="exploring-title" className="mega mt-3 text-5xl md:text-6xl">
              Currently
              <span className="block font-serif italic normal-case tracking-normal text-[0.42em] leading-tight text-ink-soft">exploring</span>
            </h2>
            <DrawRule className="mt-4 max-w-[140px] bg-ink/35" delay={0.1} />
            <p className="mt-4 text-sm leading-6 text-ink-soft">
              A small study desk. These are learning interests, not finished projects and not professional claims.
            </p>
            <div className="mt-5 flex items-end gap-3">
              <Illustration name="cloud-ai" className="w-28 opacity-70 lg:w-full" />
              <Illustration name="lightbulb" className="hidden w-14 shrink-0 opacity-70 lg:block" />
            </div>
          </Reveal>
          <Reveal className="relative min-w-0 lg:col-span-8" delay={0.08} y={18}>
            <Illustration
              name="sleeping"
              className="illustration--sleeping pointer-events-none absolute -top-10 right-2 z-10 w-40 opacity-90 md:-top-12 md:right-6 md:w-52"
            />
            <div className="border border-ink p-5 pt-8 md:p-6 md:pt-9">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-ink/15 pb-4">
                <div className="flex flex-wrap gap-3" role="tablist" aria-label="Learning topics">
                  {currentlyExploring.map((topic) => {
                    const selected = topic.id === active?.id;
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        className={`min-h-11 border-b px-1 py-1 text-left font-serif text-xl transition-colors md:text-2xl ${selected ? "border-ink text-ink" : "border-transparent text-ink-soft hover:text-ink"}`}
                        onClick={() => setActiveId(topic.id)}
                      >
                        {topic.title}
                      </button>
                    );
                  })}
                </div>
                <Illustration name="cloud-ai" className="w-28 shrink-0 opacity-80 md:w-40" />
              </div>
              {active ? (
                <div className="grid gap-4 pt-5 md:grid-cols-[1fr_auto] md:items-end" role="tabpanel">
                  <div>
                    <p className="kicker text-ink-soft">{active.label}</p>
                    <h3 className="mt-2 font-display text-4xl uppercase tracking-[-0.03em]">{active.title}</h3>
                    <p className="mt-3 max-w-2xl font-serif text-xl leading-relaxed text-ink-soft">{active.note}</p>
                  </div>
                  <Illustration name="server" className="w-32 justify-self-start opacity-75 md:w-40 md:justify-self-end" />
                </div>
              ) : null}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
