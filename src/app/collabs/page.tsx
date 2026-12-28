import React from "react";
import { InquiryCard } from "@/components/monograph/InquiryCard";

function WorldDotMap() {
  const regions = [
    [10, 18, 12, 24], [14, 22, 25, 38], [32, 48, 10, 22], [35, 44, 23, 40], [50, 74, 12, 28], [66, 78, 30, 40],
  ];
  const dots: React.ReactElement[] = [];
  for (let x = 4; x < 84; x += 2) {
    for (let y = 6; y < 44; y += 2) {
      const hit = regions.some(([x1, x2, y1, y2]) => x >= x1 && x <= x2 && y >= y1 && y <= y2 && (x * 7 + y * 13) % 5 !== 0);
      if (hit) dots.push(<circle key={`${x}-${y}`} cx={x * 8} cy={y * 4.5} r="1.45" fill="currentColor" opacity="0.55" />);
    }
  }
  return (
    <svg className="world-map-svg" viewBox="0 0 680 210" aria-hidden="true">
      {dots}
      <circle cx="566" cy="126" r="4" fill="currentColor" />
      <circle cx="566" cy="126" r="9" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.6" />
    </svg>
  );
}

export default function CollabsPage() {
  return (
    <div className="page-wrap">
      <h1 className="page-h1">collabs</h1>
      <p className="page-lead">I collaborate on student tools, client websites, and local AI experiments. A few projects with shared work are below.</p>
      <div className="logo-strip">
        {["ESKWELAGO", "UNO HEADWEAR", "ATTITUDE DESIGN STUDIO"].map((b) => (
          <div key={b} className="logo-cell">{b}</div>
        ))}
      </div>
      <div className="world-map-card sheen-card">
        <WorldDotMap />
        <div className="mono-meta" style={{ marginTop: 10, letterSpacing: "0.16em" }}>
          BASED IN THE PHILIPPINES · OPEN TO REMOTE COLLABORATION
        </div>
      </div>
      <InquiryCard kicker="COLLABORATION INQUIRY" />
    </div>
  );
}
