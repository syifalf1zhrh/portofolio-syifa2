"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { issue } from "@/data/navigation";

export function MagazineCover() {
  const [visible, setVisible] = useState(false);
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    const seen = window.sessionStorage.getItem("magazine-opened");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!seen && !reduce) setVisible(true);
  }, []);

  const openMagazine = () => {
    if (opening) return;
    window.sessionStorage.setItem("magazine-opened", "1");
    setOpening(true);
    window.setTimeout(() => setVisible(false), 1600);
  };

  if (!visible) return null;

  return (
    <div
      className={`mag-cover ${opening ? "is-opening" : ""}`}
      aria-label="Magazine cover introduction"
      role="dialog"
      aria-modal="true"
    >
      <div className="mag-cover-stage">
        <p className="mag-cover-hint">{issue.magazine} / Portfolio issue</p>

        <div className={`mag-book ${opening ? "is-opening" : ""}`} aria-hidden={opening ? "true" : undefined}>
          <div className="mag-sheet mag-sheet-left">
            <div className="mag-page mag-page-inside-left">
              <div className="mag-inside-top">
                <p className="cover-kicker">Inside this issue</p>
                <p className="mag-inside-vol">Vol. {issue.number} / 2026</p>
              </div>

              <div className="mag-inside-profile">
                <div className="mag-inside-photo">
                  <Image
                    src={profile.portraitImage}
                    alt={profile.portraitAlt}
                    fill
                    sizes="280px"
                    className="object-cover object-top grayscale"
                    priority
                  />
                </div>
                <p className="mag-inside-label">Profile</p>
                <p className="mag-inside-name">{profile.name}</p>
                <p className="mag-inside-role">IT Support &amp; Infrastructure</p>
              </div>

              <div className="mag-inside-bottom">
                <p>{issue.place}</p>
                <p>{issue.kicker}</p>
              </div>
            </div>
          </div>

          <div className="mag-sheet mag-sheet-right">
            <div className="mag-page mag-page-cover">
              <div className="mag-cover-bg" aria-hidden="true">
                <Image
                  src={profile.heroImage}
                  alt=""
                  fill
                  sizes="(min-width: 900px) 45vw, 92vw"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="mag-cover-overlay" aria-hidden="true" />

              <div className="mag-cover-content">
                <div>
                  <p className="cover-kicker">{issue.magazine} / Portfolio Issue / {issue.place}</p>
                  <div className="cover-line" />
                  <div className="cover-meta">
                    <span>Vol. {issue.number}</span>
                    <span>{issue.kicker}</span>
                    <span>2026</span>
                  </div>
                </div>

                <div className="mag-cover-center">
                  <p className="cover-kicker" style={{ marginBottom: ".75rem" }}>A personal editorial portfolio</p>
                  <h1 className="cover-name">
                    Syifa
                    <span className="script">Alfi</span>
                    Zahrah
                  </h1>
                  <p className="mag-cover-deck">{profile.headline}</p>
                </div>

                <div>
                  <div className="cover-line" />
                  <div className="cover-meta" style={{ marginBottom: "0.5rem" }}>
                    <span>IT Support / Infrastructure</span>
                    <span>UGM</span>
                    <span>Yogyakarta</span>
                  </div>
                  <button type="button" className="cover-open-btn" onClick={openMagazine}>
                    Open the issue
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mag-spine" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
