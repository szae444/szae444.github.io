import React from "react";
import { RESOURCE_GROUPS } from "@/data/portfolio";

export default function ResourcesPage() {
  return (
    <div className="page-wrap">
      <h1 className="page-h1">resources</h1>
      <p className="page-lead">A hand-picked directory of docs, frameworks, and guides I return to when shipping AI and web products.</p>
      {RESOURCE_GROUPS.map((sec) => (
        <section key={sec.cat} className="resource-section">
          <h2 className="cat-label">{sec.cat}</h2>
          <div className="resource-grid">
            {sec.items.map((it) => (
              <div key={it.name} className="resource-item">
                <a href={it.url} target="_blank" rel="noopener noreferrer">
                  <h3>{it.name} ↗</h3>
                  <p>{it.desc}</p>
                </a>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
