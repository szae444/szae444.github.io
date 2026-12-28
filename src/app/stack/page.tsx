import React from "react";
import Image from "next/image";
import { STACK_GROUPS } from "@/data/portfolio";
import { STACK_LOGOS, STACK_MARKS } from "@/data/brandAssets";

export default function StackPage() {
  return (
    <div className="page-wrap">
      <h1 className="page-h1">tech stack</h1>
      <p className="page-lead">
        The tools, models, frameworks, and runtimes I reach for — across applied AI, local inference, and editorial frontend engineering.
      </p>
      <div className="stack-groups">
        {STACK_GROUPS.map((g) => (
          <section key={g.cat}>
            <h2 className="cat-label">{g.cat}</h2>
            <div className="stack-logo-grid">
              {g.items.map((item) => (
                <div key={item} className="stack-logo-card">
                  <span className="stack-logo-image" aria-hidden="true">
                    {STACK_LOGOS[item] ? <Image src={STACK_LOGOS[item]} alt="" width={30} height={30} /> : <span className="stack-logo-glyph">{STACK_MARKS[item] ?? "•"}</span>}
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
