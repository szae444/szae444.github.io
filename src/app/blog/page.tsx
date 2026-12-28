"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { BLOG_POSTS, BLOG_POSTS_BY_DATE } from "@/data/portfolio";

function DitherArt({ type }: { type: "radar" | "pipeline" | "scan" | "grid" }) {
  if (type === "radar") {
    return (
      <svg width="220" height="100" viewBox="0 0 240 110" fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="120" cy="55" r="44" strokeDasharray="2 3" />
        <circle cx="120" cy="55" r="28" strokeDasharray="2 2" />
        <circle cx="120" cy="55" r="12" />
        <line x1="65" y1="55" x2="175" y2="55" opacity="0.35" />
        <line x1="120" y1="8" x2="120" y2="102" opacity="0.35" />
        <circle cx="144" cy="39" r="3" fill="currentColor" />
      </svg>
    );
  }
  if (type === "scan") {
    return (
      <svg width="220" height="100" viewBox="0 0 240 110" fill="none" stroke="currentColor" strokeWidth="1.2">
        <rect x="44" y="16" width="152" height="78" rx="4" opacity="0.35" />
        <rect x="94" y="34" width="54" height="42" strokeDasharray="3 2" />
        <line x1="44" y1="55" x2="196" y2="55" />
        <circle cx="121" cy="55" r="3" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg width="220" height="100" viewBox="0 0 240 110" fill="none" stroke="currentColor" strokeWidth="1.2">
      <rect x="18" y="34" width="52" height="42" rx="4" />
      <rect x="94" y="34" width="52" height="42" rx="4" strokeDasharray="3 2" />
      <rect x="170" y="34" width="52" height="42" rx="4" />
      <path d="M70 55h24M146 55h24" />
    </svg>
  );
}

export default function BlogPage() {
  const [view, setView] = useState<"list" | "grid">("list");
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  useEffect(() => {
    const id = window.setTimeout(() => {
      const p = new URLSearchParams(window.location.search).get("post");
      if (p && BLOG_POSTS.some((b) => b.slug === p)) setActiveSlug(p);
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  if (activeSlug) {
    const post = BLOG_POSTS.find((p) => p.slug === activeSlug) || BLOG_POSTS[0];
    return (
      <div className="page-wrap">
        <button type="button" className="back-link" onClick={() => { setActiveSlug(null); window.history.replaceState(null, "", "/blog/"); }}>
          ‹ all posts
        </button>
        <div className="mono-meta">{post.date.toUpperCase()} · {post.read.toUpperCase()} READ</div>
        <h1 className="article-title">{post.title}</h1>
        <p className="page-lead" style={{ marginBottom: 18 }}>{post.excerpt}</p>
        <div className="dock-presence" style={{ marginBottom: 20 }}>
          <span className="presence-avatar">SL</span>
          <span style={{ fontSize: 13, fontWeight: 500 }}>Sebastian Lazarte</span>
        </div>
        {post.thumb ? (
          <div style={{ borderRadius: 14, overflow: "hidden", border: "1px solid rgb(var(--g200))" }}>
            <Image src={post.thumb} alt={post.title} width={960} height={600} sizes="(max-width: 640px) 100vw, 680px" />
          </div>
        ) : (
          <div className="article-hero-art"><DitherArt type={post.art} /></div>
        )}
        <div className="article-prose">
          {post.body.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrap">
      <div className="blog-head-row">
        <h1 className="page-h1" style={{ margin: 0 }}>blog</h1>
        <div className="view-toggle" role="group" aria-label="Layout view">
          <button type="button" className={`view-btn ${view === "list" ? "is-active" : ""}`} onClick={() => setView("list")} aria-label="List view">≡</button>
          <button type="button" className={`view-btn ${view === "grid" ? "is-active" : ""}`} onClick={() => setView("grid")} aria-label="Grid view">⊞</button>
        </div>
      </div>
      <p className="page-lead">Engineering notes on local-first AI, grounded RAG, and shipping real software.</p>
      <div className={`blog-list ${view === "grid" ? "is-grid" : ""}`}>
        {BLOG_POSTS_BY_DATE.map((p) => (
          <button key={p.slug} type="button" className="blog-row" onClick={() => setActiveSlug(p.slug)}>
            <div className="blog-thumb">
              {p.thumb ? <Image src={p.thumb} alt={p.title} width={480} height={300} sizes="(max-width: 640px) 100vw, 240px" /> : <DitherArt type={p.art} />}
            </div>
            <div>
              <span className="mono-meta">{p.date}</span>
              <h2 className="blog-title">{p.title}</h2>
              <p className="blog-excerpt">{p.excerpt}</p>
              <span className="mono-meta">Read · {p.read}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
