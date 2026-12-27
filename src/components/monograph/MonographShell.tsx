"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_PROFILE } from "@/data/portfolio";

type ThemeMode = "system" | "light" | "dark";

const TYPING_PROMPTS = [
  "hybrid retrieval with deterministic refusal beats naive vector search every single time",
  "local first ai runs on one laptop when cell towers go down after a typhoon",
  "good software hides complexity so users can focus on the work that actually matters",
];

function answerQuestion(q: string): string {
  const lq = q.toLowerCase();
  if (lq.includes("eskwelago")) {
    return "EskwelaGo (eskwelago.vercel.app) indexes 2,254 colleges & 14,749 senior highs across all 18 Philippine regions, 100% free, with Lighthouse 100 and Bob AI.";
  }
  if (lq.includes("foreman") || lq.includes("amd") || lq.includes("ryzen")) {
    return "Foreman chains PatchCore (AUROC 0.9956) into Gemma 4 grounded in machine manuals — diagnosing 12/12 faults strictly CPU-only on an AMD Ryzen laptop.";
  }
  if (lq.includes("800k") || lq.includes("archive")) {
    return "800k is an offline-first peso budget PWA with Dexie + WebLLM (58/60 exact answers locally). Archive is a 17-camera hand-written WebGL2 film app with 0 cloud uploads.";
  }
  if (lq.includes("stack")) {
    return "Core stack: TypeScript & Python — Next.js 16, React 19, Astro, Tailwind, FastAPI, Firestore, Prisma, PyTorch, WebGL2, Ollama, llama.cpp, WebLLM, and FastMCP.";
  }
  return "Sebastian Lazarte (@szae444) builds local-first AI and web products: EskwelaGo, EDGAR-Sentinel, Foreman, Tantiya, 800k, Archive, RETICLE, and szae.dev.";
}

