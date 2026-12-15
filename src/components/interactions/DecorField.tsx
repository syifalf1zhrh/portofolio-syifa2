"use client";

import { useEffect, useState } from "react";

export function DecorField() {
  const [shift, setShift] = useState({ x: 0, y: 0 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    setEnabled(!reduce && fine);
    if (reduce || !fine) return;

    const onMove = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 18;
      const y = (event.clientY / window.innerHeight - 0.5) * 14;
      setShift({ x, y });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[2] hidden overflow-hidden lg:block" aria-hidden="true">
      <span
        className="absolute top-28 left-[8%] h-3 w-3 rounded-full border border-ink/40"
        style={{ transform: `translate(${shift.x}px, ${shift.y}px)` }}
      />
      <span
        className="absolute top-40 right-[12%] text-ink/35"
        style={{ transform: `translate(${shift.x * -0.6}px, ${shift.y * 0.4}px)` }}
      >
        <svg width="42" height="42" viewBox="0 0 42 42" fill="currentColor">
          <path d="M21 0l3.2 14.2L38 12l-9 11 12 6-15.2 1.2L29 42l-8-12-8 12 3.2-11.8L1 29l12-6L4 12l13.8 2.2z" />
        </svg>
      </span>
    </div>
  );
}
