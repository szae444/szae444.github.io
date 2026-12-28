import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = process.env.SMOKE_BASE_URL ?? "http://localhost:3200";
const routes = [
  "/", "/projects/", "/experience/", "/stack/", "/blog/", "/shop/",
  "/gear/", "/resources/", "/collabs/", "/consulting/", "/certifications/",
  "/recommendations/", "/affiliations/", "/presentation/",
];

const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));

try {
  for (const route of routes) {
    const response = await page.goto(`${base}${route}`, { waitUntil: "domcontentloaded" });
    assert.equal(response?.status(), 200, `${route} returned ${response?.status()}`);
    assert.ok(await page.locator("h1").count(), `${route} has no h1`);
  }

  for (const width of [390, 440, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(base, { waitUntil: "networkidle" });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    assert.ok(overflow <= 1, `Home overflows by ${overflow}px at ${width}px`);
  }

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(base, { waitUntil: "networkidle" });
  await page.locator(".systems-orbit").scrollIntoViewIfNeeded();
  const orb = await page.locator(".systems-orbit").boundingBox();
  assert.ok(orb, "Cursor orb has no bounds");
  const orbCanvas = page.locator(".systems-orbit-canvas");
  await page.mouse.move(orb.x, orb.y + orb.height / 2);
  await page.waitForTimeout(450);
  const leftGaze = await orbCanvas.evaluate((element) => element.toDataURL());
  await page.mouse.move(orb.x + orb.width, orb.y + orb.height / 2);
  await page.waitForTimeout(450);
  const rightGaze = await orbCanvas.evaluate((element) => element.toDataURL());
  assert.notEqual(leftGaze, rightGaze, "Cursor orb did not follow the pointer");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForTimeout(100);
  const stillGaze = await orbCanvas.evaluate((element) => element.toDataURL());
  await page.mouse.move(orb.x, orb.y);
  await page.waitForTimeout(100);
  assert.equal(await orbCanvas.evaluate((element) => element.toDataURL()), stillGaze, "Reduced-motion orb moved");

  const edgeMode = page.getByRole("button", { name: "Edge AI", exact: true });
  await edgeMode.focus();
  await page.keyboard.press("Enter");
  assert.equal(await edgeMode.getAttribute("aria-pressed"), "true", "Keyboard did not select Edge AI");
  assert.match(await page.getByRole("link", { name: "Open Foreman in a new tab" }).getAttribute("href"), /foreman/);
  await page.waitForFunction((previous) => document.querySelector(".systems-orbit-canvas")?.toDataURL() !== previous, stillGaze);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Open menu" }).click();
  assert.equal(await page.getByRole("button", { name: "Close menu" }).getAttribute("aria-expanded"), "true");
  await page.getByRole("link", { name: "Projects", exact: true }).click();
  await page.waitForURL("**/projects/");
  assert.equal(await page.getByRole("button", { name: "Open menu" }).getAttribute("aria-expanded"), "false");
  await page.getByRole("button", { name: "AI / ML" }).click();
  assert.ok(await page.locator(".project-card").count() > 0, "Project filter returned no cards");

  await page.setViewportSize({ width: 440, height: 956 });
  await page.goto(`${base}/projects/`, { waitUntil: "networkidle" });
  const projectImages = page.locator(".project-card .project-device-image");
  assert.equal(await projectImages.count(), 13, "Every project should have a visual");
  for (const image of await projectImages.all()) {
    await image.scrollIntoViewIfNeeded();
    await image.evaluate((element) => element.decode());
  }
  const projectOverflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  assert.ok(projectOverflow <= 1, `Projects overflow by ${projectOverflow}px at 440px`);

  for (const route of ["stack", "certifications", "affiliations", "collabs"]) {
    await page.goto(`${base}/${route}/`, { waitUntil: "networkidle" });
    assert.ok(await page.locator("img").count() > 0, `${route} has no logos`);
  }

  await page.goto(`${base}/blog/`, { waitUntil: "networkidle" });
  await page.locator(".blog-row").first().click();
  assert.ok(await page.locator(".article-title").isVisible(), "Blog article did not open");

  await page.goto(`${base}/shop/`, { waitUntil: "networkidle" });
  await page.locator(".shop-card").first().click();
  assert.ok(await page.locator(".shop-detail-hero").isVisible(), "Source item did not open");

  assert.deepEqual(errors, [], `Browser errors: ${errors.join("; ")}`);
  process.stdout.write(`Passed: ${routes.length} routes, 4 viewports, cursor orb and reduced motion, 13 project images, page logos, mobile menu, filters, article, source detail.\n`);
} finally {
  await browser.close();
}
