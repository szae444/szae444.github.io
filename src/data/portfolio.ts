export interface PortfolioProject {
  code: string;
  cat: "ai" | "web" | "play";
  name: string;
  badge: string;
  tags: string[];
  desc: string;
  live?: string;
  repo?: string;
  featured?: string[];
  image?: string;
  imageLabel?: string;
}

export const SITE_PROFILE = {
  name: "Sebastian Lazarte",
  handle: "szae444",
  email: "etrazalsebastian@gmail.com",
  github: "https://github.com/szae444",
  linkedin: "https://www.linkedin.com/in/sebastian-lazarte-ai",
  website: "https://szae444.github.io",
  studio: "szae.dev",
  location: "Philippines",
};

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    code: "EG",
    cat: "web",
    name: "EskwelaGo",
    badge: "100% FREE · CIVIC EDTECH",
    tags: ["NEXT.JS 16", "FIRESTORE", "BOB AI"],
    desc: "Every Philippine scholarship, entrance exam and school in one place — indexing 2,254 colleges & 14,749 senior highs across all 18 regions, with Lighthouse 100.",
    live: "https://eskwelago.vercel.app",
    image: "/work/eskwelago-landing.jpg",
    featured: ["17,003 Schools Indexed", "Lighthouse 100", "600+ Unit Tests"],
  },
  {
    code: "ES",
    cat: "ai",
    name: "EDGAR-Sentinel",
    badge: "PRODUCTION RAG",
    tags: ["PYTHON", "FASTMCP", "SEC EDGAR"],
    desc: "Hybrid RAG, typed read-only FastMCP server & failure-aware multi-agent SEC EDGAR analyst across 17 years of US-GAAP XBRL filings.",
    live: "https://szae444.github.io/edgar-sentinel/",
    image: "/work/edgar-landing.jpg",
    imageLabel: "PRODUCT OPENING SCREEN",
    repo: "https://github.com/szae444/edgar-sentinel",
    featured: ["17-Yr US-GAAP XBRL", "SQLite mode=ro", "OWASP / MITRE ATLAS"],
  },
  {
    code: "FM",
    cat: "ai",
    name: "Foreman — AMD Hackathon",
    badge: "CPU-ONLY · AMD RYZEN",
    tags: ["PYTORCH", "PATCHCORE", "GEMMA 4"],
    desc: "PatchCore (AUROC 0.9956) finds the defect, Gemma 4 explains it, and the manual cites how to fix it — both models running CPU-only on an AMD Ryzen.",
    live: "https://szae444.github.io/foreman-amd-hackathon/",
    image: "/work/foreman-landing.jpg",
    imageLabel: "PRODUCT OPENING SCREEN",
    repo: "https://github.com/szae444/foreman-amd-hackathon",
    featured: ["12/12 Faults Diagnosed", "AMD Developer Hackathon ACT III"],
  },
  {
    code: "TY",
    cat: "ai",
    name: "Tantiya",
    badge: "OFFLINE LOCAL AI",
    tags: ["OLLAMA", "GEMMA3:4B", "SQLITE"],
    desc: "Offline AI damage triage for the days after a typhoon. 89% damaged-vs-not agreement at ~7s per photo, running entirely on one laptop.",
    repo: "https://github.com/szae444/tantiya",
    image: "/work/tantiya.jpg",
    imageLabel: "DESKTOP INTERFACE PREVIEW",
    featured: ["AppBuildersPH Local AI 2026", "Zero Cloud Requests"],
  },
  {
    code: "800K",
    cat: "play",
    name: "800k",
    badge: "OFFLINE PWA · WEBLLM",
    tags: ["NEXT.JS 16", "DEXIE", "WEBLLM"],
    desc: "Peso budget tracker that lives on your phone and works offline, paired with Otso Coach answering 58/60 Taglish & English money queries locally.",
    live: "https://app-800k.web.app",
    image: "/work/800k-landing.jpg",
    featured: ["IndexedDB Local-First", "On-Device WebLLM"],
  },
  {
    code: "ARC",
    cat: "play",
    name: "Archive",
    badge: "WEBGL2 FILM ENGINE",
    tags: ["REACT 19", "WEBGL2", "PWA"],
    desc: "Turns your phone into 17 film, digicam, and instant cameras with hand-written WebGL2 grain, halation, and light leaks — zero photos ever leave your device.",
    live: "https://archive-film-cam.web.app",
    image: "/work/archive-landing.jpg",
    featured: ["17 Film Cameras", "0 Cloud Uploads"],
  },
  {
    code: "RT",
    cat: "ai",
    name: "RETICLE",
    badge: "ON-DEVICE WEBGPU",
    tags: ["TYPESCRIPT", "FASTVLM", "TENSORFLOW.JS"],
    desc: "HTTPS camera viewfinder with hand-gesture zoom (1×–3×), MobileNet object detection, Tesseract OCR, and WebGPU FastVLM.",
    live: "https://szae444.github.io/reticle/",
    image: "/work/reticle-landing.jpg",
    repo: "https://github.com/szae444/reticle",
    featured: ["Zero-cloud camera inference"],
  },
  {
    code: "AR",
    cat: "play",
    name: "Arete",
    badge: "MONOCHROME PWA",
    tags: ["TYPESCRIPT", "LOCAL-FIRST"],
    desc: "Local-first monochrome fitness PWA for workouts, nutrition, hydration, and long-term progress tracking.",
    repo: "https://github.com/szae444/arete",
    image: "/work/arete-landing.png",
    imageLabel: "LOCAL LANDING PREVIEW",
  },
  {
    code: "D16",
    cat: "play",
    name: "DIAMOND 16 (pixel-baseball)",
    badge: "16-BIT WEB GAME",
    tags: ["TYPESCRIPT", "3D PHYSICS", "CHIPTUNE"],
    desc: "16-bit Pixel Baseball web game with 3D ball physics, synthesized chiptune SFX, and full keyboard + mobile controls.",
    repo: "https://github.com/szae444/pixel-baseball",
    image: "/work/diamond-landing.png",
    imageLabel: "LOCAL TITLE SCREEN",
  },
  {
    code: "UNO",
    cat: "web",
    name: "Uno Headwear",
    badge: "CLIENT · E-COMMERCE",
    tags: ["REACT", "FIREBASE", "META PIXEL"],
    desc: "Live storefront for a streetwear cap brand with live inventory admin, pinch-to-zoom viewer, WebP pipeline, and Meta Pixel tracking.",
    live: "https://unoheadwear.com",
    image: "/work/uno-landing.jpg",
  },
  {
    code: "ADS",
    cat: "web",
    name: "Attitude Design Studio",
    badge: "CLIENT · ASTRO",
    tags: ["ASTRO", "GSAP", "EDITORIAL"],
    desc: "One-page editorial site for a Philippine creative agency featuring a 42-logo client marquee and pinned horizontal project gallery.",
    live: "https://attitudedesignstudio.org",
    image: "/work/attitude-landing.jpg",
    repo: "https://github.com/szae444/attitude-design-studio",
  },
  {
    code: "SP",
    cat: "ai",
    name: "StudyPal",
    badge: "GEMINI AI",
    tags: ["REACT", "VITE", "FIREBASE"],
    desc: "Upload notes in text, PDF, Word, CSV, or image format to generate grounded explanations, quizzes, and flashcards.",
    live: "https://studypal-6ad75.web.app",
    image: "/work/studypal-landing.jpg",
    repo: "https://github.com/szae444/StudyPal",
  },
  {
    code: "CK",
    cat: "web",
    name: "Cooklub",
    badge: "FULL-STACK",
    tags: ["NEXT.JS", "PRISMA", "SQLITE"],
    desc: "Storefront and back office for a home cookie shop with orders, inventory, batch planner, and optional local AI helper.",
    live: "https://szae444.github.io/cooklub-demo/",
    image: "/work/cooklub-landing.jpg",
  },
];

