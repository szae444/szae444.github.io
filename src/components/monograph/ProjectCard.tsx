import Image from "next/image";
import type { PortfolioProject } from "@/data/portfolio";

export function ProjectCard({ p }: { p: PortfolioProject }) {
  const isLandscape = p.imageLabel === "DESKTOP INTERFACE PREVIEW";
  return (
    <article className="project-card" data-category={p.cat}>
      <div className={`project-visual ${isLandscape ? "project-visual--landscape" : ""}`}>
        {p.image ? (
          <a href={p.image} target="_blank" rel="noopener noreferrer" aria-label={`Open full screenshot of ${p.name} (new tab)`} className={`project-device ${isLandscape ? "project-device--preview" : ""}`}>
            <div className="project-device-island" aria-hidden="true" />
            <Image src={p.image} alt={`${p.name} ${p.imageLabel?.toLowerCase() ?? "mobile landing page"}`} fill sizes="(max-width: 700px) 210px, 180px" className="project-device-image" />
          </a>
        ) : (
          <div className="project-visual-placeholder" aria-hidden="true"><span>{p.code}</span></div>
        )}
        <span className="project-visual-label">{p.imageLabel ?? (p.image ? "MOBILE LANDING · 440 × 956" : "PROJECT PREVIEW")}</span>
      </div>
      <div className="project-card-main">
        <div className="project-body">
          <p className="project-type">{p.badge}</p>
          <h2 className="project-title">{p.name}</h2>
          <p className="project-desc">{p.desc}</p>
          <div className="badge-row">
            {p.tags.map((t) => (
              <span key={t} className="badge-subtle">{t}</span>
            ))}
          </div>
          <div className="project-actions">
            {p.repo && (
              <a href={p.repo} target="_blank" rel="noopener noreferrer" className="action-pill">
                GitHub ↗
              </a>
            )}
            {p.live && (
              <a href={p.live} target="_blank" rel="noopener noreferrer" className="action-link">
                Visit project ↗
              </a>
            )}
          </div>
        </div>
      </div>
      {p.featured && (
        <div className="project-footer">
          {p.featured.map((f) => (
            <span key={f}>{f}</span>
          ))}
        </div>
      )}
    </article>
  );
}
