"use client";

import { useState } from "react";
import { profile } from "@/data/content";
import Reveal from "@/components/ui/Reveal";
import SplitReveal from "@/components/ui/SplitReveal";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const channels = [
    { name: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { name: "GitHub", value: "github.com/szae444", href: profile.github },
    { name: "LinkedIn", value: "in/sebastian-lazarte", href: profile.linkedin },
    { name: "Studio", value: `${profile.studio.name} · ${profile.studio.note}`, href: "#index" },
  ];

  return (
    <section id="contact" className="relative overflow-hidden bg-invert-bg py-24 text-invert-fg sm:py-32">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6">
        <Reveal>
          <span className="label flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-signal" /> Contact
          </span>
        </Reveal>

        <h2 className="mt-8 text-[clamp(3rem,10.5vw,10rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.035em] [font-variation-settings:'wdth'_70]">
          <SplitReveal words={["Let's", "build"]} />
          <br />
          <SplitReveal
            words={[
              <span key="a" className="serif-i normal-case tracking-[-0.02em]">
                something
              </span>,
              "useful.",
            ]}
            delay={0.15}
          />
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="max-w-md text-pretty text-lg leading-relaxed opacity-70">
              Hiring for an internship, need a site written from scratch, or building something with local AI? Tell me
              about it. I reply within a day.
            </p>
            <button
              onClick={copy}
              className="label mt-8 inline-flex items-center gap-3 rounded-full bg-invert-fg px-5 py-3 text-invert-bg transition-opacity hover:opacity-85"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-signal" />
              {copied ? "Copied to clipboard ✓" : "Copy my email"}
            </button>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <ul className="border-t border-current/15">
              {channels.map((c) => (
                <li key={c.name}>
                  <a
                    href={c.href}
                    {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-baseline justify-between gap-6 border-b border-current/15 py-5"
                  >
                    <span className="text-2xl font-bold tracking-[-0.02em] sm:text-3xl">{c.name}</span>
                    <span className="label flex min-w-0 items-center gap-3 normal-case tracking-normal opacity-60 transition-opacity group-hover:opacity-100">
                      <span className="truncate">{c.value}</span>
                      <span>↗</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
