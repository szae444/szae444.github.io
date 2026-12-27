"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/data/content";

type Theme = "system" | "light" | "dark";
const pages = [{ label: "Home", href: "/" }, { label: "Projects", href: "/projects" }, { label: "Experience", href: "/experience" }, { label: "Stack", href: "/stack" }];
const sections = [{ label: "About", href: "/#about" }, { label: "Contact", href: "/#contact" }];

export default function ThemeNav() {
  const pathname = usePathname();
  const [theme, setTheme] = useState<Theme>("system");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const saved = localStorage.getItem("theme");
        if (saved === "light" || saved === "dark") setTheme(saved);
      } catch {}
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const setChoice = (choice: Theme) => {
    setTheme(choice);
    document.documentElement.setAttribute("data-theme", choice);
    try { if (choice === "system") localStorage.removeItem("theme"); else localStorage.setItem("theme", choice); } catch {}
  };

  return <header className="site-nav"><div className="nav-inner">
    <Link className="brand" href="/" onClick={() => setOpen(false)}><span>szae<span className="brand-dot">.</span></span><span className="brand-name">Sebastian Lazarte</span></Link>
    <nav className={open ? "nav-links is-open" : "nav-links"} aria-label="Main navigation" id="main-nav">
      <div className="nav-group">{pages.map((item, index) => <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} onClick={() => setOpen(false)}><span>{String(index + 1).padStart(2, "0")}</span>{item.label}</Link>)}</div>
      <div className="nav-group">{sections.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}<span className="nav-arrow">↗</span></Link>)}</div>
      <div className="mobile-theme-choices" role="group" aria-label="Color theme">{(["system", "light", "dark"] as Theme[]).map((choice) => <button key={choice} aria-pressed={theme === choice} onClick={() => setChoice(choice)}>{choice}</button>)}</div>
    </nav>
    <div className="nav-actions"><div className="sidebar-note"><span className="sidebar-note-label">Current focus / 2026</span><p>Human-scale products.<br />Local-first AI.<br />Useful things on the web.</p><span className="sidebar-note-mark" aria-hidden="true">✳</span></div><div className="theme-choices" role="group" aria-label="Color theme">{(["system", "light", "dark"] as Theme[]).map((choice) => <button key={choice} aria-pressed={theme === choice} onClick={() => setChoice(choice)}>{choice}</button>)}</div><a className="nav-email" href={`mailto:${profile.email}`}>For work and collaborations<br /><strong>{profile.email} ↗</strong></a></div>
    <button className="menu-button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="main-nav" aria-label={open ? "Close menu" : "Open menu"}>{open ? "Close" : "Menu"}</button>
  </div></header>;
}
