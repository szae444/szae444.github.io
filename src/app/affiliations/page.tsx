import React from "react";
import Image from "next/image";
import { AFFILIATIONS } from "@/data/portfolio";

export default function AffiliationsPage() {
  return (
    <div className="page-wrap">
      <h1 className="page-h1">affiliations</h1>
      <p className="page-lead">Communities, institutions, and platforms I’m part of — and the ones I’ve helped build.</p>
      <div className="aff-stack">
        {AFFILIATIONS.map((a) => (
          <article key={a.name} className="aff-card sheen-card">
            <div className="aff-logo"><Image src={a.logo} alt={`${a.name} logo`} width={100} height={54} /></div>
            <div>
              <span className="badge-subtle" style={{ marginBottom: 8 }}>{a.role}</span>
              <h2 style={{ margin: "0 0 6px", fontSize: 16, fontWeight: 600 }}>{a.name}</h2>
              <p className="project-desc" style={{ marginBottom: 10 }}>{a.desc}</p>
              <a href={a.link} target="_blank" rel="noopener noreferrer" className="action-link">
                {a.link.replace(/^https?:\/\//, "")} ↗
              </a>
            </div>
            <span className="aff-watermark" aria-hidden="true">{a.watermark}</span>
          </article>
        ))}
      </div>
    </div>
  );
}