export const EXPERIENCE_LIST = [
  {
    year: "2026",
    mono: "EG",
    org: "EskwelaGo",
    meta: "Student-Built Civic EdTech · Philippines",
    role: "Head Engineer",
    dates: "2026 — PRESENT",
    copy: "Lead the codebase, data pipelines, admin panel, and production deploys for a two-person team. Indexed 2,254 colleges and 14,749 senior highs across 18 regions with Lighthouse 100 and Bob AI.",
    skills: ["Next.js 16", "TypeScript", "Firestore", "Turborepo", "Ollama"],
  },
  {
    year: "2026",
    mono: "SZ",
    org: "szae.dev",
    meta: "Independent Web & AI Studio · Philippines",
    role: "Founder, Designer & Developer",
    dates: "2026 — PRESENT",
    copy: "One-person studio shipping client storefronts (Uno Headwear, BRYM & CO., Cooklub), creative agency websites (Attitude Design Studio), and bespoke interactive web experiences written from scratch.",
    skills: ["Astro", "Next.js", "GSAP", "Prisma", "Design Systems"],
  },
  {
    year: "2026",
    mono: "HK",
    org: "National & Global Hackathons",
    meta: "AMD Developer Hackathon · AppBuildersPH · eGovPH",
    role: "AI Systems Builder",
    dates: "2026",
    copy: "Shipped Foreman (12/12 faults diagnosed CPU-only on AMD Ryzen), Tantiya (89% offline typhoon damage triage on one laptop), and eAgapay for eGovPH Hackathon 2026.",
    skills: ["PyTorch", "PatchCore", "Gemma 4", "llama.cpp", "FastAPI"],
  },
  {
    year: "2025",
    mono: "NU",
    org: "National University, Philippines",
    meta: "BS Artificial Intelligence Engineering",
    role: "AI Engineering Student",
    dates: "2025 — PRESENT",
    copy: "Studying Artificial Intelligence Engineering while building local-first ML products, hybrid RAG pipelines, and interactive course reviewers for classmates (Discrete Structures, Differential Equations, Statics).",
    skills: ["Python", "Machine Learning", "Hybrid RAG", "WebGL2"],
  },
];

