import Link from "next/link";
import Image from "next/image";
import { Instrument_Serif } from "next/font/google";
import {
  SITE_PROFILE,
  PORTFOLIO_PROJECTS,
  EXPERIENCE_LIST,
  BLOG_POSTS_BY_DATE,
  MILESTONES,
  AFFILIATIONS,
} from "@/data/portfolio";
import { ProjectCard } from "@/components/monograph/ProjectCard";
import { HeroProjectExplorer } from "@/components/monograph/HeroProjectExplorer";
import SocialLinks from "@/components/minimal/SocialLinks";
import { GITHUB_TOTAL_CONTRIBUTIONS, GITHUB_CONTRIBUTION_DAYS } from "@/data/githubActivity";

const heroDisplay = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-hero-display",
  display: "swap",
});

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
      <section className={`home-hero ${heroDisplay.variable}`}>
        <div className="hero-intro">
          <div className="hero-identity">
            <div className="hero-portrait">
              <Image src="/work/sebastian-hero.png" alt="Sebastian Lazarte in profile beside arched windows" fill sizes="(max-width: 640px) 86px, 112px" preload />
            </div>
            <div>
              <h1>{SITE_PROFILE.name}</h1>
              <span>AI/Software Engineer</span>
            </div>
          </div>
          <p className="hero-statement">From model<br />to <em>product<span>.</span></em></p>
          <p className="hero-bio">
            I build AI systems and the software people use to put them to work. I lead engineering at EskwelaGo, helping Filipino students find schools and scholarships. I’ve also built AI that runs on a single laptop for factory fault diagnosis and offline storm damage assessment.
          </p>
          <p className="hero-study">Studying AI Engineering at National University, Philippines.</p>
          <div className="hero-actions">
            <a href="#selected-work" className="hero-primary">Explore my work <span aria-hidden="true">↘</span></a>
            <a href={`mailto:${SITE_PROFILE.email}`}>Get in touch <span aria-hidden="true">↗</span></a>
          </div>
          <div className="hero-secondary"><SocialLinks /><Link href="/presentation/">Keynote ↗</Link></div>
        </div>
        <HeroProjectExplorer />
      </section>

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

      <section className="home-section" id="selected-work">
        <div className="home-section-head">
          <h2 className="section-num-h2">Selected work</h2>
          <Link href="/projects/" className="section-more">all {PORTFOLIO_PROJECTS.length} projects →</Link>
        </div>
        <div className="projects-stack featured-projects">
          {["EG", "FM", "UNO"].map((code) => PORTFOLIO_PROJECTS.find((project) => project.code === code)).filter((project) => project !== undefined).map((p) => (
            <ProjectCard key={p.name} p={p} />
          ))}
        </div>
      </section>

      <section className="home-section">
        <div className="home-section-head">
          <h2 className="section-num-h2">Writing</h2>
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

      <section className="home-section">
        <div className="home-section-head">
          <h2 className="section-num-h2">Experience</h2>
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

      <section className="home-section">
        <div className="home-section-head">
          <h2 className="section-num-h2">Milestones</h2>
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
            >
              <div className="cert-logo"><Image src={c.logo} alt={`${c.code} logo`} width={130} height={55} /></div>
              <h3 className="cert-title">{c.title}</h3>
              <span className="cert-issuer">{c.kind}</span>
              <span className="cert-verify">VIEW PROJECT ↗</span>
            </a>
          ))}
        </div>
      </section>

      <section className="home-section">
        <div className="home-section-head">
          <h2 className="section-num-h2">Affiliations</h2>
          <Link href="/affiliations/" className="section-more">all affiliations →</Link>
        </div>
        <div className="home-aff-grid">
          {AFFILIATIONS.slice(0, 3).map((a) => (
            <a key={a.name} href={a.link} target="_blank" rel="noopener noreferrer" className="home-aff-card sheen-card">
              <span className="home-aff-logo"><Image src={a.logo} alt="" width={66} height={38} /></span>
              <div>
                <strong style={{ display: "block", fontSize: 13 }}>{a.name}</strong>
                <span className="mono-meta" style={{ fontSize: 10 }}>{a.role}</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="home-section">
        <div className="home-section-head">
          <h2 className="section-num-h2">GitHub activity</h2>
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
