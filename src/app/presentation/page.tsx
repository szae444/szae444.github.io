"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { KEYNOTE_SLIDES } from "@/data/portfolio";

export default function PresentationPage() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setIdx((i) => (i + 1) % KEYNOTE_SLIDES.length);
      if (e.key === "ArrowLeft") setIdx((i) => (i - 1 + KEYNOTE_SLIDES.length) % KEYNOTE_SLIDES.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const s = KEYNOTE_SLIDES[idx];
  return (
    <div className="deck-shell">
      <div className="deck-bar">
        <span>SEBASTIAN LAZARTE // KEYNOTE</span>
        <Link href="/" className="action-pill">Exit Deck ✕</Link>
      </div>
      <div className="deck-stage">
        <div className="deck-kicker">{s.k}</div>
        <h1 className="deck-h1">{s.h}</h1>
        <p className="deck-body">{s.b}</p>
      </div>
      <div className="deck-controls">
        <span className="mono-meta tabular">
          SLIDE {String(idx + 1).padStart(2, "0")} / {String(KEYNOTE_SLIDES.length).padStart(2, "0")} · USE ← / → KEYS
        </span>
        <div style={{ display: "flex", gap: 8 }}>
          <button type="button" className="action-pill" onClick={() => setIdx((i) => (i - 1 + KEYNOTE_SLIDES.length) % KEYNOTE_SLIDES.length)}>
            ← Prev
          </button>
          <button type="button" className="btn-solid-sm" onClick={() => setIdx((i) => (i + 1) % KEYNOTE_SLIDES.length)}>
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}
