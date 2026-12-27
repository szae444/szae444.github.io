import type { Metadata } from "next";
import { education, experience } from "@/data/content";

export const metadata: Metadata = { title: "Experience — Sebastian Lazarte", description: "Engineering experience and education of Sebastian Lazarte.", alternates: { canonical: "/experience/" } };

export default function ExperiencePage() {
  return <main id="main" className="site-main inner-page"><header className="page-header"><p className="page-kicker">Work & education</p><h1>experience</h1><p>Engineering, design, and independent building—from student tools to products used across the Philippines.</p></header>
    <section className="experience-list" aria-label="Work experience">{experience.map((item, index) => <article className="experience-card" key={item.org}><span className="experience-index">{String(index + 1).padStart(2, "0")}</span><div><p className="experience-period">{item.period}</p><h2>{item.org}</h2><p className="experience-role">{item.role}</p><p>{item.note}</p></div></article>)}</section>
    <section className="inner-section education-section"><div className="section-head"><h2><span>04</span><span aria-hidden="true">—</span>education</h2></div><h3>{education.school}</h3><p>{education.degree} <span className="education-period">/ {education.period}</span></p></section>
  </main>;
}
