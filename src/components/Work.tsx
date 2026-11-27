"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { work, type Project } from "@/data/content";
import Reveal from "@/components/ui/Reveal";
import SplitReveal from "@/components/ui/SplitReveal";

const ease = [0.16, 1, 0.3, 1] as const;

function Screen({ project }: { project: Project }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line-2 bg-bg-2">
      <div className="flex items-center gap-3 border-b border-line-2 px-4 py-2.5">
        <span className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-2 w-2 rounded-full border border-line-2" />
          ))}
        </span>
        <span className="label flex min-w-0 flex-1 items-center gap-2 truncate rounded-full bg-bg px-3 py-1 normal-case tracking-normal text-muted">
          <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${project.url ? "bg-ok" : "bg-faint"}`} />
          <span className="truncate">{project.url ? project.url.replace(/^https?:\/\//, "") : `github.com/szae444/${project.slug}`}</span>
        </span>
        <span className="label hidden text-faint sm:inline">{project.year}</span>
      </div>
      <div className="relative aspect-[16/10] bg-bg">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={project.slug}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover object-top"
              priority={project.slug === work[0].slug}
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Links({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-2">
      {project.url && (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="label inline-flex items-center gap-2 rounded-full bg-fg px-4 py-2 text-bg transition-opacity hover:opacity-85"
        >
          {project.urlLabel ?? "Visit"} ↗
        </a>
      )}
      {project.code && (
        <a
          href={project.code}
          target="_blank"
          rel="noopener noreferrer"
          className="label inline-flex items-center gap-2 rounded-full border border-line-2 px-4 py-2 text-fg transition-colors hover:border-fg"
        >
          Source ↗
        </a>
      )}
    </div>
  );
}

function Detail({ project }: { project: Project }) {
  const rows = [
    ["Problem", project.problem],
    ["Built", project.built],
    ["Result", project.result],
  ];
  return (
    <div className="pb-8 pt-2">
      <p className="text-balance text-xl leading-snug [font-variation-settings:'wdth'_92]">
        <span className="serif-i text-[1.1em]">{project.oneLiner}</span>
      </p>
      <dl className="mt-6 space-y-4">
        {rows.map(([k, v]) => (
          <div key={k} className="grid grid-cols-1 gap-1 sm:grid-cols-[5.5rem_1fr] sm:gap-4">
            <dt className="label pt-1 text-faint">{k}</dt>
            <dd className="text-pretty text-[15px] leading-relaxed text-muted">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-6 flex flex-wrap gap-1.5">
        {project.stack.map((s) => (
          <span key={s} className="label rounded-full border border-line-2 px-2.5 py-1 normal-case tracking-normal text-muted">
            {s}
          </span>
        ))}
      </div>
      <div className="mt-6">
        <Links project={project} />
      </div>
    </div>
  );
}

export default function Work() {
  const [active, setActive] = useState(0);
  const current = work[active];

  return (
    <section id="work" className="border-b border-line py-24 sm:py-32">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <span className="label flex items-center gap-2 text-fg">
              <span className="h-1 w-1 rounded-full bg-signal" /> Selected work
            </span>
            <span className="label mt-2 block text-faint">{String(work.length).padStart(2, "0")} case studies</span>
          </Reveal>
          <div className="lg:col-span-9">
            <h2 className="text-balance text-[clamp(2.4rem,6vw,5.5rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.03em] [font-variation-settings:'wdth'_75]">
              <SplitReveal words={["Things", "I", "shipped"]} />{" "}
              <span className="serif-i normal-case tracking-normal">
                <SplitReveal words={["this", "year."]} delay={0.2} />
              </span>
            </h2>
            <p className="mt-5 max-w-xl text-pretty text-muted">
              Each one is live or open source. Pick a project to read what the problem was, what I built and what
              happened.
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Desktop: sticky screen that follows the selected project */}
          <div className="hidden lg:col-span-7 lg:block">
            <div className="sticky top-24">
              <Screen project={current} />
              <div className="mt-3 flex items-center justify-between">
                <span className="label text-faint">{current.kind}</span>
                <span className="label tabular-nums text-muted">
                  {String(active + 1).padStart(2, "0")} / {String(work.length).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>

          <ol className="border-t border-line lg:col-span-5">
            {work.map((p, i) => {
              const open = i === active;
              return (
                <li key={p.slug} className="border-b border-line">
                  <button
                    onClick={() => setActive(i)}
                    aria-expanded={open}
                    className="group flex w-full items-start gap-4 py-5 text-left"
                  >
                    <span className={`label mt-1.5 w-6 tabular-nums ${open ? "text-signal" : "text-faint"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1">
                      <span
                        className={`block text-2xl font-bold tracking-[-0.02em] transition-colors sm:text-[1.75rem] ${
                          open ? "text-fg" : "text-muted group-hover:text-fg"
                        }`}
                      >
                        {p.name}
                      </span>
                      <span className="label mt-1 block text-faint">
                        {p.kind} · {p.role}
                      </span>
                    </span>
                    <span
                      className={`mt-2 text-lg leading-none transition-transform duration-500 ${open ? "rotate-45 text-fg" : "text-faint"}`}
                    >
                      +
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        key="detail"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.55, ease }}
                        className="overflow-hidden"
                      >
                        <div className="sm:pl-10">
                          <div className="mb-6 lg:hidden">
                            <Screen project={p} />
                          </div>
                          <Detail project={p} />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
