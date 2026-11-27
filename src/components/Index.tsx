"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { sideWork } from "@/data/content";
import Reveal from "@/components/ui/Reveal";

export default function Index() {
  const [hover, setHover] = useState<number | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28 });
  const sy = useSpring(y, { stiffness: 260, damping: 28 });

  const onMove = (e: React.MouseEvent) => {
    const r = listRef.current?.getBoundingClientRect();
    if (!r) return;
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  const preview = hover !== null ? sideWork[hover] : null;

  return (
    <section id="index" className="border-b border-line py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-3">
          <span className="label flex items-center gap-2 text-fg">
            <span className="h-1 w-1 rounded-full bg-signal" /> Index
          </span>
          <p className="mt-4 max-w-[16rem] text-balance text-2xl leading-tight tracking-[-0.02em]">
            Client sites, tools for classmates, and <span className="serif-i">surprises</span> for people I love.
          </p>
        </Reveal>

        <ul ref={listRef} onMouseMove={onMove} onMouseLeave={() => setHover(null)} className="relative border-t border-line lg:col-span-9">
          {sideWork.map((item, i) => {
            const Tag = item.url ? "a" : "div";
            return (
              <li key={item.name} onMouseEnter={() => setHover(item.image ? i : null)}>
                <Tag
                  {...(item.url ? { href: item.url, target: "_blank", rel: "noopener noreferrer" } : {})}
                  data-caret={item.url ? undefined : ""}
                  className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-2 border-b border-line py-6 sm:grid-cols-[minmax(0,15rem)_1fr_auto]"
                >
                  <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="text-xl font-semibold tracking-[-0.01em] transition-transform duration-500 group-hover:translate-x-1">
                      {item.name}
                    </span>
                    <span className="label text-faint">{item.kind}</span>
                  </span>
                  <span className="col-span-2 max-w-xl text-pretty text-[15px] leading-relaxed text-muted sm:col-span-1">
                    {item.note}
                  </span>
                  <span className="label col-start-2 row-start-1 flex items-center gap-3 text-faint sm:col-start-3">
                    {item.year}
                    <span className={`transition-colors ${item.url ? "text-muted group-hover:text-fg" : "text-transparent"}`}>↗</span>
                  </span>
                </Tag>
              </li>
            );
          })}

          {/* Cursor-following preview (desktop) */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 z-10 hidden lg:block"
            style={{ x: sx, y: sy }}
          >
            <AnimatePresence>
              {preview?.image && (
                <motion.div
                  key={preview.name}
                  initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                  animate={{ opacity: 1, scale: 1, rotate: -2 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="relative -translate-y-1/2 translate-x-8 overflow-hidden rounded-xl border border-line-2 bg-bg-2 shadow-2xl"
                  style={{ width: 300, height: 190 }}
                >
                  <Image src={preview.image} alt="" fill sizes="300px" className="object-cover object-top" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </ul>
      </div>
    </section>
  );
}
