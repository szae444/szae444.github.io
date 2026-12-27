"use client";

import { useEffect, useState } from "react";

const links = [{ label: "Projects", href: "#projects" }, { label: "More work", href: "#more" }, { label: "About", href: "#about" }, { label: "Contact", href: "#contact" }];
type Theme = "light" | "dark" | "system";

export default function ThemeNav() {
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

  const changeTheme = () => {
    const next: Theme = theme === "system" ? "light" : theme === "light" ? "dark" : "system";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try { if (next === "system") localStorage.removeItem("theme"); else localStorage.setItem("theme", next); } catch {}
  };

  return (
    <header className="site-nav">
      <div className="nav-inner"><a className="brand" href="#top" onClick={() => setOpen(false)}><span>szae<span className="brand-dot">.</span></span><span className="brand-name">Sebastian Lazarte</span></a>
        <nav className={open ? "nav-links is-open" : "nav-links"} aria-label="Main navigation" id="main-nav">{links.map((link, index) => <a key={link.href} href={link.href} onClick={() => setOpen(false)}><span>{String(index + 1).padStart(2, "0")}</span>{link.label}</a>)}</nav>
        <div className="nav-actions"><button className="theme-button" onClick={changeTheme} aria-label={`Theme: ${theme}. Switch theme`}>◐ <span>{theme}</span></button><button className="menu-button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="main-nav" aria-label={open ? "Close menu" : "Open menu"}>{open ? "Close" : "Menu"}</button></div>
      </div>
    </header>
  );
}
