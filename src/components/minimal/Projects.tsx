"use client";

import { useState } from "react";
import Image from "next/image";
import type { Project } from "@/data/content";

export default function Projects({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<string | null>(projects[0]?.slug ?? null);

  return <div className="projects-list">{projects.map((project, index) => {
    const expanded = active === project.slug;
    return <article className={expanded ? "project is-active" : "project"} key={project.slug}>
      <h3><button className="project-toggle" onClick={() => setActive(expanded ? null : project.slug)} aria-expanded={expanded} aria-controls={`project-${project.slug}`}><span className="project-number">{String(index + 1).padStart(2, "0")}</span><span className="project-title"><strong>{project.name}</strong><small>{project.kind} / {project.year}</small></span><span className="project-indicator" aria-hidden="true">{expanded ? "−" : "+"}</span></button></h3>
      <div id={`project-${project.slug}`} className="project-detail" hidden={!expanded}>
        <div className="project-image"><Image src={project.image} alt={project.imageAlt} width={1200} height={750} sizes="(max-width: 640px) 100vw, 720px" /></div>
        <div className="project-summary"><p className="project-one-liner">{project.oneLiner}</p><dl><div><dt>Problem</dt><dd>{project.problem}</dd></div><div><dt>Built</dt><dd>{project.built}</dd></div><div><dt>Result</dt><dd>{project.result}</dd></div></dl><div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div><div className="project-links">{project.url && <a href={project.url} target="_blank" rel="noopener noreferrer">Visit project ↗</a>}{project.code && <a href={project.code} target="_blank" rel="noopener noreferrer">View source ↗</a>}</div></div>
      </div>
    </article>;
  })}</div>;
}
