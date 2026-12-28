import Link from "next/link";
import { PORTFOLIO_PROJECTS } from "@/data/portfolio";

export default function ProofPage() {
  const evidence = PORTFOLIO_PROJECTS.slice(0, 3);
  return (
    <div className="page-wrap">
      <p className="mono-meta">RECOMMENDATIONS / PUBLIC EVIDENCE</p>
      <h1 className="page-h1">proof of work</h1>
      <p className="page-lead">I haven&apos;t published attributed recommendations here yet. These projects link to work and results visitors can inspect directly.</p>
      <div className="proof-list">
        {evidence.map((project, index) => (
          <article className="proof-row" key={project.name}>
            <span className="mono-meta">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h2>{project.name}</h2>
              <p>{project.desc}</p>
              <div className="project-actions">
                {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer">Live project ↗</a>}
                {project.repo && <a href={project.repo} target="_blank" rel="noopener noreferrer">Source ↗</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="proof-footer">For a closer look at the full portfolio, <Link href="/projects/">browse all projects →</Link></p>
    </div>
  );
}
