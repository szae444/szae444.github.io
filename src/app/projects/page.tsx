"use client";

import React, { useState } from "react";
import { PORTFOLIO_PROJECTS } from "@/data/portfolio";
import { ProjectCard } from "@/components/monograph/ProjectCard";

export default function ProjectsPage() {
  const [filter, setFilter] = useState<"all" | "ai" | "web" | "play">("all");
  const list = filter === "all" ? PORTFOLIO_PROJECTS : PORTFOLIO_PROJECTS.filter((p) => p.cat === filter);

  return (
    <div className="page-wrap">
      <h1 className="page-h1">projects</h1>
      <p className="page-lead">
        Products, local-first AI systems, and client platforms I’ve designed and shipped — spanning EdTech, offline ML, WebGL2, and editorial web.
      </p>
      <div className="filter-pills">
        {(
          [
            ["all", `All (${PORTFOLIO_PROJECTS.length})`],
            ["ai", "AI / ML"],
            ["web", "Web & Client"],
            ["play", "PWAs & Games"],
          ] as const
        ).map(([k, lbl]) => (
          <button key={k} type="button" className={`pill-filter ${filter === k ? "is-active" : ""}`} aria-pressed={filter === k} onClick={() => setFilter(k)}>
            {lbl}
          </button>
        ))}
      </div>
      <div className="projects-stack">
        {list.map((p) => (
          <ProjectCard key={p.name} p={p} />
        ))}
      </div>
    </div>
  );
}
