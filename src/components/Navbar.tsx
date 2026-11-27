"use client";

import { useEffect, useState } from "react";
import { nav, profile } from "@/data/content";

function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };
  return (
    <button
      onClick={toggle}
      aria-label="Switch light or dark theme"
      className="group relative grid h-8 w-8 place-items-center rounded-full border border-line-2 transition-colors hover:border-fg"
    >
      <span className="block h-3 w-3 overflow-hidden rounded-full border border-fg">
        <span className="block h-full w-1/2 bg-fg transition-transform duration-500 group-hover:translate-x-full" />
      </span>
    </button>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6">
      <nav
        className={`mx-auto flex max-w-[1360px] items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-500 sm:px-5 ${
          scrolled ? "border-line-2 bg-bg/80 backdrop-blur-md" : "border-transparent"
        }`}
      >
        <a href="#top" className="flex items-center gap-2.5" aria-label="Back to top">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-fg font-sans text-sm font-extrabold text-bg [font-variation-settings:'wdth'_125]">
            s
          </span>
          <span className="label text-fg">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {nav.map((l, i) => (
            <li key={l.href}>
              <a href={l.href} className="label link-u text-muted transition-colors hover:text-fg">
                <span className="text-faint">0{i + 1}</span> {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href="#contact"
            className="label hidden rounded-full bg-fg px-4 py-2 text-bg transition-opacity hover:opacity-80 sm:inline-block"
          >
            Say hello ↗
          </a>
          <button
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-8 w-8 flex-col items-center justify-center gap-1.5 md:hidden"
          >
            <span className={`h-px w-5 bg-fg transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
            <span className={`h-px w-5 bg-fg transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
          </button>
        </div>
      </nav>

      {open && (
        <div className="mx-auto mt-2 max-w-[1360px] rounded-3xl border border-line-2 bg-bg px-6 py-6 md:hidden">
          <ul className="flex flex-col gap-4">
            {nav.map((l, i) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="flex items-baseline gap-3 text-3xl font-bold">
                  <span className="label text-faint">0{i + 1}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
