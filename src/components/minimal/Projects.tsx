import Image from "next/image";
import type { Project } from "@/data/content";

export default function Projects({ projects }: { projects: Project[] }) {
  return <div className="catalog-grid">{projects.map((project) => <article className="catalog-card" id={project.slug} key={project.slug}>
    <div className="catalog-image"><Image src={project.image} alt={project.imageAlt} width={960} height={600} sizes="(max-width: 640px) 100vw, 448px" /></div>
    <div className="catalog-body"><p className="preview-kind">{project.kind} / {project.year}</p><h2>{project.name}</h2><p className="catalog-lede">{project.oneLiner}</p><p className="catalog-role">{project.role}</p>
      <div className="project-links">{project.url && <a href={project.url} target="_blank" rel="noopener noreferrer">Live site ↗</a>}{project.code && <a href={project.code} target="_blank" rel="noopener noreferrer">Source ↗</a>}</div>
      <details className="case-details"><summary>Read the case study <span aria-hidden="true">+</span></summary><dl><div><dt>Problem</dt><dd>{project.problem}</dd></div><div><dt>Built</dt><dd>{project.built}</dd></div><div><dt>Result</dt><dd>{project.result}</dd></div></dl><div className="stack-chips">{project.stack.map((item) => <span key={item}>{item}</span>)}</div></details>
    </div>
  </article>)}</div>;
}
