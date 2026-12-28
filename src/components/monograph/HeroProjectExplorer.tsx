"use client";

import { useState } from "react";
import { CursorOrb } from "./CursorOrb";

const projects = [
  {
    label: "Student tools",
    name: "EskwelaGo",
    description: "Find Philippine schools, scholarships, and entrance exams in one place.",
    href: "https://eskwelago.vercel.app",
    tone: "coral",
  },
  {
    label: "Edge AI",
    name: "Foreman",
    description: "Inspect machine faults and cite the repair manual on a Ryzen CPU.",
    href: "https://szae444.github.io/foreman-amd-hackathon/",
    tone: "mint",
  },
  {
    label: "Research tools",
    name: "EDGAR-Sentinel",
    description: "Trace financial answers back to their SEC filings.",
    href: "https://szae444.github.io/edgar-sentinel/",
    tone: "blue",
  },
] as const;

export function HeroProjectExplorer() {
  const [selected, setSelected] = useState(0);
  const project = projects[selected];

  return (
    <section className="hero-explorer" aria-label="Featured project explorer" data-tone={project.tone}>
      <div className="hero-orb-stage">
        <CursorOrb tone={project.tone} />
      </div>
      <div className="hero-explorer-controls" role="group" aria-label="Project focus">
        {projects.map(({ label }, index) => (
          <button key={label} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>
            {label}
          </button>
        ))}
      </div>
      <div className="hero-explorer-detail" aria-live="polite" aria-atomic="true">
        <a href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name} in a new tab`}>
          {project.name} <span aria-hidden="true">↗</span>
        </a>
        <p>{project.description}</p>
      </div>
    </section>
  );
}
