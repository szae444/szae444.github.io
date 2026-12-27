import React from "react";
import { RECOMMENDATIONS } from "@/data/portfolio";

export default function RecommendationsPage() {
  return (
    <div className="page-wrap">
      <h1 className="page-h1">recommendations</h1>
      <p className="page-lead">What teammates and collaborators say about building software with me.</p>
      <div className="rec-masonry">
        {RECOMMENDATIONS.map((r) => (
          <article key={r.name} className="rec-card sheen-card">
            <div className="rec-quote-mark">“</div>
            <p className="rec-body">{r.quote}</p>
            <div className="rec-author">
              <span className="presence-avatar">{r.initials}</span>
              <div>
                <strong>{r.name}</strong>
                <span>{r.role}</span>
                <span className="mono-meta" style={{ fontSize: 10 }}>{r.date}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
