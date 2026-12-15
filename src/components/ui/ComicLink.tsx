"use client";

import { useState, type ReactNode } from "react";

export function ComicLink({
  href,
  children,
  sound = "CLICK!",
  className = "",
  download,
  external,
}: {
  href: string;
  children: ReactNode;
  sound?: string;
  className?: string;
  download?: boolean;
  external?: boolean;
}) {
  const [pop, setPop] = useState(false);

  return (
    <a
      href={href}
      download={download ? true : undefined}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={`relative inline-flex min-h-11 items-center justify-center border border-ink bg-ink px-5 py-3 text-[0.68rem] font-semibold tracking-[0.2em] text-paper uppercase hover:bg-transparent hover:text-ink ${className}`}
      onClick={() => {
        setPop(true);
        window.setTimeout(() => setPop(false), 650);
      }}
    >
      {children}
      {pop ? (
        <span className="sfx" aria-hidden="true">
          {sound}
        </span>
      ) : null}
    </a>
  );
}
