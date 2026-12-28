"use client";

import { useEffect, useRef } from "react";

const SIZE = 400;
const CENTER = SIZE / 2;
const DOTS: { x: number; y: number; radius: number }[] = [];

for (let y = -158; y <= 158; y += 7.7) {
  for (let x = -158; x <= 158; x += 7.7) {
    const radius = Math.hypot(x, y);
    if (radius > 66 && radius < 159) DOTS.push({ x, y, radius });
  }
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const ORB_PALETTES = {
  coral: { dark: "255,143,116", light: "167,56,37", bearing: -2.3 },
  mint: { dark: "134,225,179", light: "20,113,77", bearing: -0.7 },
  blue: { dark: "153,180,255", light: "52,79,166", bearing: 1.25 },
};

export function CursorOrb({ tone }: { tone: keyof typeof ORB_PALETTES }) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!root || !canvas || !context) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = SIZE * dpr;
    canvas.height = SIZE * dpr;
    context.setTransform(dpr, 0, 0, dpr, 0, 0);

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hover = window.matchMedia("(hover: hover) and (pointer: fine)");
    const state = { x: 0, y: 0, targetX: 0, targetY: 0, frame: 0, visible: true };
    let centerX = 0;
    let centerY = 0;
    let reach = 1;

    const measure = () => {
      const bounds = root.getBoundingClientRect();
      centerX = bounds.left + bounds.width / 2;
      centerY = bounds.top + bounds.height / 2;
      reach = Math.max(bounds.width * 0.55, 1);
    };

    const draw = () => {
      const dark = document.documentElement.classList.contains("dark");
      const ink = dark ? "244,244,245" : "24,24,27";
      const muted = dark ? "135,135,146" : "100,100,110";
      const palette = ORB_PALETTES[tone];
      const accent = dark ? palette.dark : palette.light;
      context.clearRect(0, 0, SIZE, SIZE);

      // The radial calibration ticks stay fixed while the dotted field turns its gaze.
      context.lineWidth = 1.3;
      for (let index = 0; index < 60; index++) {
        const angle = (index / 60) * Math.PI * 2 - Math.PI / 2;
        const inner = index % 5 === 0 ? 178 : 184;
        const outer = 193;
        context.strokeStyle = `rgba(${muted},${index % 5 === 0 ? 0.36 : 0.2})`;
        context.beginPath();
        context.moveTo(CENTER + Math.cos(angle) * inner, CENTER + Math.sin(angle) * inner);
        context.lineTo(CENTER + Math.cos(angle) * outer, CENTER + Math.sin(angle) * outer);
        context.stroke();
      }

      for (const dot of DOTS) {
        const nx = dot.x / 159;
        const ny = dot.y / 159;
        const upperLeftLight = 0.56 - nx * 0.28 - ny * 0.24;
        const gazeLight = (-state.x * nx - state.y * ny) * 0.12;
        const edgeFade = clamp((159 - dot.radius) / 13, 0, 1);
        const alpha = clamp((upperLeftLight + gazeLight) * edgeFade, 0.09, 0.92);
        const parallax = (1 - dot.radius / 159) * 21 + 8;
        const px = CENTER + dot.x + state.x * parallax;
        const py = CENTER + dot.y + state.y * parallax;
        const angle = Math.atan2(ny, nx);
        const highlight = Math.cos(angle - palette.bearing - state.x * 0.28);
        context.fillStyle = `rgba(${highlight > 0.76 ? accent : ink},${alpha.toFixed(3)})`;
        context.beginPath();
        context.arc(px, py, 1.15 + alpha * 0.9, 0, Math.PI * 2);
        context.fill();
      }

      // Two small clusters respond more directly, like eyes following the pointer.
      context.fillStyle = `rgba(${ink},0.96)`;
      for (const eyeX of [-31, 31]) {
        for (const [x, y] of [[-11, 4], [-6, -3], [1, -6], [8, -3], [13, 4]]) {
          context.beginPath();
          context.arc(CENTER + eyeX + x + state.x * 18, CENTER + 20 + y + state.y * 14, 3.1, 0, Math.PI * 2);
          context.fill();
        }
      }

      context.fillStyle = `rgb(${accent})`;
      context.beginPath();
      context.arc(CENTER + 22 + state.x * 8, CENTER - 147 + state.y * 8, 2.5, 0, Math.PI * 2);
      context.fill();
      const markerAngle = Math.atan2(0.78 + state.y * 1.5, 0.62 + state.x * 1.5);
      context.beginPath();
      context.arc(CENTER + Math.cos(markerAngle) * 188, CENTER + Math.sin(markerAngle) * 188, 4.6, 0, Math.PI * 2);
      context.fill();
    };

    const animate = () => {
      state.frame = 0;
      if (!state.visible) return;
      state.x += (state.targetX - state.x) * 0.14;
      state.y += (state.targetY - state.y) * 0.14;
      if (Math.abs(state.targetX - state.x) < 0.001) state.x = state.targetX;
      if (Math.abs(state.targetY - state.y) < 0.001) state.y = state.targetY;
      draw();
      if (state.x !== state.targetX || state.y !== state.targetY) state.frame = requestAnimationFrame(animate);
    };

    const queue = () => {
      if (!state.frame && state.visible) state.frame = requestAnimationFrame(animate);
    };
    const onPointerMove = (event: PointerEvent) => {
      if (motion.matches || !hover.matches || event.pointerType === "touch") return;
      state.targetX = clamp((event.clientX - centerX) / reach, -1, 1);
      state.targetY = clamp((event.clientY - centerY) / reach, -1, 1);
      queue();
    };
    const reset = () => {
      state.targetX = 0;
      state.targetY = 0;
      queue();
    };
    const onMotionChange = () => {
      if (motion.matches) {
        state.x = 0;
        state.y = 0;
        state.targetX = 0;
        state.targetY = 0;
        if (state.frame) cancelAnimationFrame(state.frame);
        state.frame = 0;
        draw();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      state.visible = entry.isIntersecting;
      if (!state.visible && state.frame) {
        cancelAnimationFrame(state.frame);
        state.frame = 0;
      }
      if (state.visible) queue();
    });
    const themeObserver = new MutationObserver(draw);

    measure();
    draw();
    root.dataset.ready = "true";
    observer.observe(root);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", reset);
    window.addEventListener("resize", measure, { passive: true });
    window.addEventListener("scroll", measure, { passive: true });
    motion.addEventListener("change", onMotionChange);
    hover.addEventListener("change", reset);

    return () => {
      observer.disconnect();
      themeObserver.disconnect();
      if (state.frame) cancelAnimationFrame(state.frame);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", reset);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure);
      motion.removeEventListener("change", onMotionChange);
      hover.removeEventListener("change", reset);
    };
  }, [tone]);

  return (
    <span ref={rootRef} className="systems-orbit" aria-hidden="true">
      <span className="systems-orbit-fallback" />
      <canvas ref={canvasRef} className="systems-orbit-canvas" />
    </span>
  );
}
