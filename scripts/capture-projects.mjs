import { chromium } from "playwright";

const targets = [
  ["eskwelago", "https://eskwelago.vercel.app"],
  ["edgar", "https://szae444.github.io/edgar-sentinel/"],
  ["foreman", "https://szae444.github.io/foreman-amd-hackathon/"],
  ["800k", "https://app-800k.web.app"],
  ["archive", "https://archive-film-cam.web.app"],
  ["reticle", "https://szae444.github.io/reticle/"],
  ["uno", "https://unoheadwear.com"],
  ["attitude", "https://attitudedesignstudio.org"],
  ["studypal", "https://studypal-6ad75.web.app"],
  ["cooklub", "https://szae444.github.io/cooklub-demo/"],
];

const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({
  viewport: { width: 440, height: 956 },
  deviceScaleFactor: 3,
  isMobile: true,
  hasTouch: true,
  reducedMotion: "reduce",
});

for (const [name, url] of targets) {
  try {
    const response = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(name === "uno" ? 9000 : 1800);
    console.log(`${name}: ${response?.status()} ${page.url()} | ${await page.title()}`);
    await page.screenshot({ path: `public/work/${name}-landing.jpg`, type: "jpeg", quality: 88, animations: "disabled" });
  } catch (error) {
    console.log(`${name}: ERROR ${error.message}`);
  }
}

await browser.close();
