import React from "react";
import { GEAR_GROUPS } from "@/data/portfolio";

function GearIcon({ kind }: { kind: "laptop" | "gpu" | "kbd" | "phone" | "offline" | "film" }) {
  switch (kind) {
    case "gpu":
      return <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><rect x="3" y="6" width="18" height="12" rx="1.5" /><circle cx="9" cy="12" r="2.5" /><circle cx="15.5" cy="12" r="2.5" /></svg>;
    case "kbd":
      return <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><rect x="2" y="6" width="20" height="12" rx="2" /><path d="M6 10h2M10 10h2M14 10h2M7 14h10" /></svg>;
    case "phone":
      return <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><rect x="7" y="2" width="10" height="20" rx="2" /><line x1="11" y1="18" x2="13" y2="18" /></svg>;
    case "offline":
      return <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M2 2l20 20M8.5 16.5a5 5 0 0 1 7 0M5 12.5a10 10 0 0 1 5.2-2.7" /></svg>;
    case "film":
      return <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M7 4v16M17 4v16M2 12h20" /></svg>;
    default:
      return <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><rect x="3" y="4" width="18" height="12" rx="1.5" /><path d="M2 19h20" /></svg>;
  }
}

export default function GearPage() {
  return (
    <div className="page-wrap">
      <h1 className="page-h1">gear</h1>
      <p className="page-lead">The compute and software environments behind selected builds. Each item points to a real workflow in the portfolio.</p>
      {GEAR_GROUPS.map((g) => (
        <section key={g.cat} style={{ marginBottom: 34 }}>
          <h2 className="cat-label">{g.cat}</h2>
          <div className="gear-grid">
            {g.items.map((it) => (
              <article key={it.name} className="gear-card sheen-card">
                <div className="gear-cutout"><GearIcon kind={it.svg} /></div>
                <div>
                  <div className="gear-head"><span>{it.name}</span><span className="mono-meta">↗</span></div>
                  <p className="gear-note">{it.note}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
