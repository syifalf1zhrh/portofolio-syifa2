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
    window.setTimeout(() => setVisible(false), 1700);
  };

  if (!visible) return null;

  return (
    <div
      className={`mag-cover ${opening ? "is-opening" : ""}`}
      aria-label="Magazine cover introduction"
      role="dialog"
      aria-modal="true"
    >
      <div className="mag-scene">
        <p className="mag-cover-hint">{issue.magazine} / Click to open</p>

        <div className={`mag-issue ${opening ? "is-opening" : ""}`}>
          {/* Inside page (revealed when cover opens) */}
          <div className="mag-inside" aria-hidden="true">
            <div className="mag-inside-paper">
              <div className="mag-inside-top">
                <p className="mag-inside-kicker">Inside the issue</p>
                <p className="mag-inside-kicker">Vol. {issue.number} / 2026</p>
              </div>

              <div className="mag-inside-grid">
                <div className="mag-inside-photo">
                  <Image
                    src={profile.portraitImage}
                    alt=""
                    fill
                    sizes="320px"
                    className="object-cover object-top grayscale"
                    priority
                  />
                </div>
                <div className="mag-inside-copy">
                  <p className="mag-inside-label">Portfolio of</p>
                  <p className="mag-inside-name">
                    Syifa
                    <span>Alfi Zahrah</span>
                  </p>
                  <div className="mag-inside-rule" />
                  <p className="mag-inside-role">IT Support &amp; Infrastructure</p>
                  <p className="mag-inside-note">{profile.careerDirection}</p>
                </div>
              </div>

              <div className="mag-inside-bottom">
                <span>{issue.place}</span>
                <span>Universitas Gadjah Mada</span>
                <span>{issue.kicker}</span>
              </div>
            </div>
          </div>

          {/* Cover (flips open like a real magazine) */}
          <button
            type="button"
            className={`mag-cover-flip ${opening ? "is-opening" : ""}`}
            onClick={openMagazine}
            aria-label="Open the issue"
          >
            <span className="mag-cover-face mag-cover-front">
              <span className="mag-cover-bg" aria-hidden="true">
                <Image
                  src={profile.heroImage}
                  alt=""
                  fill
                  sizes="(min-width: 900px) 560px, 92vw"
                  className="object-cover"
                  priority
                />
              </span>
              <span className="mag-cover-overlay" aria-hidden="true" />
              <span className="mag-cover-content">
                <span className="mag-cover-top">
                  <span className="cover-kicker">{issue.magazine} / Portfolio Issue / {issue.place}</span>
                  <span className="cover-line" />
                  <span className="cover-meta">
                    <span>Vol. {issue.number}</span>
                    <span>{issue.kicker}</span>
                    <span>2026</span>
                  </span>
                </span>

                <span className="mag-cover-center">
                  <span className="cover-kicker" style={{ marginBottom: ".75rem", display: "block" }}>
                    A personal editorial portfolio
                  </span>
                  <span className="cover-name">
                    Syifa
                    <span className="script">Alfi</span>
                    Zahrah
                  </span>
                  <span className="mag-cover-deck">{profile.headline}</span>
                </span>

                <span className="mag-cover-bottom">
                  <span className="cover-line" />
                  <span className="cover-meta" style={{ marginBottom: "1.1rem" }}>
                    <span>IT Support / Infrastructure</span>
                    <span>UGM</span>
                    <span>Yogyakarta</span>
                  </span>
                  <span className="cover-open-btn" aria-hidden="true">Open the issue</span>
                </span>
              </span>
            </span>

            {/* Back of the cover (seen briefly during flip) */}
            <span className="mag-cover-face mag-cover-back" aria-hidden="true">
              <span className="mag-cover-back-paper">
                <span className="mag-cover-back-inner">
                  <span className="mag-back-label">{issue.magazine}</span>
                  <span className="mag-back-rule" />
                  <span className="mag-back-name">Syifa Alfi Zahrah</span>
                  <span className="mag-back-small">Portfolio Issue / {issue.place}</span>
                </span>
              </span>
            </span>
          </button>
        </div>

        <p className="mag-cover-subhint">Tap the cover to open</p>
      </div>
    </div>
  );
}
