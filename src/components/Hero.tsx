"use client";

import { motion } from "motion/react";
import { profile, siteStack } from "@/data/content";
import EchoName from "@/components/hero/EchoName";
import StatusCard from "@/components/hero/StatusCard";
import Magnetic from "@/components/ui/Magnetic";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-line pt-24 sm:pt-28">
      <div aria-hidden className="grid-paper pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6">
        {/* Spec strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="label flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-line pb-3 text-muted"
        >
          <span className="flex items-center gap-2 text-fg">
            <span className="h-1.5 w-1.5 rounded-full bg-ok" /> {profile.availability}
          </span>
          <span className="hidden h-px flex-1 bg-line md:block" />
          <span>{profile.role}</span>
          <span className="text-faint">/</span>
          <span>{profile.location}</span>
        </motion.div>

        <div className="pt-10 sm:pt-14">
          <EchoName words={[profile.first, profile.last]} />
          <p className="label mt-4 hidden text-faint md:block">
            ← move across the page: the name runs through Archivo&apos;s width axis, 62 → 125
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 pb-14 pt-10 lg:grid-cols-12 lg:items-end lg:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease }}
            className="lg:col-span-7"
          >
            <h1 className="text-balance text-[clamp(1.6rem,3.1vw,2.6rem)] font-normal leading-[1.12] tracking-[-0.02em] [font-variation-settings:'wdth'_92]">
              I build AI products that work where people{" "}
              <span className="serif-i text-[1.12em]">actually are</span>: on a student&apos;s phone, a factory
              floor, a laptop with <span className="serif-i text-[1.12em]">no signal.</span>
            </h1>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Magnetic strength={0.3}>
                <a href="#work" className="label inline-flex items-center gap-3 rounded-full bg-fg px-5 py-3 text-bg transition-opacity hover:opacity-85">
                  <span className="h-1.5 w-1.5 rounded-full bg-signal" /> See selected work
                </a>
              </Magnetic>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="label link-u text-fg">
                GitHub ↗
              </a>
              <a href="#contact" className="label link-u text-muted">
                Or just say hello
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75, ease }}
            className="lg:col-span-5 lg:justify-self-end"
          >
            <StatusCard />
          </motion.div>
        </div>
      </div>

      {/* This site runs on */}
      <div className="relative flex items-center border-t border-line">
        <span className="label shrink-0 border-r border-line px-4 py-4 text-faint sm:px-6">This site runs on</span>
        <div className="mask-x overflow-hidden">
          <div className="flex w-max animate-marquee items-center">
            {[...siteStack, ...siteStack].map((s, i) => (
              <span key={i} className="label flex items-center gap-6 px-3 text-muted">
                {s}
                <span className="text-faint">·</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
