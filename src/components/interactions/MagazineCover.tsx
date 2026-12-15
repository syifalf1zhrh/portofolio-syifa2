"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { issue } from "@/data/navigation";

export function MagazineCover() {
  const [visible, setVisible] = useState(false);
  const [turning, setTurning] = useState(false);

  useEffect(() => {
    const seen = window.sessionStorage.getItem("magazine-opened");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!seen && !reduce) setVisible(true);
  }, []);

  const openMagazine = () => {
    window.sessionStorage.setItem("magazine-opened", "1");
    setTurning(true);
    window.setTimeout(() => setVisible(false), 1100);
  };

  if (!visible) return null;

  return (
    <div className={`mag-cover ${turning ? "turning" : ""}`} aria-label="Magazine cover introduction" role="dialog" aria-modal="true">
      <div className="mag-cover-inner">
        <div>
          <p className="cover-kicker">{issue.magazine} / Portfolio Issue / {issue.place}</p>
          <div className="cover-line" />
          <div className="cover-meta">
            <span>Vol. {issue.number}</span>
            <span>{issue.kicker}</span>
            <span>2026</span>
          </div>
        </div>

        <div style={{ padding: "3rem 0" }}>
          <p className="cover-kicker" style={{ marginBottom: ".75rem" }}>A personal editorial portfolio</p>
          <h1 className="cover-name">
            Syifa
            <span className="script">Alfi</span>
            Zahrah
          </h1>
          <p style={{ maxWidth: "34rem", fontSize: ".95rem", lineHeight: 1.8, color: "rgba(244,241,235,.78)", marginTop: "1.25rem" }}>
            {profile.headline}
          </p>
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
  );
}
