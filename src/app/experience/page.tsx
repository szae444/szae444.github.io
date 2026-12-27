import React from "react";
import { EXPERIENCE_LIST } from "@/data/portfolio";

export default function ExperiencePage() {
  return (
    <div className="page-wrap">
      <h1 className="page-h1">experience</h1>
      <p className="page-lead">
        Building applied AI systems, nationwide student platforms, and client storefronts across hackathons and production deployments.
      </p>
      <div className="timeline">
        {EXPERIENCE_LIST.map((e) => (
          <div key={e.org} className="tl-org">
            <div className="tl-rail-col">
              <div className="tl-monogram">{e.mono}</div>
              <div className="tl-line" />
            </div>
            <div>
              <h2 className="tl-company">{e.org}</h2>
              <p className="tl-sub">{e.meta}</p>
              <h3 className="tl-role">{e.role}</h3>
              <p className="tl-dates">{e.dates}</p>
              <p className="tl-copy">{e.copy}</p>
              <div className="pill-wrap">
                {e.skills.map((s) => (
                  <span key={s} className="mono-pill">{s}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
