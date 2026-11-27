"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

/** The szae.dev text-cursor motif: a blinking caret that becomes a selection box over links. */
export default function Caret() {
  const [on, setOn] = useState(false);
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { damping: 32, stiffness: 520, mass: 0.35 });
  const sy = useSpring(y, { damping: 32, stiffness: 520, mass: 0.35 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    let target: Element | null = null;
    let shown = false;
    const move = (e: MouseEvent) => {
      if (!shown) {
        shown = true;
        setOn(true);
        document.documentElement.classList.add("has-caret");
      }
      if (target) {
        const r = target.getBoundingClientRect();
        x.set(r.left + r.width / 2);
        y.set(r.top + r.height / 2);
      } else {
        x.set(e.clientX);
        y.set(e.clientY);
      }
    };
    const over = (e: MouseEvent) => {
      const el = e.target instanceof Element ? e.target.closest("a, button, [data-caret]") : null;
      target = el;
      if (el) {
        const r = el.getBoundingClientRect();
        setBox({ w: r.width + 12, h: r.height + 8 });
        x.set(r.left + r.width / 2);
        y.set(r.top + r.height / 2);
      } else {
        setBox(null);
      }
    };
    const leave = () => {
      target = null;
      setBox(null);
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    window.addEventListener("scroll", leave, { passive: true });
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      window.removeEventListener("scroll", leave);
      document.documentElement.classList.remove("has-caret");
    };
  }, [x, y]);

  if (!on) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] mix-blend-difference"
      style={{ x: sx, y: sy }}
    >
      <motion.div
        className={`-translate-x-1/2 -translate-y-1/2 bg-white ${box ? "" : "animate-blink"}`}
        animate={box ? { width: box.w, height: box.h, opacity: 0.9 } : { width: 2, height: 22, opacity: 1 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      />
    </motion.div>
  );
}
