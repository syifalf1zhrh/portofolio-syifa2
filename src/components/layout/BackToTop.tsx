"use client";

import { useEffect, useState } from "react";

export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      type="button"
      className="fixed right-4 bottom-4 z-40 min-h-11 border border-ink bg-paper px-4 py-2 text-[0.66rem] font-semibold tracking-[0.2em] uppercase text-ink"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >Top</button>
  );
}
