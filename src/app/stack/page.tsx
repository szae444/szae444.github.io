import React from "react";
import { STACK_GROUPS } from "@/data/portfolio";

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
            <div className="stack-pills">
              {g.items.map((item) => (
                <span key={item} className="stack-chip">{item}</span>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
