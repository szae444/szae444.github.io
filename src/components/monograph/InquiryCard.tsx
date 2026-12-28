"use client";

import React, { useState } from "react";
import { SITE_PROFILE } from "@/data/portfolio";

export function InquiryCard({ kicker }: { kicker: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[${kicker}] Inquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${msg}`);
    window.location.href = `mailto:${SITE_PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus("Your email app should open with this message. If it doesn't, use the address below.");
  };

  return (
    <div className="inquiry-card sheen-card">
      <span className="mono-meta">{kicker}</span>
      <h2 className="page-h1" style={{ fontSize: 20, margin: "4px 0 6px" }}>tell me about it</h2>
      <p className="page-lead" style={{ marginBottom: 0 }}>Share the essentials and I&apos;ll get back to you when I can. This form opens your email app.</p>
      <form className="inquiry-form" onSubmit={handleSubmit}>
        <div className="field-group">
          <label htmlFor="cName">Name *</label>
          <input id="cName" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" required />
        </div>
        <div className="field-group">
          <label htmlFor="cEmail">Email *</label>
          <input id="cEmail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" required />
        </div>
        <div className="field-group full">
          <label htmlFor="cMsg">Project or Role Brief *</label>
          <textarea id="cMsg" rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Timeline, goals, and what we’re building…" required />
        </div>
        <div className="full" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <span className="mono-meta" role="status">{status}</span>
          <button type="submit" className="btn-solid-sm">Send message</button>
        </div>
      </form>
      <a href={`mailto:${SITE_PROFILE.email}`} className="action-link">{SITE_PROFILE.email} ↗</a>
    </div>
  );
}
