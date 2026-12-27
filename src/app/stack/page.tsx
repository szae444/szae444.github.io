import type { Metadata } from "next";
import { work } from "@/data/content";

export const metadata: Metadata = { title: "Stack — Sebastian Lazarte", description: "Tools and technologies used by Sebastian Lazarte across web, product, and local AI projects.", alternates: { canonical: "/stack/" } };

const groups = [
  { name: "Web & product", tools: ["TypeScript", "React", "Next.js 16", "Vite", "Tailwind", "PWA", "WebGL2"] },
  { name: "Data & back end", tools: ["Python", "FastAPI", "Firestore", "Firebase", "SQLite", "Dexie", "Turborepo"] },
  { name: "AI & local models", tools: ["PyTorch", "Gemma 4", "Ollama", "llama.cpp", "WebLLM", "Gemini API"] },
  { name: "Shipping", tools: ["Vercel", "GitHub Pages", "Firebase Hosting"] },
];
const used = new Set(work.flatMap((project) => project.stack));

export default function StackPage() {
  return <main id="main" className="site-main inner-page"><header className="page-header"><p className="page-kicker">Tools in practice</p><h1>stack</h1><p>The tools I reach for across web interfaces, back ends, and AI that can run locally. Each one appears in my work or this site.</p></header>
    <div className="stack-groups">{groups.map((group) => <section className="stack-group" key={group.name}><h2>{group.name}</h2><div className="stack-chips">{group.tools.map((tool) => <span key={tool}>{tool}</span>)}</div></section>)}</div>
    <p className="stack-note">Technologies listed across {work.length} featured projects. {used.size} distinct tools appear in their project details.</p>
  </main>;
}
