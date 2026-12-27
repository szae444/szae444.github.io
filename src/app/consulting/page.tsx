import React from "react";
import { CONSULTING_SERVICES } from "@/data/portfolio";
import { InquiryCard } from "@/components/monograph/InquiryCard";

export default function ConsultingPage() {
  return (
    <div className="page-wrap">
      <h1 className="page-h1">consulting</h1>
      <p className="page-lead">Helping teams ship grounded AI systems, local-first ML, and high-craft editorial web software.</p>
      <div className="bento-grid">
        {CONSULTING_SERVICES.map((s) => (
          <article key={s.title} className="service-card sheen-card">
            <div className="service-head">
              <h3>{s.title}</h3>
              <span className="badge-subtle">{s.price}</span>
            </div>
            <p className="service-desc">{s.desc}</p>
            <ul className="service-list">
              {s.bullets.map((b) => (
                <li key={b}>✓ {b}</li>
              ))}
            </ul>
            <span className="service-watermark" aria-hidden="true">{s.mark}</span>
          </article>
        ))}
      </div>
      <InquiryCard kicker="CONSULTING INQUIRY" />
    </div>
  );
}