export const STACK_GROUPS = [
  {
    cat: "AI & Machine Learning",
    items: ["Python", "PyTorch", "PatchCore", "Gemma 4", "Ollama", "llama.cpp", "WebLLM", "Gemini API", "Hybrid RAG (BM25+)", "FastMCP", "TensorFlow.js", "WebGPU FastVLM", "Tesseract.js", "OpenCV"],
  },
  {
    cat: "Frontend & Editorial Web",
    items: ["TypeScript", "JavaScript", "Next.js 16", "React 19", "Astro", "Tailwind CSS", "Vite", "WebGL2", "GSAP", "PWA / IndexedDB"],
  },
  {
    cat: "Backend & Data",
    items: ["Node.js", "FastAPI", "Firestore", "Prisma", "SQLite (mode=ro)", "PostgreSQL", "MongoDB", "Firebase", "REST / SSE"],
  },
  {
    cat: "Mobile & Tooling",
    items: ["Flutter", "Dart", "Git", "GitHub Actions", "Docker", "Vercel", "Figma", "Blender"],
  },
];

export const BLOG_POSTS = [
  {
    slug: "offline-ai-after-a-typhoon",
    date: "Nov 2026",
    read: "3 min",
    art: "radar" as const,
    title: "Why Local-First AI Matters in the Days After a Typhoon",
    excerpt: "When cell towers are down, cloud APIs are useless. Notes from building Tantiya to run entirely on one laptop.",
    thumb: "/work/tantiya.jpg",
    body: [
      "Most AI demos assume fiber internet, an API key, and a cloud GPU cluster. Real emergencies in the Philippines do not.",
      "When we built Tantiya for AppBuildersPH 2026, our end-to-end test literally fails if a single network request leaves the laptop.",
      "Running gemma3:4b via Ollama with local SQLite storage and on-device duplicate family detection gave us 89% damaged-vs-not agreement at ~7 seconds per photo — completely air-gapped.",
      "Local-first AI is not a fallback. For disaster response, education, and edge industry, it is the only architecture that holds up when people actually need it.",
    ],
  },
  {
    slug: "edgar-sentinel-deterministic-refusal",
    date: "Dec 2026",
    read: "4 min",
    art: "pipeline" as const,
    title: "17 Years of SEC XBRL Without Hallucinations",
    excerpt: "Why naive vector search breaks on financial filings — and how hybrid retrieval, read-only FastMCP, and refusal gates fix it.",
    thumb: null,
    body: [
      "Financial filings punish sloppy retrieval. A chatbot that confidently invents a 2019 revenue figure is worse than returning nothing at all.",
      "In EDGAR-Sentinel, every decision optimizes for auditability over vibes.",
      "By normalizing 17 years of US-GAAP XBRL taxonomies, pairing BM25+ with dense retrieval behind a 512-token-guarded cross-encoder reranker, and sandboxing FastMCP with SQLite mode=ro, the system either cites the exact filing or refuses cleanly.",
    ],
  },
  {
    slug: "eskwelago-nationwide-directory",
    date: "Oct 2026",
    read: "3 min",
    art: "grid" as const,
    title: "Indexing 2,254 Colleges & 14,749 Senior Highs for EskwelaGo",
    excerpt: "How a student-built, 100% free platform hit Lighthouse 100 across six routes while indexing every Philippine school.",
    thumb: "/work/eskwelago.jpg",
    body: [
      "Scholarship deadlines in the Philippines are scattered across PDFs, Facebook posts, and school portals. Students miss opportunities simply because data is fragmented.",
      "We built EskwelaGo on a Next.js 16 Turborepo monorepo with Firestore, combining CHED and DepEd records for 2,254 colleges and 14,749 senior high schools across all 18 regions.",
      "Pairing that directory with Bob AI — which gracefully falls back from OpenRouter to Gemini to a local Ollama model — keeps the platform fast, free, and reliable on student phones.",
    ],
  },
  {
    slug: "foreman-cpu-only-ryzen",
    date: "Nov 2026",
    read: "3 min",
    art: "scan" as const,
    title: "PatchCore + Gemma 4 Running Strictly CPU-Only on AMD Ryzen",
    excerpt: "Factory floors rarely have rack-mounted GPUs. How Foreman achieved 12/12 fault diagnoses with manual citations on a Ryzen laptop.",
    thumb: "/work/foreman.jpg",
    body: [
      "An anomaly alarm alone does not tell a press-line operator why a part failed or what procedure fixes it.",
      "Foreman chains PatchCore visual anomaly detection (AUROC 0.9956 on MVTec metal_nut) with live press sensors, BM25 manual search, and a local Gemma 4 model writing cited diagnoses for supervisor approval.",
      "Both models run strictly CPU-only on an AMD Ryzen laptop, diagnosing 12 of 12 injected faults with correct citations in our live evaluation.",
    ],
  },
];

