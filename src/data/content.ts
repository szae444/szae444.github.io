// Single source of truth for site content. Every number here is real and
// traceable to a project README, eval file or live deployment.

export const profile = {
  name: "Sebastian Lazarte",
  first: "Sebastian",
  last: "Lazarte",
  role: "AI engineer & product builder",
  location: "Philippines",
  timeZone: "Asia/Manila",
  email: "etrazalsebastian@gmail.com",
  github: "https://github.com/szae444",
  linkedin: "https://www.linkedin.com/in/sebastian-lazarte-ai",
  studio: { name: "szae.dev", note: "websites, written from scratch" },
  availability: "Open to internships, freelance & early-stage teams",
};

export const status = [
  { key: "now", value: "shipping 800k & Archive" },
  { key: "school", value: "BS AI Engineering · NU" },
  { key: "models", value: "gemma · ollama · llama.cpp" },
  { key: "studio", value: "szae.dev · booking" },
  { key: "reply", value: "< 24h" },
];

export const stats = [
  { value: "17003", label: "schools indexed", note: "EskwelaGo · every CHED college + DepEd senior high" },
  { value: "12/12", label: "faults diagnosed", note: "Foreman · Gemma 4 on a Ryzen CPU, no GPU" },
  { value: "89%", label: "damage triage", note: "Tantiya · damaged vs. not, fully offline" },
  { value: "100", label: "lighthouse", note: "EskwelaGo · 6 routes, production build" },
  { value: "17", label: "film cameras", note: "Archive · one hand-written WebGL2 engine, 0 uploads" },
];

export type Project = {
  slug: string;
  name: string;
  year: string;
  kind: string;
  role: string;
  url?: string;
  urlLabel?: string;
  code?: string;
  image: string;
  imageAlt: string;
  oneLiner: string;
  problem: string;
  built: string;
  result: string;
  stack: string[];
};

