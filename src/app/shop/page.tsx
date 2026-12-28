"use client";

import React, { useState } from "react";
import { SHOP_ITEMS } from "@/data/portfolio";

export default function ShopPage() {
  const [filter, setFilter] = useState<"all" | "systems" | "experiments">("all");
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  if (activeSlug) {
    const item = SHOP_ITEMS.find((s) => s.slug === activeSlug) || SHOP_ITEMS[0];
    return (
      <div className="page-wrap">
        <button type="button" className="back-link" onClick={() => setActiveSlug(null)}>‹ shop</button>
        <div className="shop-detail-hero">
          <div className="shop-cover" style={{ borderRadius: 14, border: "1px solid rgb(var(--g200))" }}>
            <span className="shop-pill">{item.badge}</span>
            <span className="mini-book-tag" style={{ marginBottom: 8 }}>{item.type}</span>
            <strong style={{ fontSize: 19, lineHeight: 1.15, letterSpacing: "-0.02em" }}>{item.title}</strong>
          </div>
          <div>
            <span className="mono-meta">{item.type}</span>
            <h1 className="page-h1" style={{ margin: "6px 0 8px" }}>{item.title}</h1>
            <p className="page-lead" style={{ marginBottom: 18 }}>{item.badge}</p>
            <a href={item.href} target="_blank" rel="noopener noreferrer" className="btn-solid-sm" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              {item.cta} →
            </a>
          </div>
        </div>
        <p className="hero-bio" style={{ marginBottom: 28 }}>{item.summary}</p>
        <h2 style={{ fontSize: 17, margin: "0 0 14px" }}>What’s inside</h2>
        <ol style={{ margin: "0 0 28px", paddingLeft: 20, display: "flex", flexDirection: "column", gap: 10, color: "rgb(var(--g500))" }}>
          {item.inside.map((x, idx) => (
            <li key={idx}>{x}</li>
          ))}
        </ol>
      </div>
    );
  }

  const list = filter === "all" ? SHOP_ITEMS : SHOP_ITEMS.filter((s) => s.cat === filter);
  return (
    <div className="page-wrap">
      <h1 className="page-h1">open-source shelf</h1>
      <p className="page-lead">A small collection of public codebases to read, study, and build from. These are project repositories, not packaged products.</p>
      <div className="filter-pills">
        {(
          [
            ["all", "All"],
            ["systems", "AI systems"],
            ["experiments", "Local experiments"],
          ] as const
        ).map(([k, lbl]) => (
          <button key={k} type="button" className={`pill-filter ${filter === k ? "is-active" : ""}`} onClick={() => setFilter(k)}>
            {lbl}
          </button>
        ))}
      </div>
      <div className="shop-grid">
        {list.map((s) => (
          <button key={s.slug} type="button" className="shop-card sheen-card" onClick={() => setActiveSlug(s.slug)}>
            <div className="shop-cover">
              <span className="shop-pill">{s.badge}</span>
              <span className="mini-book-tag" style={{ marginBottom: 6 }}>{s.type}</span>
              <strong style={{ fontSize: 18, letterSpacing: "-0.02em" }}>{s.title}</strong>
              <span style={{ fontSize: 11, color: "#525252", marginTop: 6, maxWidth: "22ch" }}>{s.subtitle}</span>
            </div>
            <div className="shop-card-body">
              <span className="mono-meta">{s.type}</span>
              <h2 style={{ margin: "4px 0 0", fontSize: 15, fontWeight: 600 }}>{s.title}</h2>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
