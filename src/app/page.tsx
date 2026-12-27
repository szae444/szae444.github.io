import Image from "next/image";
import Link from "next/link";
import { education, experience, profile, stats, toolkit, work } from "@/data/content";
import SectionHead from "@/components/minimal/SectionHead";
import SocialLinks from "@/components/minimal/SocialLinks";
import ContactCopy from "@/components/minimal/ContactCopy";

const featured = work.slice(0, 4);
const stackPreview = ["TypeScript", "Python", "Next.js", "React", "PyTorch", "FastAPI", "Firebase", "WebGL2", "Ollama", "SQLite"];

export default function Home() {
  return <main id="main" className="site-main home-page">
    <section id="top" className="profile-intro" aria-labelledby="home-title">
      <div className="system-line"><span><i className="availability-dot" /> Available for projects</span><span>AI engineering / Philippines</span><span>UTC +8</span></div>
      <div className="hero-profile">
        <div className="hero-portrait"><Image src="/work/sebastian-portrait.png" alt="Sebastian Lazarte in a gray jacket" width={420} height={420} sizes="(max-width: 640px) 220px, 290px" priority /><span>01 / Sebastian</span></div>
        <div className="hero-copy"><p className="intro-kicker">Independent builder · Philippines</p><h1 id="home-title">Sebastian<br />Lazarte<span>.</span></h1><p className="intro-lede">I build useful AI products and thoughtful websites.</p><p>My work lives where people actually use it: a student’s phone, a factory floor, or a laptop with no signal. I lead engineering at EskwelaGo and build independent products through szae.dev.</p><SocialLinks /></div>
      </div>
      <div className="profile-facts"><span><i className="availability-dot" />Open to internships & freelance</span><span>National University / BS AI Engineering</span></div>
    </section>

    <Link className="feature-story" href="/projects/#eskwelago" aria-label="Explore EskwelaGo project">
      <span className="feature-story-copy"><span className="feature-eyebrow">Featured build <span>01 / 07</span></span><span className="feature-title">Ideas for people.<br /><em>Built for reality.</em></span><span className="feature-description">From 17,003 Philippine schools in EskwelaGo to AI that works without a network, I build for the conditions people actually face.</span><span className="feature-cta">Explore the work <span aria-hidden="true">↗</span></span></span>
      <span className="feature-story-media"><Image src="/work/eskwelago.jpg" alt="" width={960} height={600} sizes="(max-width: 640px) 100vw, 420px" /><span>EskwelaGo / 2026</span></span>
    </Link>

    <section className="home-section" aria-labelledby="results-title">
      <SectionHead number="01" title="at a glance" />
      <h2 className="sr-only" id="results-title">Selected results</h2>
      <div className="result-grid">{[stats[0], stats[1], stats[4]].map((item) => <div className="result-cell" key={item.label}><strong>{item.value}</strong><span>{item.label}</span><p>{item.note}</p></div>)}</div>
    </section>

    <section className="home-section" id="projects" aria-label="Selected projects">
      <SectionHead number="02" title="projects" href="/projects" action="all projects" />
      <div className="project-preview-grid">{featured.map((project) => <Link href={`/projects#${project.slug}`} className="project-preview" key={project.slug}><span className="preview-image"><Image src={project.image} alt="" width={640} height={400} sizes="(max-width: 640px) 100vw, 320px" /></span><span className="preview-kind">{project.kind}</span><strong>{project.name}</strong><span className="preview-summary">{project.oneLiner}</span><span className="preview-arrow">View project ↗</span></Link>)}</div>
    </section>

    <section className="home-section" id="experience" aria-label="Experience preview">
      <SectionHead number="03" title="experience" href="/experience" action="full history" />
      <div className="timeline-preview">{experience.map((item) => <div className="timeline-row" key={item.org}><span>{item.period}</span><strong>{item.role}</strong><span>{item.org}</span></div>)}</div>
      <div className="stack-preview"><div className="section-head subhead"><h2>stack</h2><Link href="/stack">view all →</Link></div><div className="stack-chips">{stackPreview.map((item) => <span key={item}>{item}</span>)}</div></div>
    </section>

    <section className="home-section" id="about" aria-label="About Sebastian">
      <SectionHead number="04" title="about" />
      <div className="about-home"><h2>Curious by nature. Builder by choice.</h2><div><p>I started coding for fun. That part hasn’t changed. I’m an AI Engineering student at National University, head engineer at EskwelaGo, and founder of szae.dev.</p><p>I care about products that work under real constraints. Foreman and Tantiya run their models locally; 800k keeps money data on your phone; Archive develops photos without uploading them.</p><p><strong>{education.degree}</strong><br />{education.school}</p><p>{toolkit}</p></div></div>
    </section>

    <section className="home-section contact-home" id="contact" aria-label="Contact Sebastian">
      <SectionHead number="05" title="say hello" />
      <h2>Have something worth building?</h2>
      <p>For an internship, a website, local AI work, or just a good conversation, I’d like to hear from you.</p>
      <div className="contact-line"><a href={`mailto:${profile.email}`}>{profile.email} ↗</a><ContactCopy email={profile.email} /></div>
    </section>
  </main>;
}