export const work: Project[] = [
  {
    slug: "eskwelago",
    name: "EskwelaGo",
    year: "2026",
    kind: "Product · EdTech",
    role: "Head engineer",
    url: "https://eskwelago.vercel.app",
    urlLabel: "eskwelago.vercel.app",
    image: "/work/eskwelago.jpg",
    imageAlt: "EskwelaGo home screen with upcoming entrance exam deadlines",
    oneLiner: "Every Philippine scholarship, entrance exam and school in one place.",
    problem:
      "Filipino students track scholarship and college-exam deadlines across dozens of school sites and Facebook pages, and miss them.",
    built:
      "A Turborepo monorepo on Next.js 16 and Firestore: deadline calendar, checklists, a school directory built from CHED and DepEd records, an admin panel, and Bob AI, an assistant that falls back from OpenRouter to Gemini to a local Ollama model.",
    result:
      "Live with 2,254 colleges and 14,749 senior high schools across all 18 regions. Lighthouse 100 on six routes, 600+ unit tests and 32 end-to-end tests on main.",
    stack: ["Next.js 16", "TypeScript", "Firestore", "Turborepo", "Vercel", "Ollama"],
  },
  {
    slug: "800k",
    name: "800k",
    year: "2026",
    kind: "Product · Personal finance",
    role: "Solo build",
    url: "https://app-800k.web.app",
    urlLabel: "app-800k.web.app",
    image: "/work/800k.jpg",
    imageAlt: "800k budget, Otso Coach chat and subscriptions screens",
    oneLiner: "A peso budget tracker that lives on your phone and works offline.",
    problem:
      "Budget apps want your bank login and an internet connection. Most Filipino students just want to know where their allowance went.",
    built:
      "An installable, offline-first PWA on Next.js 16: local-first storage in IndexedDB (Dexie) with optional Firestore sync, budgets, goals, bills and subscriptions, and Otso Coach, a chat that answers money questions in English or Taglish from a deterministic query parser, with an opt-in on-device LLM (WebLLM) for open-ended chat.",
    result:
      "Live on Firebase Hosting. Money data stays on the phone unless you turn sync on, and Coach answers 58 of 60 test questions exactly without calling any server.",
    stack: ["Next.js 16", "TypeScript", "Dexie", "Firestore", "WebLLM", "PWA"],
  },
  {
    slug: "archive",
    name: "Archive",
    year: "2026",
    kind: "Product · Camera app",
    role: "Solo build",
    url: "https://archive-film-cam.web.app",
    urlLabel: "archive-film-cam.web.app",
    image: "/work/archive.jpg",
    imageAlt: "Archive landing page, camera screen and live film preview",
    oneLiner: "Turns your phone into a film, digicam or instant camera.",
    problem:
      "Retro camera apps upload your photos, sit behind a subscription, or both. People wanted the look without giving up the pictures.",
    built:
      "A home-screen PWA with a hand-written WebGL2 film engine: 17 camera looks with grain, halation, light leaks, dust, instant-film frames and date stamps, developed live in the viewfinder. Photos stay in IndexedDB until you choose to save them; Firebase only syncs settings.",
    result:
      "Live and free on iPhone and Android. Zero photos ever leave the phone, and a demo mode lets you try every camera with sample photos.",
    stack: ["React 19", "TypeScript", "WebGL2", "Vite", "Zustand", "Firebase"],
  },
  {
    slug: "foreman",
    name: "Foreman",
    year: "2026",
    kind: "AI · Hackathon",
    role: "AMD Developer Hackathon ACT III",
    url: "https://szae444.github.io/foreman-amd-hackathon/",
    urlLabel: "live replay",
    code: "https://github.com/szae444/foreman-amd-hackathon",
    image: "/work/foreman.jpg",
    imageAlt: "Foreman inspection UI: anomaly heatmap on a metal nut beside live press-sensor charts",
    oneLiner: "PatchCore finds the defect, Gemma 4 explains it, the manual says how to fix it.",
    problem:
      "On a press line, a camera alarm alone doesn't tell an operator why a part failed or what to do next.",
    built:
      "PatchCore anomaly detection (AUROC 0.9956 on MVTec metal_nut) plus simulated press sensors, a BM25 search over the machine manual, and a Gemma 4 vision model that writes a cited diagnosis a supervisor approves or rejects. FastAPI with a live SSE dashboard.",
    result:
      "Both models run CPU-only on an AMD Ryzen laptop. The live eval diagnosed 12 of 12 injected faults with correct citations, at a median 2.8 minutes per diagnosis.",
    stack: ["PyTorch", "Gemma 4", "llama.cpp", "FastAPI", "SSE"],
  },
  {
    slug: "tantiya",
    name: "Tantiya",
    year: "2026",
    kind: "AI · Hackathon",
    role: "Team build · AppBuildersPH Local AI",
    code: "https://github.com/szae444/tantiya",
    image: "/work/tantiya.jpg",
    imageAlt: "Tantiya triage board sorting typhoon photos into DSWD damage categories",
    oneLiner: "Offline AI damage triage for the days after a typhoon.",
    problem:
      "After a typhoon, social-welfare officers sort damaged houses for DSWD shelter aid exactly when cell networks are down.",
    built:
      "A local web app: a vision model on the laptop suggests a DSWD damage category per photo, an officer confirms every call, and on-device embeddings catch duplicate families (\"Villanueba\" vs \"Villanueva\").",
    result:
      "89% damaged-vs-not agreement on a 37-photo test set at about 7 seconds a photo. The end-to-end test fails if a single request leaves the machine.",
    stack: ["Ollama", "gemma3:4b", "Node", "SQLite", "Vite"],
  },
  {
    slug: "uno-headwear",
    name: "Uno Headwear",
    year: "2026",
    kind: "Client · E-commerce",
    role: "Built & maintained with a collaborator",
    url: "https://unoheadwear.com",
    urlLabel: "unoheadwear.com",
    image: "/work/uno.jpg",
    imageAlt: "Uno Headwear storefront homepage",
    oneLiner: "A live storefront for a streetwear cap brand.",
    problem: "A growing cap brand needed a store it could run itself, with numbers it could trust.",
    built:
      "Catalog, cart and checkout on React and Firebase, an admin panel with live inventory search and order stats, a pinch-to-zoom product viewer, and a WebP image pipeline.",
    result:
      "Live, with Meta Pixel tracking ViewContent, AddToCart and Purchase for the brand's ads.",
    stack: ["React", "Vite", "Firebase", "Tailwind"],
  },
  {
    slug: "studypal",
    name: "StudyPal",
    year: "2026",
    kind: "AI · Study tool",
    role: "Solo build",
    url: "https://studypal-6ad75.web.app",
    urlLabel: "studypal-6ad75.web.app",
    code: "https://github.com/szae444/StudyPal",
    image: "/work/studypal.jpg",
    imageAlt: "StudyPal dashboard",
    oneLiner: "Upload your notes, get reviewers, quizzes and flashcards.",
    problem: "Turning a semester of mixed notes into something you can actually review takes longer than studying.",
    built:
      "Uploads text, PDF, Word, CSV or image notes and uses the Gemini API to generate explanations, quizzes and flashcards, with a planner and a personal library.",
    result: "Live on Firebase Hosting, open source on GitHub.",
    stack: ["React", "Vite", "Firebase", "Gemini API"],
  },
];

