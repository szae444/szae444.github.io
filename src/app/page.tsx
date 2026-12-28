import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  SITE_PROFILE,
  PORTFOLIO_PROJECTS,
  EXPERIENCE_LIST,
  BLOG_POSTS_BY_DATE,
  MILESTONES,
  AFFILIATIONS,
} from "@/data/portfolio";
import { ProjectCard } from "@/components/monograph/ProjectCard";
import { GITHUB_TOTAL_CONTRIBUTIONS, GITHUB_CONTRIBUTION_DAYS } from "@/data/githubActivity";

function HeatmapGrid() {
  return (
    <div className="heatmap-scroll">
      <div className="heatmap-real-grid" role="img" aria-label={`${GITHUB_TOTAL_CONTRIBUTIONS} GitHub contributions, snapshot from December 28, 2025 through December 27, 2026`}>
        {GITHUB_CONTRIBUTION_DAYS.map(([date, level]) => (
          <span
            key={date}
            className={`hm-cell ${level > 0 ? `hm-${level}` : ""}`}
            title={`${date}${level > 0 ? ` · activity level ${level}/4` : " · no contributions"}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="page-wrap" id="top">
      {/* [1] Hero (Full B&W Archival Portrait + Geist Mono Title + Real Socials) */}
      <section className="home-hero">
        <div className="hero-photo-wrap">
          <Image src="/work/sebastian-hero.png" alt="Sebastian Lazarte" className="hero-photo-img" width={448} height={536} sizes="(max-width: 640px) 276px, 224px" priority />
        </div>
        <div>
          <h1 className="hero-name">{SITE_PROFILE.name}</h1>
          <p className="hero-bio">
            I build AI products that work where people actually are: on a student’s phone, a factory floor, a laptop with no signal.
          </p>
          <p className="hero-bio">
            AI Engineering at National University, head engineer of EskwelaGo, and founder of <code>{SITE_PROFILE.studio}</code> — writing websites and local-first software from scratch.
          </p>
          <div className="hero-links">
            <a href={SITE_PROFILE.github} target="_blank" rel="noopener noreferrer">github ↗</a>
            <a href={SITE_PROFILE.linkedin} target="_blank" rel="noopener noreferrer">linkedin ↗</a>
            <a href={`mailto:${SITE_PROFILE.email}`}>email ↗</a>
            <Link href="/presentation/">keynote ↗</Link>
          </div>
        </div>
      </section>

      {/* [2] Recognition Strip */}
      <section className="recognition-strip" aria-label="Recognition">
        <div className="rec-item">
          <svg className="rec-icon" width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M4 4h16v16h-4V8H4V4zm0 10 6-6v6H4zm0 2h6v4H4v-4z" />
          </svg>
          <div>
            <span className="rec-title">AMD Hackathon</span>
            <span className="rec-sub">ACT III · FOREMAN</span>
          </div>
        </div>
        <div className="rec-item">
          <svg className="rec-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="12" cy="12" r="3" /><circle cx="12" cy="5" r="1.5" /><circle cx="12" cy="19" r="1.5" /><circle cx="5" cy="12" r="1.5" /><circle cx="19" cy="12" r="1.5" />
          </svg>
          <div>
            <span className="rec-title">AppBuildersPH</span>
            <span className="rec-sub">LOCAL AI · 2026</span>
          </div>
        </div>
        <div className="rec-item">
          <svg className="rec-icon" width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M4 6l6 6-6 6V6zm7 0l6 6-6 6V6zm7 0l4 6-4 6V6z" />
          </svg>
          <div>
            <span className="rec-title">EskwelaGo</span>
            <span className="rec-sub">HEAD ENGINEER · PH</span>
          </div>
        </div>
      </section>

      {/* [3] 3-Col Stats Strip + Horizontal Halftone Band */}
      <section className="stats-strip" aria-label="Highlights">
        <a href="https://eskwelago.vercel.app" target="_blank" rel="noopener noreferrer" className="stat-cell">
          <span className="stat-num tabular">17,003 <span className="stat-arrow">↗</span></span>
          <span className="stat-label">SCHOOLS INDEXED</span>
        </a>
        <a href="https://szae444.github.io/foreman-amd-hackathon/" target="_blank" rel="noopener noreferrer" className="stat-cell">
          <span className="stat-num tabular">12/12 <span className="stat-arrow">↗</span></span>
          <span className="stat-label">CPU FAULTS DIAGNOSED</span>
        </a>
        <a href={SITE_PROFILE.github} target="_blank" rel="noopener noreferrer" className="stat-cell">
          <span className="stat-num tabular">23+ <span className="stat-arrow">↗</span></span>
          <span className="stat-label">PUBLIC REPOS</span>
        </a>
      </section>
      <div className="halftone-divider halftone halftone-dense mask-fade-x" aria-hidden="true" />

      {/* [4] Open-source feature */}
      <Link href="/shop/" className="promo-banner">
        <div className="mini-book" aria-hidden="true">
          <span className="mini-book-title">EDGAR<br />Sentinel</span>
          <span className="mini-book-sub">Read-only AI</span>
        </div>
        <div>
          <div className="promo-new-row">
            <span className="pill-new">SOURCE</span>
            <span className="mono-meta" style={{ fontSize: 10, letterSpacing: "0.12em" }}>OPEN-SOURCE SHELF</span>
          </div>
          <h2 style={{ margin: "0 0 6px", fontSize: 15.5, fontWeight: 600 }}>EDGAR-Sentinel</h2>
          <p className="hero-bio" style={{ margin: "0 0 8px" }}>
            A public, read-only financial filing analyst built with hybrid retrieval, FastMCP, and clear refusal paths.
          </p>
          <span className="mono-meta" style={{ fontSize: 11 }}>Explore the repository →</span>
        </div>
      </Link>

      <Link href="/projects/" className="systems-banner">
        <span className="systems-copy">
          <span className="systems-kicker"><i aria-hidden="true" /> FIELD NOTES / LOCAL AI</span>
          <strong>Built where<br />the signal ends<span>.</span></strong>
          <span className="systems-description">From typhoon response to factory inspection, the most useful models work when the network does not.</span>
          <span className="systems-action">Explore local AI projects ↗</span>
        </span>
        <span className="systems-orbit" aria-hidden="true"><span className="systems-orbit-core">LOCAL<br />FIRST</span></span>
      </Link>

      {/* [5] 01 — blog */}
      <section className="home-section">
        <div className="home-section-head">
          <h2 className="section-num-h2">01 — blog</h2>
          <Link href="/blog/" className="section-more">all posts →</Link>
        </div>
        {BLOG_POSTS_BY_DATE.slice(0, 3).map((p) => (
          <Link key={p.slug} href={`/blog/?post=${p.slug}`} className="home-blog-row">
            <div>
              <h3 className="home-blog-title">{p.title}</h3>
              <p className="home-blog-sub">{p.excerpt}</p>
            </div>
            <span className="mono-meta" style={{ whiteSpace: "nowrap" }}>{p.date}</span>
          </Link>
        ))}
      </section>

      {/* [6] 02 — projects */}
      <section className="home-section">
        <div className="home-section-head">
          <h2 className="section-num-h2">02 — projects</h2>
          <Link href="/projects/" className="section-more">all {PORTFOLIO_PROJECTS.length} projects →</Link>
        </div>
        <div className="projects-stack">
          {PORTFOLIO_PROJECTS.slice(0, 4).map((p) => (
            <ProjectCard key={p.name} p={p} />
          ))}
        </div>
      </section>

      {/* [7] 03 — experience + Stack preview */}
      <section className="home-section">
        <div className="home-section-head">
          <h2 className="section-num-h2">03 — experience</h2>
          <Link href="/experience/" className="section-more">full history →</Link>
        </div>
        {EXPERIENCE_LIST.map((e) => (
          <div key={e.org} className="home-exp-row">
            <span className="mono-meta tabular">{e.year}</span>
            <div><strong>{e.role}</strong> <span className="muted">· {e.org}</span></div>
            <span className="mono-meta">{e.mono}</span>
          </div>
        ))}

        <div className="home-section-head" style={{ marginTop: 26, marginBottom: 12 }}>
          <span className="cat-label" style={{ margin: 0 }}>STACK</span>
          <Link href="/stack/" className="section-more">view all →</Link>
        </div>
        <div className="stack-pills">
          {["TypeScript", "Python", "Next.js 16", "React 19", "Astro", "PyTorch", "Ollama", "WebGL2", "FastMCP", "Tailwind CSS"].map((s) => (
            <span key={s} className="stack-chip">{s}</span>
          ))}
        </div>
      </section>

      {/* [8] 04 — milestones */}
      <section className="home-section">
        <div className="home-section-head">
          <h2 className="section-num-h2">04 — milestones</h2>
          <Link href="/certifications/" className="section-more">all milestones →</Link>
        </div>
        <div className="cert-deck" style={{ marginBottom: 0 }}>
          {MILESTONES.map((c) => (
            <a
              key={c.title}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="cert-card sheen-card"
              style={{ "--rot": c.rot } as React.CSSProperties}
            >
              <div className="cert-icon">{c.code}</div>
              <h3 className="cert-title">{c.title}</h3>
              <span className="cert-issuer">{c.kind}</span>
              <span className="cert-verify">VIEW PROJECT ↗</span>
            </a>
          ))}
        </div>
      </section>

      {/* [9] 05 — affiliations */}
      <section className="home-section">
        <div className="home-section-head">
          <h2 className="section-num-h2">05 — affiliations</h2>
          <Link href="/affiliations/" className="section-more">all affiliations →</Link>
        </div>
        <div className="home-aff-grid">
          {AFFILIATIONS.slice(0, 3).map((a) => (
            <a key={a.name} href={a.link} target="_blank" rel="noopener noreferrer" className="home-aff-card sheen-card">
              <span className="tl-monogram" style={{ width: 34, height: 34, fontSize: 11 }}>{a.code}</span>
              <div>
                <strong style={{ display: "block", fontSize: 13 }}>{a.name}</strong>
                <span className="mono-meta" style={{ fontSize: 10 }}>{a.role}</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* [10] 06 — github */}
      <section className="home-section">
        <div className="home-section-head">
          <h2 className="section-num-h2">06 — github</h2>
          <a href={SITE_PROFILE.github} target="_blank" rel="noopener noreferrer" className="section-more">@szae444 ↗</a>
        </div>
        <div className="heatmap-card sheen-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
            <span className="mono-meta tabular">
              <strong style={{ color: "rgb(var(--ink))" }}>{GITHUB_TOTAL_CONTRIBUTIONS}</strong> contributions · snapshot through 27 Dec 2026
            </span>
            <span className="mono-meta">DEC 2025 — DEC 2026</span>
          </div>
          <HeatmapGrid />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
            <span className="mono-meta">github.com/szae444</span>
            <div className="heatmap-legend" aria-hidden="true">
              <span className="mono-meta" style={{ fontSize: 10 }}>Less</span>
              <span className="hm-cell" />
              <span className="hm-cell hm-1" />
              <span className="hm-cell hm-2" />
              <span className="hm-cell hm-3" />
              <span className="hm-cell hm-4" />
              <span className="mono-meta" style={{ fontSize: 10 }}>More</span>
            </div>
          </div>
        </div>
      </section>

      {/* [12] Say Hello */}
      <section className="say-hello sheen-card">
        <h2 className="page-h1" style={{ fontSize: 22, marginBottom: 8 }}>say hello</h2>
        <p className="page-lead" style={{ margin: "0 auto 20px" }}>
          Open to internships, freelance builds, and early-stage teams shipping real AI &amp; web products.
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: 10, flexWrap: "wrap" }}>
          <Link href="/consulting/" className="btn-solid-sm">Work with me →</Link>
          <Link href="/collabs/" className="action-pill">Collabs</Link>
          <a href={`mailto:${SITE_PROFILE.email}`} className="action-pill">Email ↗</a>
        </div>
      </section>
    </div>
  );
}
