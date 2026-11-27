"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

const GLYPHS: Record<string, string[]> = {
  "0": ["01110", "10001", "10011", "10101", "11001", "10001", "01110"],
  "1": ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  "2": ["01110", "10001", "00001", "00010", "00100", "01000", "11111"],
  "3": ["11111", "00010", "00100", "00010", "00001", "10001", "01110"],
  "4": ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  "5": ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
  "6": ["00110", "01000", "10000", "11110", "10001", "10001", "01110"],
  "7": ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
  "8": ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
  "9": ["01110", "10001", "10001", "01111", "00001", "00010", "01100"],
  "/": ["00001", "00010", "00010", "00100", "01000", "01000", "10000"],
  "%": ["11000", "11001", "00010", "00100", "01000", "10011", "00011"],
  ",": ["00000", "00000", "00000", "00000", "01100", "00100", "01000"],
};

const fmt = (value: string, p: number) =>
  value.replace(/\d+/g, (n) => Math.round(Number(n) * p).toLocaleString("en-US"));

/** A number drawn on a 5×7 LED grid that counts up when it scrolls into view. */
export default function DotMatrix({ value, dot = 4, gap = 2 }: { value: string; dot?: number; gap?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const [text, setText] = useState(() => fmt(value, 1));

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, 1, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (p) => setText(fmt(value, p)),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  const cell = dot + gap;
  const chars = text.split("");
  const charW = 5 * cell + cell; // one column of spacing between glyphs
  const width = chars.length * charW - cell;
  const height = 7 * cell - gap;

  return (
    <span ref={ref} className="inline-block" aria-label={fmt(value, 1)} role="img">
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="block h-auto max-w-full">
        {chars.map((ch, ci) =>
          (GLYPHS[ch] ?? GLYPHS["0"]).flatMap((row, ry) =>
            row.split("").map((bit, rx) => (
              <rect
                key={`${ci}-${ry}-${rx}`}
                x={ci * charW + rx * cell}
                y={ry * cell}
                width={dot}
                height={dot}
                rx={dot / 2}
                fill="currentColor"
                opacity={bit === "1" ? 1 : 0.09}
              />
            )),
          ),
        )}
      </svg>
    </span>
  );
}
