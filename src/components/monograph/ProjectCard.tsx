import React from "react";
import Image from "next/image";
import { PortfolioProject } from "@/data/portfolio";

export function ProjectCard({ p }: { p: PortfolioProject }) {
  const isLandscape = p.imageLabel === "DESKTOP INTERFACE PREVIEW";
  return (
    <article className="project-card sheen-card">
      <div className={`project-visual ${isLandscape ? "project-visual--landscape" : ""}`}>
        {p.image ? (
          <div className={`project-device ${isLandscape ? "project-device--preview" : ""}`}>
            <div className="project-device-island" aria-hidden="true" />
            <Image src={p.image} alt={`${p.name} ${p.imageLabel?.toLowerCase() ?? "mobile landing page"}`} fill sizes="(max-width: 700px) 210px, 180px" className="project-device-image" />
          </div>
        ) : (
          <div className="project-visual-placeholder" aria-hidden="true"><span>{p.code}</span></div>
        )}
        <span className="project-visual-label">{p.imageLabel ?? (p.image ? "MOBILE LANDING · 440 × 956" : "PROJECT PREVIEW")}</span>
      </div>
      <div className="project-card-main">
        <div className="project-icon" aria-hidden="true">{p.code}</div>
        <div className="project-body">
          <div className="badge-row">
            <span className="badge-highlight">‹ {p.badge} ›</span>
            {p.tags.map((t) => (
              <span key={t} className="badge-subtle">{t}</span>
            ))}
          </div>
          <h2 className="project-title">{p.name}</h2>
          <p className="project-desc">{p.desc}</p>
          <div className="project-actions">
            {p.repo && (
              <a href={p.repo} target="_blank" rel="noopener noreferrer" className="action-pill">
                GitHub ↗
              </a>
            )}
            {p.live && (
              <a href={p.live} target="_blank" rel="noopener noreferrer" className="action-link">
                {p.live.replace(/^https?:\/\//, "").replace(/\/$/, "")} ↗
              </a>
            )}
          </div>
        </div>
      </div>
      {p.featured && (
        <div className="project-footer">
          <span>HIGHLIGHTS</span>
          {p.featured.map((f) => (
            <span key={f}>· {f}</span>
          ))}
        </div>
      )}
    </article>
  );
}
