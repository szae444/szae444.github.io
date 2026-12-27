import Image from "next/image";
import { education, experience, profile, sideWork, stats, toolkit, work } from "@/data/content";
import ThemeNav from "@/components/minimal/ThemeNav";
import Projects from "@/components/minimal/Projects";
import ContactCopy from "@/components/minimal/ContactCopy";
import { SiGithub } from "@icons-pack/react-simple-icons";

function LinkedinLogo() {
  return <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z" /></svg>;
}

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return <p className="section-label"><span>{number}</span><span aria-hidden="true">—</span>{children}</p>;
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <ThemeNav />
      <main id="main" className="site-main">
        <section id="top" className="intro-section">
          <div className="intro-meta"><span className="availability-dot" />Available for internships & freelance work <span className="intro-location">Based in the Philippines</span></div>
          <p className="eyebrow">Sebastian Lazarte / AI engineer & product builder</p>
          <h1>Building useful<br /><span>things for real people.</span></h1>
          <p className="intro-copy">I make AI products that work on a student’s phone, a factory floor, or a laptop with no signal. I also build websites with care and character.</p>
          <div className="intro-actions"><a className="primary-link" href="#projects">Explore projects <span aria-hidden="true">↗</span></a><a className="quiet-link" href="#about">A little about me <span aria-hidden="true">↗</span></a></div>
          <div className="intro-halftone" aria-hidden="true" />
        </section>

        <section id="numbers" className="content-section stats-section" aria-labelledby="numbers-title">
          <SectionLabel number="01">by the numbers</SectionLabel>
          <h2 id="numbers-title" className="section-heading">A few concrete results.</h2>
          <div className="stats-grid">{stats.map((item) => <div className="stat" key={item.label}><strong>{item.value}</strong><span className="stat-label">{item.label}</span><p>{item.note}</p></div>)}</div>
        </section>

        <section id="projects" className="content-section" aria-labelledby="projects-title">
          <SectionLabel number="02">selected projects</SectionLabel>
          <div className="section-intro"><h2 id="projects-title" className="section-heading">Work that made it out into the world.</h2><p>Products, local AI, and websites. Select a project for the problem, the build, and the result.</p></div>
          <Projects projects={work} />
        </section>

        <section id="more" className="content-section" aria-labelledby="more-title">
          <SectionLabel number="03">more work</SectionLabel>
          <h2 id="more-title" className="section-heading">The smaller experiments count, too.</h2>
          <div className="more-list">{sideWork.map((item, index) => {
            const body = <><span className="more-number">{String(index + 1).padStart(2, "0")}</span><span className="more-info"><strong>{item.name}</strong><small>{item.kind} / {item.year}</small><span>{item.note}</span></span><span className="more-arrow" aria-hidden="true">{item.url ? "↗" : ""}</span></>;
            return item.url ? <a className="more-row" key={item.name} href={item.url} target="_blank" rel="noopener noreferrer">{body}</a> : <div className="more-row" key={item.name}>{body}</div>;
          })}</div>
        </section>

        <section id="about" className="content-section" aria-labelledby="about-title">
          <SectionLabel number="04">about</SectionLabel>
          <div className="about-layout"><div><h2 id="about-title" className="section-heading">Curiosity became the work.</h2><p className="about-lede">I learned to code for fun. Now I study AI engineering and build software for classmates, clients, family, and students finding their way to college.</p><p>I’m Sebastian, an AI Engineering student at National University. I lead engineering at EskwelaGo and run szae.dev, my independent web studio.</p><p>I care about useful tools that work under real constraints. Foreman and Tantiya run AI locally; 800k keeps money data on your phone; Archive develops photos without uploading them.</p></div><figure className="about-portrait"><Image src="/work/sebastian.jpg" alt="Sebastian Lazarte seated in a gray jacket" width={600} height={900} sizes="(max-width: 640px) 80vw, 220px" /><figcaption>Sebastian L. / fig. 01</figcaption></figure></div>
          <div className="about-details"><div><h3>Experience</h3>{experience.map((item) => <div className="detail-row" key={item.org}><span>{item.period}</span><div><strong>{item.org}</strong><p>{item.role} — {item.note}</p></div></div>)}</div><div><h3>Education</h3><div className="detail-row"><span>{education.period}</span><div><strong>{education.school}</strong><p>{education.degree}</p></div></div><h3 className="toolkit-title">Toolkit</h3><p>{toolkit}</p></div></div>
        </section>

        <section id="contact" className="content-section contact-section" aria-labelledby="contact-title">
          <SectionLabel number="05">contact</SectionLabel>
          <h2 id="contact-title" className="section-heading">Let’s make something useful.</h2>
          <p>Have a product idea, a website to build, or a team I could help? I’d like to hear about it.</p>
          <div className="contact-actions"><a className="primary-link" href={`mailto:${profile.email}`}>Email me <span aria-hidden="true">↗</span></a><ContactCopy email={profile.email} /></div>
          <div className="social-links"><a href={profile.github} target="_blank" rel="noopener noreferrer"><SiGithub size={14} aria-hidden="true" />GitHub ↗</a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><LinkedinLogo />LinkedIn ↗</a><a href="#more">More work ↗</a></div>
        </section>
        <footer className="site-footer"><span>© {new Date().getFullYear()} Sebastian Lazarte</span><span>Made with intent, in the Philippines.</span><a href="#top">Back to top ↑</a></footer>
      </main>
    </>
  );
}
