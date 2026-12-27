import React from "react";
import { CERTIFICATIONS } from "@/data/portfolio";

export default function CertificationsPage() {
  return (
    <div className="page-wrap">
      <h1 className="page-h1">certifications</h1>
      <p className="page-lead">Hackathons, academic focus, and verifiable engineering credentials — hover to straighten.</p>
      <h2 className="cat-label">HACKATHONS &amp; AI</h2>
      <div className="cert-deck">
        {CERTIFICATIONS.map((c) => (
          <a
            key={c.title}
            href={c.href}
            target="_blank"
            rel="noopener noreferrer"
            className="cert-card sheen-card"
            style={{ "--rot": c.rot } as React.CSSProperties}
          >
            <div className="cert-icon">{c.code}</div>
            <h3 className="cert-title">{c.title}</h3>
            <span className="cert-issuer">{c.issuer}</span>
            <span className="cert-verify">‹ VERIFY ›</span>
          </a>
        ))}
      </div>
    </div>
  );
}
