"use client";

import { useState } from "react";

export default function ContactCopy({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 2000); }
    catch { window.location.href = `mailto:${email}`; }
  };
  return <button className="quiet-link copy-link" onClick={copy}>{copied ? "Copied ✓" : "Copy email ↗"}</button>;
}