export const BLOG_POSTS_BY_DATE = [...BLOG_POSTS].sort(
  (a, b) => Date.parse(`1 ${b.date}`) - Date.parse(`1 ${a.date}`),
);

export const SHOP_ITEMS = [
  {
    slug: "edgar-sentinel",
    cat: "systems" as const,
    badge: "Public source",
    type: "AI SYSTEM",
    title: "EDGAR-Sentinel",
    subtitle: "A public reference for grounded financial-document analysis.",
    summary: "Explore the source for a read-only SEC filing analyst built around hybrid retrieval and deterministic refusal.",
    inside: [
      "Hybrid retrieval combines lexical and semantic matches before an answer is formed.",
      "A read-only FastMCP interface limits what the system can do to its source data.",
      "Failure paths and refusal checks are part of the public implementation.",
    ],
    cta: "View source on GitHub",
    href: "https://github.com/szae444/edgar-sentinel",
  },
  {
    slug: "foreman",
    cat: "experiments" as const,
    badge: "Public source",
    type: "LOCAL AI BUILD",
    title: "Foreman",
    subtitle: "Visual inspection and cited diagnosis on an AMD Ryzen laptop.",
    summary: "Explore the implementation of a CPU-only inspection workflow: PatchCore detects anomalies and Gemma 4 writes a manual-grounded diagnosis for review.",
    inside: [
      "PatchCore marks anomalous regions in the inspection image.",
      "Press sensor data and a machine manual provide context for the diagnosis.",
      "A supervisor reviews each generated explanation before acting on it.",
    ],
    cta: "View source on GitHub",
    href: "https://github.com/szae444/foreman-amd-hackathon",
  },
];

