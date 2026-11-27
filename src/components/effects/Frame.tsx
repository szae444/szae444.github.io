"use client";

import { useEffect, useState } from "react";

const SECTIONS = ["top", "work", "index", "about", "contact"];

/** Fixed drafting frame: ruled side rails, a section index and a scroll readout. */
export default function Frame() {
  const [pct, setPct] = useState(0);
  const [active, setActive] = useState("top");

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setPct(max > 0 ? Math.round((window.scrollY / max) * 100) : 0);
      let current = "top";
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-30 hidden xl:block">
      <div className="mx-auto flex h-full max-w-[1520px] justify-between px-4">
        <div className="ruler h-full w-3 border-r border-line" />
        <div className="relative h-full w-3 border-l border-line">
          <div className="ruler absolute inset-0" />
          <div className="absolute left-4 top-1/2 flex -translate-y-1/2 flex-col items-start gap-3">
            {SECTIONS.map((id) => (
              <span
                key={id}
                className={`block h-1 w-1 rounded-full transition-colors duration-300 ${
                  id === active ? "bg-signal" : "bg-faint"
                }`}
              />
            ))}
            <span className="label mt-3 tabular-nums text-muted">{String(pct).padStart(2, "0")}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
