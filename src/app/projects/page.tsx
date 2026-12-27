import type { Metadata } from "next";
import Projects from "@/components/minimal/Projects";
import { sideWork, work } from "@/data/content";

export const metadata: Metadata = { title: "Projects — Sebastian Lazarte", description: "Products, local AI, and websites built by Sebastian Lazarte.", alternates: { canonical: "/projects/" } };

export default function ProjectsPage() {
  return <main id="main" className="site-main page-wide inner-page"><header className="page-header"><p className="page-kicker">Selected work / 2026</p><h1>projects</h1><p>Products, local AI, and websites I’ve designed and shipped. Each project starts with a real problem and ends with something people can use.</p></header>
    <Projects projects={work} />
    <section className="inner-section" id="more" aria-labelledby="more-title"><div className="section-head"><h2 id="more-title"><span>02</span><span aria-hidden="true">—</span>more work</h2></div><div className="more-list">{sideWork.map((item, index) => {
      const body = <><span className="more-number">{String(index + 1).padStart(2, "0")}</span><span className="more-info"><strong>{item.name}</strong><small>{item.kind} / {item.year}</small><span>{item.note}</span></span><span className="more-arrow" aria-hidden="true">{item.url ? "↗" : ""}</span></>;
      return item.url ? <a className="more-row" key={item.name} href={item.url} target="_blank" rel="noopener noreferrer">{body}</a> : <div className="more-row" key={item.name}>{body}</div>;
    })}</div></section>
  </main>;
}