export const GEAR_GROUPS = [
  {
    cat: "LOCAL COMPUTE & TESTING",
    items: [
      { name: "AMD Ryzen laptop", note: "Foreman's PatchCore and Gemma 4 evaluation ran CPU-only on this class of machine.", svg: "laptop" as const },
      { name: "Offline test setup", note: "Tantiya is tested without outbound requests to check its field workflow.", svg: "offline" as const },
      { name: "Phone browser", note: "A practical target for the 800k and Archive installable web apps.", svg: "phone" as const },
    ],
  },
  {
    cat: "SOFTWARE WORKBENCH",
    items: [
      { name: "Ollama and llama.cpp", note: "Local inference runtimes used across the portfolio's AI experiments.", svg: "gpu" as const },
      { name: "WebGL2", note: "Archive's live film rendering runs in the browser.", svg: "film" as const },
      { name: "GitHub Actions", note: "Build and deployment automation for public projects and this site.", svg: "kbd" as const },
    ],
  },
];

export const MILESTONES = [
  { code: "AMD", logo: "/brands/amd.svg", title: "Foreman · AMD Developer Hackathon ACT III", kind: "Hackathon project", href: "https://github.com/szae444/foreman-amd-hackathon" },
  { code: "AB", logo: "/brands/appbuildersph.png", title: "Tantiya · AppBuildersPH Local AI", kind: "Hackathon project", href: "https://github.com/szae444/tantiya" },
];

export const AFFILIATIONS = [
  { code: "EG", logo: "/brands/eskwelago.webp", role: "HEAD ENGINEER", name: "EskwelaGo", desc: "Student-built, 100% free nationwide scholarship and college entrance directory for Filipino students.", link: "https://eskwelago.vercel.app", watermark: "EG" },
  { code: "SZ", logo: "/brands/szae.svg", role: "FOUNDER", name: "szae.dev", desc: "Independent one-person web studio crafting client storefronts, agency sites, and bespoke interactive software.", link: "https://szae444.github.io", watermark: "SZAE" },
  { code: "NU", logo: "/brands/national-university.svg", role: "BS AI ENG", name: "National University, Philippines", desc: "Studying Artificial Intelligence Engineering while shipping open-source tools and student reviewers.", link: "https://github.com/szae444", watermark: "NU" },
  { code: "AB", logo: "/brands/appbuildersph.png", role: "BUILDER", name: "AppBuildersPH Community", desc: "Filipino developer & indie builder community shipping local-first AI apps and civic tools.", link: "https://github.com/szae444/tantiya", watermark: "ABPH" },
];

