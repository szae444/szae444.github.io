import type { ReactNode } from "react";
import { education, experience, toolkit } from "@/data/content";
import Reveal from "@/components/ui/Reveal";
import Portrait from "@/components/about/Portrait";

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Reveal>
      <div className="grid grid-cols-1 gap-4 border-t border-line py-10 lg:grid-cols-12 lg:gap-10">
        <span className="label text-faint lg:col-span-3">{label}</span>
        <div className="lg:col-span-9">{children}</div>
      </div>
    </Reveal>
  );
}

export default function About() {
  return (
    <section id="about" className="border-b border-line py-24 sm:py-32">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6">
        <Reveal className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <span className="label flex items-center gap-2 self-start text-fg lg:col-span-3 lg:pt-3">
            <span className="h-1 w-1 rounded-full bg-signal" /> About
          </span>
          <p className="text-balance text-[clamp(1.75rem,3.6vw,3.25rem)] leading-[1.08] tracking-[-0.025em] lg:col-span-9 [font-variation-settings:'wdth'_88]">
            I learned to code <span className="serif-i">for fun</span>. Now I study AI engineering and build software for the people around me: classmates, clients, family, and every student applying for college.
          </p>
        </Reveal>

        <Row label="Story">
          <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-[minmax(0,1fr)_auto] md:gap-14">
          <div className="order-2 max-w-2xl space-y-4 text-pretty text-[17px] leading-relaxed text-muted md:order-1">
            <p>
              I&apos;m Sebastian, a Filipino developer studying Artificial Intelligence Engineering at
              National University. I&apos;m head engineer of <span className="text-fg">EskwelaGo</span>, a scholarship
              and entrance-exam tracker for Filipino students, and I run{" "}
              <span className="text-fg">szae.dev</span>, a one-person studio that writes websites from scratch.
            </p>
            <p>
              The AI work I care about runs where the people are. Foreman and Tantiya both run their models on one
              laptop, with no cloud bill and no signal needed, because the places that need help most usually have
              neither.
            </p>
            <p>
              The same idea shapes my own apps. <span className="text-fg">800k</span> keeps your money data on your
              phone, and <span className="text-fg">Archive</span> develops every photo on the device and never uploads
              one.
            </p>
          </div>
          <div className="order-1 md:order-2 md:pr-4">
            <Portrait />
          </div>
          </div>
        </Row>

        <Row label="Experience">
          <ul className="space-y-7">
            {experience.map((e) => (
              <li key={e.org}>
                <div className="flex items-baseline gap-4">
                  <span className="text-lg font-semibold">{e.org}</span>
                  <span className="hidden h-px flex-1 translate-y-[-4px] bg-line sm:block" />
                  <span className="label ml-auto shrink-0 text-faint sm:ml-0">{e.period}</span>
                </div>
                <p className="mt-0.5 text-fg/80">{e.role}</p>
                <p className="mt-1 max-w-xl text-pretty text-[15px] leading-relaxed text-muted">{e.note}</p>
              </li>
            ))}
          </ul>
        </Row>

        <Row label="Education">
          <div className="flex items-baseline gap-4">
            <span className="text-lg font-semibold">{education.school}</span>
            <span className="hidden h-px flex-1 translate-y-[-4px] bg-line sm:block" />
            <span className="label ml-auto shrink-0 text-faint sm:ml-0">{education.period}</span>
          </div>
          <p className="mt-0.5 text-fg/80">{education.degree}</p>
        </Row>

        <Row label="Toolkit">
          <p className="max-w-2xl text-pretty text-[17px] leading-relaxed text-muted">{toolkit}</p>
        </Row>
      </div>
    </section>
  );
}
