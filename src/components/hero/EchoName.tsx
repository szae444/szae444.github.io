"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "motion/react";

const GHOSTS = [80, 100, 112, 125];

/**
 * The "Echo" mark from szae.dev, applied to a name: the word set condensed (wdth 62)
 * with outline echoes at wider Archivo widths fanning out behind it. Moving the pointer
 * across the hero stretches the solid word through the width axis.
 */
export default function EchoName({ words }: { words: string[] }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const t = useMotionValue(0);
  const st = useSpring(t, { stiffness: 90, damping: 20, mass: 0.6 });
  const wdth = useTransform(st, [0, 1], [62, 125]);
  const fvs = useTransform(wdth, (w) => `"wdth" ${w.toFixed(1)}`);

  useEffect(() => {
    if (reduce) return;
    const section = ref.current?.closest("section");
    if (!section) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = section.getBoundingClientRect();
      t.set(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) ** 1.4);
    };
    const leave = () => t.set(0);
    section.addEventListener("pointermove", move);
    section.addEventListener("pointerleave", leave);
    return () => {
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", leave);
    };
  }, [reduce, t]);

  return (
    <div ref={ref} className="echo select-none text-[clamp(2.9rem,14vw,11rem)] uppercase sm:text-[clamp(2.9rem,11.4vw,11rem)]" aria-label={words.join(" ")} role="img">
      {words.map((word, row) => (
        <div key={word} className="relative w-fit">
          {GHOSTS.map((g, i) => (
            <motion.span
              key={g}
              aria-hidden
              className="echo-ghost whitespace-nowrap"
              style={{ fontVariationSettings: `"wdth" ${g}` }}
              initial={reduce ? false : { opacity: 0, x: -24 }}
              animate={{ opacity: 1 - i * 0.18, x: 0 }}
              transition={{ duration: 0.9, delay: 0.5 + row * 0.12 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              {word}
            </motion.span>
          ))}
          <span className="block overflow-hidden pb-[0.04em]">
            <motion.span
              aria-hidden
              className="relative block whitespace-nowrap"
              style={{ fontVariationSettings: reduce ? `"wdth" 62` : fvs }}
              initial={reduce ? false : { y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.9, delay: 0.1 + row * 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              {word}
            </motion.span>
          </span>
        </div>
      ))}
    </div>
  );
}
