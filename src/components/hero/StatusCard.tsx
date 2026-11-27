"use client";

import { useEffect, useState } from "react";
import { profile, status } from "@/data/content";

function useManilaTime() {
  const [now, setNow] = useState<{ hm: string; s: string } | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: profile.timeZone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => {
      const [h, m, s] = fmt.format(new Date()).split(":");
      setNow({ hm: `${h}:${m}`, s });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

export default function StatusCard() {
  const now = useManilaTime();

  return (
    <div className="w-full max-w-[380px] rounded-2xl border border-line-2 bg-bg-2/80 font-mono text-[12px] leading-relaxed backdrop-blur-sm [font-variation-settings:'wdth'_90]">
      <div className="flex items-center justify-between border-b border-line-2 px-4 py-2.5">
        <span className="flex items-center gap-2 text-muted">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ok" />
          </span>
          system_status
        </span>
        <span className="text-faint">&gt;_</span>
      </div>

      <div className="px-4 pb-4 pt-3">
        <div className="flex items-baseline gap-2">
          <span className="font-sans text-4xl font-semibold tabular-nums tracking-tight text-fg [font-variation-settings:'wdth'_75]">
            {now ? now.hm : "--:--"}
          </span>
          <span className="tabular-nums text-faint">{now ? now.s : "--"}</span>
          <span className="ml-auto text-muted">PHT · UTC+8</span>
        </div>
        <p className="mt-0.5 text-faint">local time · {profile.location}</p>

        <dl className="mt-4 space-y-1">
          {status.map((row) => (
            <div key={row.key} className="grid grid-cols-[1.25rem_4.5rem_1fr] gap-1">
              <span className="text-faint">&gt;</span>
              <dt className="text-muted">{row.key}</dt>
              <dd className={row.key === "now" ? "text-ok" : "text-fg"}>{row.value}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-4 border-t border-dashed border-line-2 pt-3 text-muted">
          static site · no trackers · built by hand
          <span className="ml-1 inline-block h-3.5 w-[7px] translate-y-[2px] animate-blink bg-fg" />
        </p>
      </div>
    </div>
  );
}
