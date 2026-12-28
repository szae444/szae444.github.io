import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";

await mkdir("public/brands", { recursive: true });
const direct = {
  "eskwelago.webp": "https://eskwelago.vercel.app/_next/static/immutable/media/mascot.1n16qap8bg5un.webp",
  "uno.webp": "https://unoheadwear.com/logo-100.webp",
  "appbuildersph.png": "https://appbuildersph.com/appbuildersph_logo.png",
  "national-university.svg": "https://commons.wikimedia.org/wiki/Special:Redirect/file/NU_wordmark.svg",
};

const icons = {
  python: "python/python-original.svg",
  pytorch: "pytorch/pytorch-original.svg",
  ollama: "ollama/ollama-original.svg",
  tensorflow: "tensorflow/tensorflow-original.svg",
  opencv: "opencv/opencv-original.svg",
  typescript: "typescript/typescript-original.svg",
  javascript: "javascript/javascript-original.svg",
  nextjs: "nextjs/nextjs-original.svg",
  react: "react/react-original.svg",
  astro: "astro/astro-original.svg",
  tailwindcss: "tailwindcss/tailwindcss-original.svg",
  vite: "vitejs/vitejs-original.svg",
  webgl: "webgl/webgl-original.svg",
  nodejs: "nodejs/nodejs-original.svg",
  fastapi: "fastapi/fastapi-original.svg",
  firebase: "firebase/firebase-original.svg",
  prisma: "prisma/prisma-original.svg",
  sqlite: "sqlite/sqlite-original.svg",
  postgresql: "postgresql/postgresql-original.svg",
  mongodb: "mongodb/mongodb-original.svg",
  flutter: "flutter/flutter-original.svg",
  dart: "dart/dart-original.svg",
  git: "git/git-original.svg",
  githubactions: "githubactions/githubactions-original.svg",
  docker: "docker/docker-original.svg",
  vercel: "vercel/vercel-original.svg",
  figma: "figma/figma-original.svg",
  blender: "blender/blender-original.svg",
  amd: "https://cdn.simpleicons.org/amd/ED1C24",
  gsap: "https://cdn.simpleicons.org/gsap/0AE448",
  gemini: "https://cdn.simpleicons.org/googlegemini/8E75B2",
};

for (const [name, url] of Object.entries(direct)) {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(String(response.status));
    await writeFile(`public/brands/${name}`, Buffer.from(await response.arrayBuffer()));
    console.log(`ok ${name}`);
  } catch (error) { console.log(`failed ${name}: ${error.message}`); }
}

for (const [name, path] of Object.entries(icons)) {
  try {
    const url = path.startsWith("https:") ? path : `https://raw.githubusercontent.com/devicons/devicon/master/icons/${path}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(String(response.status));
    const body = await response.text();
    if (!body.includes("<svg")) throw new Error("not SVG");
    await writeFile(`public/brands/${name}.svg`, body);
    console.log(`ok ${name}`);
  } catch (error) { console.log(`failed ${name}: ${error.message}`); }
}

const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage();
await page.goto("https://attitudedesignstudio.org", { waitUntil: "domcontentloaded" });
const logo = await page.locator(".nav__logo svg").first().evaluate((node) => node.outerHTML);
await writeFile("public/brands/attitude.svg", logo);
await browser.close();