export default function MonographShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const isDeck = pathname.startsWith("/presentation");

  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [soundOn, setSoundOn] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Modals & Drawers
  const [askOpen, setAskOpen] = useState(false);
  const [askInput, setAskInput] = useState("");
  const [askThread, setAskThread] = useState<{ role: "bot" | "user"; text: string }[]>([
    { role: "bot", text: "Ask anything about Sebastian Lazarte’s AI builds, GitHub repos, stack, or availability." },
  ]);

  const [typingOpen, setTypingOpen] = useState(false);
  const [promptText, setPromptText] = useState(TYPING_PROMPTS[0]);
  const [typed, setTyped] = useState("");
  const [timeLeft, setTimeLeft] = useState(30);
  const [startMs, setStartMs] = useState<number | null>(null);

  const [chatOpen, setChatOpen] = useState(false);
  const [chatName, setChatName] = useState("");
  const [chatMsg, setChatMsg] = useState("");
  const [chatList, setChatList] = useState<{ user: string; time: string; text: string }[]>([
    { user: "szae444", time: "pinned", text: "Welcome! Drop a note, project idea, or say hi." },
    { user: "clarence", time: "2h ago", text: "EskwelaGo directory is looking super clean!" },
  ]);

  const [tourOpen, setTourOpen] = useState(false);
  const [tourCursor, setTourCursor] = useState<{ show: boolean; x: number; y: number; msg: string }>({
    show: false,
    x: -200,
    y: -200,
    msg: "",
  });

  const playTick = useCallback(() => {
    if (!soundOn) return;
    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) audioCtxRef.current = new Ctx();
      const ctx = audioCtxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(640, ctx.currentTime);
      gain.gain.setValueAtTime(0.03, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.045);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } catch {}
  }, [soundOn]);

  // Apply theme with circular View Transitions reveal
  const applyTheme = useCallback((mode: ThemeMode, e?: React.MouseEvent) => {
    const isDark = mode === "dark" || (mode === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    const update = () => {
      document.documentElement.classList.toggle("dark", isDark);
      setTheme(mode);
      try { localStorage.setItem("szae-theme", mode); } catch {}
    };

    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
    if (doc.startViewTransition && e && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const x = e.clientX;
      const y = e.clientY;
      const endR = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      const vt = doc.startViewTransition(update);
      vt.ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endR}px at ${x}px ${y}px)`] },
          { duration: 480, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" }
        );
      });
    } else {
      document.documentElement.classList.add("theme-anim");
      update();
      setTimeout(() => document.documentElement.classList.remove("theme-anim"), 500);
    }
  }, []);

  // Init saved theme, chat, and first-visit tour
  useEffect(() => {
    try {
      const saved = (localStorage.getItem("szae-theme") as ThemeMode) || "dark";
      applyTheme(saved);
      const savedChat = JSON.parse(localStorage.getItem("szae-chat") || "null");
      if (Array.isArray(savedChat) && savedChat.length) setChatList(savedChat);
      if (!sessionStorage.getItem("szae-tour-seen") && window.innerWidth > 960 && !isDeck) {
        const t = setTimeout(() => setTourOpen(true), 600);
        return () => clearTimeout(t);
      }
    } catch {}
  }, [applyTheme, isDeck]);

  // Global keyboard shortcuts (Alt+K, Alt+J, Escape)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setAskOpen(true);
      } else if (e.altKey && e.key.toLowerCase() === "j") {
        e.preventDefault();
        setTyped("");
        setStartMs(null);
        setTimeLeft(30);
        setPromptText(TYPING_PROMPTS[Math.floor(Math.random() * TYPING_PROMPTS.length)]);
        setTypingOpen(true);
      } else if (e.key === "Escape") {
        setAskOpen(false);
        setTypingOpen(false);
        setChatOpen(false);
        setTourOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Typing timer
  useEffect(() => {
    if (!typingOpen || !startMs || timeLeft <= 0) return;
    const id = setInterval(() => setTimeLeft((t) => Math.max(0, t - 1)), 1000);
    return () => clearInterval(id);
  }, [typingOpen, startMs, timeLeft]);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Pointer sheen delegation
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const card = (e.target as HTMLElement | null)?.closest<HTMLElement>(".sheen-card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--cx", `${e.clientX - r.left}px`);
      card.style.setProperty("--cy", `${e.clientY - r.top}px`);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const isActive = (href: string) => {
    const clean = pathname.replace(/\/$/, "") || "/";
    return clean === href;
  };

  const runTour = async () => {
    try { sessionStorage.setItem("szae-tour-seen", "1"); } catch {}
    setTourOpen(false);
    const stops = [
      { sel: 'a[href="/projects/"]', msg: "13 shipped AI & web projects" },
      { sel: 'a[href="/shop/"]', msg: "Guides & open-source kits" },
      { sel: "#openChatBtn", msg: "Live community chat drawer" },
      { sel: "#openAskBtn", msg: "Alt + K to ask anything" },
      { sel: ".theme-switch", msg: "Circular dark / light reveal" },
    ];
    for (const s of stops) {
      const el = document.querySelector(s.sel);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      setTourCursor({ show: true, x: r.left + r.width / 2, y: r.top + r.height / 2, msg: s.msg });
      await new Promise((res) => setTimeout(res, 1200));
    }
    setTourCursor((c) => ({ ...c, show: false }));
  };

  if (isDeck) {
    return (
      <>
        <div className="halftone-bg halftone mask-tr" aria-hidden="true" />
        <div className="halftone-bg-bl halftone halftone-dense mask-bl" aria-hidden="true" />
        <main id="main">{children}</main>
      </>
    );
  }

  let okChars = 0;
  for (let i = 0; i < typed.length; i++) if (typed[i] === promptText[i]) okChars++;
  const acc = typed.length ? Math.round((okChars / typed.length) * 100) : 100;
  const wpm = startMs ? Math.round((okChars / 5) / Math.max((Date.now() - startMs) / 60000, 0.02)) : 0;

  return (
    <>
      <div className="halftone-bg halftone mask-tr" aria-hidden="true" />
      <div className="halftone-bg-bl halftone halftone-dense mask-bl" aria-hidden="true" />

      {tourCursor.show && (
        <div className="tour-cursor" style={{ transform: `translate3d(${tourCursor.x}px, ${tourCursor.y}px, 0)` }} aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M5 3l14 9-6.5 1.5L10 20 5 3z" /></svg>
          <span className="tour-tooltip">{tourCursor.msg}</span>
        </div>
      )}

      {/* Mobile Top Bar (Exact bryllim.com minimal header: font-pixel brand + single clean hamburger) */}
      <header className="mobile-bar">
        <Link href="/" className="mobile-brand">{SITE_PROFILE.name}</Link>
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => { playTick(); setMobileOpen((v) => !v); }}
          aria-label="Open menu"
          aria-expanded={mobileOpen}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </header>

      {mobileOpen && <div className="sidebar-backdrop" onClick={() => setMobileOpen(false)} />}

      <div className="site-shell">
        <aside className={`sidebar ${mobileOpen ? "is-open" : ""}`} aria-label="Site navigation">
          <div>
            <div className="sidebar-header-row">
              <Link href="/" className="brand-name" onClick={playTick}>{SITE_PROFILE.name}</Link>
              <button type="button" className="sidebar-close-btn" onClick={() => setMobileOpen(false)} aria-label="Close navigation">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M18 6 6 18M6 6l12 12" /></svg>
              </button>
            </div>

            <nav className="nav-groups">
              <div className="nav-group">
                <Link href="/shop/" className={`nav-item ${isActive("/shop") ? "is-active" : ""}`} onClick={playTick}>
                  <span className="nav-arrow" aria-hidden="true">→</span>
                  <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
                  <span>Shop</span>
                </Link>
                <Link href="/blog/" className={`nav-item ${isActive("/blog") ? "is-active" : ""}`} onClick={playTick}>
                  <span className="nav-arrow" aria-hidden="true">→</span>
                  <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>
                  <span>Blog</span>
                </Link>
                <Link href="/gear/" className={`nav-item ${isActive("/gear") ? "is-active" : ""}`} onClick={playTick}>
                  <span className="nav-arrow" aria-hidden="true">→</span>
                  <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>
                  <span>Gear</span>
                </Link>
                <Link href="/resources/" className={`nav-item ${isActive("/resources") ? "is-active" : ""}`} onClick={playTick}>
                  <span className="nav-arrow" aria-hidden="true">→</span>
                  <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>
                  <span>Resources</span>
                </Link>
              </div>

              <div className="nav-divider" aria-hidden="true" />

              <div className="nav-group">
                <Link href="/collabs/" className={`nav-item ${isActive("/collabs") ? "is-active" : ""}`} onClick={playTick}>
                  <span className="nav-arrow" aria-hidden="true">→</span>
                  <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                  <span>Collabs</span>
                </Link>
                <Link href="/consulting/" className={`nav-item ${isActive("/consulting") ? "is-active" : ""}`} onClick={playTick}>
                  <span className="nav-arrow" aria-hidden="true">→</span>
                  <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
                  <span>Consulting</span>
                </Link>
              </div>

              <div className="nav-divider" aria-hidden="true" />

              <div className="nav-group">
                {[
                  ["/projects/", "/projects", "Projects"],
                  ["/experience/", "/experience", "Experience"],
                  ["/stack/", "/stack", "Stack"],
                  ["/certifications/", "/certifications", "Certifications"],
                  ["/recommendations/", "/recommendations", "Recommendations"],
                  ["/affiliations/", "/affiliations", "Affiliations"],
                ].map(([href, match, label]) => (
                  <Link key={href} href={href} className={`nav-item ${isActive(match) ? "is-active" : ""}`} onClick={playTick}>
                    <span className="nav-arrow" aria-hidden="true">→</span>
                    <span>{label}</span>
                  </Link>
                ))}
              </div>
            </nav>
          </div>

          <div className="sidebar-dock">
            <div className="dock-shortcuts">
              <button type="button" className="dock-btn" id="openAskBtn" onClick={() => { playTick(); setAskOpen(true); }}>
                <span>Ask anything</span>
                <span className="kbd-group"><kbd>Alt</kbd><span className="kbd-plus">+</span><kbd>K</kbd></span>
              </button>
              <button type="button" className="dock-btn" onClick={() => { playTick(); setTyped(""); setStartMs(null); setTimeLeft(30); setTypingOpen(true); }}>
                <span>Typing test</span>
                <span className="kbd-group"><kbd>Alt</kbd><span className="kbd-plus">+</span><kbd>J</kbd></span>
              </button>
            </div>

            <div className="dock-presence-block">
              <div className="avatar-stack" aria-hidden="true">
                <span className="av-dot">SL</span>
                <span className="av-dot">CL</span>
                <span className="av-dot">MK</span>
                <span className="av-more">+2</span>
              </div>
              <div className="dock-presence">
                <span className="presence-text"><strong>5</strong> people viewing now</span>
              </div>
              <button type="button" className="chat-trigger" id="openChatBtn" onClick={() => { playTick(); setChatOpen(true); }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
                <span>community chat</span>
              </button>
            </div>

            <div className="dock-controls">
              <div className="theme-switch" role="group" aria-label="Theme">
                <button type="button" className={`theme-opt ${theme === "system" ? "is-active" : ""}`} onClick={(e) => { playTick(); applyTheme("system", e); }} aria-label="System theme">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></svg>
                </button>
                <button type="button" className={`theme-opt ${theme === "light" ? "is-active" : ""}`} onClick={(e) => { playTick(); applyTheme("light", e); }} aria-label="Light theme">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" /></svg>
                </button>
                <button type="button" className={`theme-opt ${theme === "dark" ? "is-active" : ""}`} onClick={(e) => { playTick(); applyTheme("dark", e); }} aria-label="Dark theme">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>
                </button>
              </div>
              <button type="button" className="sound-btn" aria-pressed={soundOn} onClick={() => setSoundOn((s) => !s)} aria-label="Toggle UI sound">
                {soundOn ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M11 5 6 9H2v6h4l5 4V5z" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07" /></svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M11 5 6 9H2v6h4l5 4V5z" /><line x1="23" y1="9" x2="17" y2="15" /><line x1="17" y1="9" x2="23" y2="15" /></svg>
                )}
              </button>
            </div>

            <div className="dock-footer">
              <p className="dock-caption">For work, collabs &amp; everything else, reach me at</p>
              <a href={`mailto:${SITE_PROFILE.email}`} className="dock-mail">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
                <span>{SITE_PROFILE.email}</span>
              </a>
            </div>
          </div>
        </aside>

        <main className="main-shell" id="main" tabIndex={-1}>{children}</main>
      </div>

      {/* First-Visit Tour Modal */}
      {tourOpen && (
        <div className="modal-backdrop">
          <div className="tour-card" role="dialog" aria-modal="true" aria-labelledby="tourTitle">
            <div className="tour-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M5 3l14 9-6.5 1.5L10 20 5 3z" /></svg>
            </div>
            <h2 id="tourTitle" className="tour-title">Want a quick tour?</h2>
            <p className="tour-sub">My cursor will show you around the site.</p>
            <button type="button" className="btn-solid-full" onClick={runTour}>yes, show me</button>
            <button type="button" className="btn-text-muted" onClick={() => { try { sessionStorage.setItem("szae-tour-seen", "1"); } catch {} setTourOpen(false); }}>no thanks</button>
          </div>
        </div>
      )}

      {/* Ask Anything Modal */}
      {askOpen && (
        <div className="modal-backdrop" onClick={(e) => { if (e.target === e.currentTarget) setAskOpen(false); }}>
          <div className="cmd-card" role="dialog" aria-modal="true" aria-labelledby="askTitle">
            <div className="cmd-header">
              <h2 id="askTitle" className="mono-heading-sm">what do you want to ask?</h2>
              <button type="button" className="cmd-close" onClick={() => setAskOpen(false)}>ESC</button>
            </div>
            <div className="cmd-suggestions">
              {["Tell me about EskwelaGo", "How does Foreman run CPU-only?", "What are 800k and Archive?", "What stack does Sebastian use?"].map((q) => (
                <button key={q} type="button" className="chip-btn" onClick={() => setAskThread((t) => [...t, { role: "user", text: q }, { role: "bot", text: answerQuestion(q) }])}>{q}</button>
              ))}
            </div>
            <div className="cmd-thread">
              {askThread.map((m, i) => (
                <div key={i} className={`cmd-msg ${m.role === "user" ? "is-user" : "is-bot"}`}>{m.text}</div>
              ))}
            </div>
            <form className="cmd-form" onSubmit={(e) => {
              e.preventDefault();
              if (!askInput.trim()) return;
              const q = askInput.trim();
              setAskThread((t) => [...t, { role: "user", text: q }, { role: "bot", text: answerQuestion(q) }]);
              setAskInput("");
            }}>
              <input type="text" value={askInput} onChange={(e) => setAskInput(e.target.value)} placeholder="Ask about EskwelaGo, Foreman, Tantiya, 800k…" autoFocus />
              <button type="submit" className="btn-solid-sm">Ask</button>
            </form>
          </div>
        </div>
      )}

      {/* Typing Test Modal */}
      {typingOpen && (
        <div className="modal-backdrop" onClick={(e) => { if (e.target === e.currentTarget) setTypingOpen(false); }}>
          <div className="cmd-card" role="dialog" aria-modal="true" aria-labelledby="typingTitle">
            <div className="cmd-header">
              <h2 id="typingTitle" className="mono-heading-sm">typing test · 30s</h2>
              <button type="button" className="cmd-close" onClick={() => setTypingOpen(false)}>ESC</button>
            </div>
            <div className="typing-stats mono-meta">
              <span>WPM: <strong className="tabular">{wpm}</strong></span>
              <span>ACC: <strong className="tabular">{acc}%</strong></span>
              <span>TIME: <strong className="tabular">{timeLeft}s</strong></span>
            </div>
            <p className="typing-prompt">
              {[...promptText].map((ch, i) => (
                <span key={i} className={i < typed.length ? (typed[i] === ch ? "ok" : "bad") : ""}>{ch}</span>
              ))}
            </p>
            <input
              type="text"
              className="typing-input"
              value={typed}
              onChange={(e) => {
                if (!startMs && e.target.value.length > 0) setStartMs(Date.now());
                setTyped(e.target.value);
              }}
              placeholder="Start typing the line above…"
              autoFocus
            />
            <div className="typing-footer">
              <button type="button" className="chip-btn" onClick={() => { setTyped(""); setStartMs(null); setTimeLeft(30); setPromptText(TYPING_PROMPTS[Math.floor(Math.random() * TYPING_PROMPTS.length)]); }}>New prompt</button>
              <span className="mono-meta muted">Press ESC to close</span>
            </div>
          </div>
        </div>
      )}

      {/* Community Chat Drawer */}
      {chatOpen && (
        <div className="drawer-backdrop" onClick={(e) => { if (e.target === e.currentTarget) setChatOpen(false); }}>
          <div className="drawer-panel" role="dialog" aria-modal="true" aria-labelledby="chatTitle">
            <div className="cmd-header">
              <div>
                <h2 id="chatTitle" className="mono-heading-sm">community chat</h2>
                <span className="mono-meta">Leave a note or say hi</span>
              </div>
              <button type="button" className="cmd-close" onClick={() => setChatOpen(false)}>ESC</button>
            </div>
            <div className="chat-messages">
              {chatList.map((m, i) => (
                <div key={i} className="chat-bubble">
                  <div className="chat-bubble-meta"><span>@{m.user}</span><span>{m.time}</span></div>
                  <div>{m.text}</div>
                </div>
              ))}
            </div>
            <form className="chat-form" onSubmit={(e) => {
              e.preventDefault();
              if (!chatMsg.trim()) return;
              const next = [...chatList, { user: chatName.trim() || "guest", time: "just now", text: chatMsg.trim() }].slice(-30);
              setChatList(next);
              try { localStorage.setItem("szae-chat", JSON.stringify(next)); } catch {}
              setChatMsg("");
              playTick();
            }}>
              <input type="text" value={chatName} onChange={(e) => setChatName(e.target.value)} placeholder="Your handle (optional)" maxLength={24} />
              <div className="cmd-form">
                <input type="text" value={chatMsg} onChange={(e) => setChatMsg(e.target.value)} placeholder="Write a message…" required maxLength={240} />
                <button type="submit" className="btn-solid-sm">Post</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
