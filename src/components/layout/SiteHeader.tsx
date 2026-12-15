"use client";

import { useState } from "react";
import { navigation, issue } from "@/data/navigation";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-ink/80 bg-paper/92 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <a href="#cover" className="leading-none">
          <span className="block font-display text-2xl tracking-[0.08em] uppercase">{issue.magazine}</span>
          <span className="kicker text-ink-soft">Issue {issue.number} / {issue.place}</span>
        </a>
        <nav className="hidden items-center gap-5 lg:flex" aria-label="Sections">
          {navigation.map((item) => (
            <a key={item.id} href={item.href} className="kicker line-link text-ink-soft hover:text-ink">
              {item.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="min-h-11 border border-ink px-4 text-[0.66rem] font-semibold tracking-[0.2em] uppercase lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Index"}
        </button>
      </div>
      {open ? (
        <nav id="mobile-nav" className="border-t border-ink/30 bg-paper px-4 py-4 lg:hidden" aria-label="Sections">
          <ul className="grid gap-1">
            {navigation.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className="block min-h-11 border-b border-ink/10 py-2 font-serif text-2xl"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