export const RESOURCE_GROUPS = [
  {
    cat: "AI Engineering & Local ML",
    items: [
      { name: "FastMCP Documentation", url: "https://gofastmcp.com", desc: "Typed, sandboxed Model Context Protocol servers in Python." },
      { name: "Ollama & llama.cpp", url: "https://ollama.com", desc: "Local model runtimes powering offline and CPU-only inference." },
      { name: "OWASP Top 10 for LLM Apps", url: "https://genai.owasp.org", desc: "Security guardrails for red-teaming agentic and RAG pipelines." },
      { name: "MITRE ATLAS", url: "https://atlas.mitre.org", desc: "Adversarial threat matrix for testing failure-aware AI systems." },
    ],
  },
  {
    cat: "Design Engineering & Web Craft",
    items: [
      { name: "Vercel Web Interface Guidelines", url: "https://github.com/vercel-labs/web-interface-guidelines", desc: "Opinionated rules for forms, typography, focus rings, and motion." },
      { name: "Geist Font Family", url: "https://vercel.com/font", desc: "Sharp sans, mono, and pixel typefaces for modern developer tools." },
      { name: "Astro Docs", url: "https://docs.astro.build", desc: "Fast content-driven editorial architecture with zero JS bloat." },
      { name: "GitHub — szae444", url: "https://github.com/szae444", desc: "All 23+ public repositories, experiments, and hackathon builds." },
    ],
  },
];

export const CONSULTING_SERVICES = [
  { title: "Applied AI & RAG Systems", price: "Custom", desc: "Grounded hybrid retrieval, FastMCP sandboxes, and failure-aware multi-agent systems.", bullets: ["Hybrid BM25+ & reranking", "Deterministic refusal gates", "OWASP / ATLAS red-teaming"], mark: "RAG" },
  { title: "Local & Edge ML Builds", price: "Custom", desc: "CPU-only Ryzen inference, offline single-laptop triage, and WebGPU / WebLLM browser apps.", bullets: ["Zero cloud lock-in", "PatchCore / Gemma / Ollama", "Fast on-device UX"], mark: "CPU" },
  { title: "Editorial Web Engineering", price: "Custom", desc: "Distinctive websites and portfolios built with Astro, Next.js, and TypeScript.", bullets: ["Bespoke design systems", "Editorial layout and typography", "Responsive and keyboard-friendly UI"], mark: "WEB" },
  { title: "Full-Stack Product Build", price: "Custom", desc: "From a rough idea to a working Next.js, Prisma, or Firebase product.", bullets: ["Architecture and implementation", "UI and admin tools", "Deployment support"], mark: "MVP" },
];

export const KEYNOTE_SLIDES = [
  { k: "01 / KEYNOTE", h: "The Local-First AI Engineer.", b: "Why the most resilient AI products run grounded, verifiable, and close to the user." },
  { k: "02 / THE PROBLEM", h: "Cloud demos break in the real world.", b: "Unplug the Wi-Fi after a typhoon, or ask a naive RAG bot for a 2019 SEC filing — theater collapses immediately." },
  { k: "03 / CASE 01 · EDGAR-SENTINEL", h: "Auditability beats vibes.", b: "17 years of US-GAAP XBRL + Hybrid BM25+ + read-only SQLite FastMCP + deterministic refusal." },
  { k: "04 / CASE 02 · FOREMAN", h: "Factory floors don’t have H100s.", b: "PatchCore (0.9956 AUROC) localizes the defect, Gemma 4 explains it, and the manual cites the fix — 12/12 CPU-only on AMD Ryzen." },
  { k: "05 / CASE 03 · TANTIYA", h: "One laptop. Zero signal.", b: "Offline post-typhoon damage triage (89% agreement at ~7s/photo) built so responders never wait on cell towers." },
  { k: "06 / CASE 04 · 800K & ARCHIVE", h: "Your phone is an edge runtime.", b: "Offline peso tracking with WebLLM and a 17-camera WebGL2 film engine where zero photos ever leave the device." },
  { k: "07 / DESIGN ENGINEERING", h: "Taste is an engineering discipline.", b: "Software earns trust when typography, spacing, speed, and restraint match the rigor of the backend." },
  { k: "08 / SHIP", h: "Learn the fundamentals. Build local. Ship.", b: "Explore all projects at github.com/szae444." },
];