export type SideItem = {
  name: string;
  kind: string;
  year: string;
  note: string;
  url?: string;
  image?: string;
};

export const sideWork: SideItem[] = [
  {
    name: "Attitude Design Studio",
    kind: "Client site",
    year: "2026",
    note: "One-page site for a Philippine creative agency. Astro, GSAP, a 42-logo client marquee and a pinned horizontal project gallery.",
    url: "https://attitudedesignstudio.org",
    image: "/work/attitude.jpg",
  },
  {
    name: "BRYM & CO.",
    kind: "Client storefront",
    year: "2026",
    note: "Shop, cart, wishlist and lookbook for a cap brand, built solo on Next.js with an editorial design system.",
    image: "/work/brym.jpg",
  },
  {
    name: "Cooklub",
    kind: "Client storefront",
    year: "2026",
    note: "Storefront and back office for a home cookie shop: orders, inventory, recipes, a batch planner and an optional local AI helper. Next.js, Prisma and SQLite.",
    url: "https://szae444.github.io/cooklub-demo/",
  },
  {
    name: "Interactive reviewers",
    kind: "For classmates",
    year: "2026",
    note: "Exam reviewers with lessons, solved exercises, a matrix lab and flashcards, for Discrete Structures, Differential Equations and Statics.",
    url: "https://szae444.github.io/sagot-ni-seb-sa-ds2-haha/",
  },
  {
    name: "szae.dev surprise sites",
    kind: "Studio",
    year: "2026",
    note: "Birthday and anniversary websites: a magazine-style issue for my dad, a night carnival with mini-games for my mom, an editable scrapbook flipbook, a 3D Three.js lily bouquet.",
    url: "https://szae444.github.io/happy-birthday-mommy/",
  },
];

export const experience = [
  {
    period: "2026 — now",
    org: "EskwelaGo",
    role: "Head engineer",
    note: "Lead the codebase and reviews for a two-person team; ship data pipelines, the admin panel and production deploys.",
  },
  {
    period: "2026 — now",
    org: "szae.dev",
    role: "Founder, designer & developer",
    note: "A one-person web studio: client storefronts, agency sites, portfolios and surprise websites, written from scratch.",
  },
  {
    period: "2026",
    org: "Hackathons",
    role: "Builder",
    note: "eGovPH Hackathon (eAgapay), AMD Developer Hackathon ACT III (Foreman), AppBuildersPH Local AI (Tantiya).",
  },
];

export const education = {
  degree: "BS Artificial Intelligence Engineering",
  school: "National University, Philippines",
  period: "2025 — now",
};

export const toolkit =
  "Mostly TypeScript and Python. Next.js, React, Firebase, Prisma, FastAPI, PyTorch, WebGL, and local models through Ollama, llama.cpp and WebLLM.";

export const siteStack = ["Next.js 16", "React 19", "Tailwind 4", "Motion", "Archivo", "Bodoni Moda", "Martian Mono", "GitHub Pages"];

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Index", href: "#index" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];
