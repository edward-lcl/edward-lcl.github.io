// Run after the static build. Every browser request stays local, even for absolute URLs.
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import config from "../astro.config.mjs";

const origin = new URL(config.site).origin;
const dist = resolve("dist");
const files = new Map();
for (const entry of await readdir(dist, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const path = join(entry.parentPath, entry.name);
  files.set("/" + relative(dist, path).split(sep).join("/").replace(/index\.html$/, ""), path);
}
const pages = [...files.keys()].filter(path => path.endsWith("/"));
const screenshots = new Map([["/", "home"], ["/cv/", "cv"]]);
const output = process.argv[2] ? resolve(process.argv[2]) : await mkdtemp(join(tmpdir(), "site-visuals-"));
await mkdir(output, { recursive: true });
const axe = fileURLToPath(import.meta.resolve("axe-core/axe.min.js"));
const failures = [];

async function audit(page, label) {
  await page.addScriptTag({ path: axe });
  const violations = await page.evaluate(async () => {
    const { violations } = await window.axe.run({
      runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
    });
    return violations.map(({ id, nodes }) =>
      `${id} (${nodes.length}) ${nodes[0].target.join(" ")} – ${nodes[0].failureSummary}`);
  });
  for (const issue of violations) failures.push(`${label} ${issue}`);

  await page.keyboard.press("Tab");
  const visible = await page.waitForFunction(() => {
    const skip = document.querySelector('a[href="#main"]:focus-visible');
    if (!skip) return false;
    const { top, left, right, bottom } = skip.getBoundingClientRect();
    return top >= 0 && left >= 0 && right <= innerWidth && bottom <= innerHeight;
  }, null, { timeout: 1000 }).catch(() => false);
  if (!visible) {
    failures.push(`${label} first Tab did not reveal the skip link`);
    return;
  }
  await page.keyboard.press("Enter");
  if (!await page.locator("main:target").count()) failures.push(`${label} skip link missed main`);
}

async function controls(page, label) {
  const toggle = page.locator(".theme-switch");
  const initial = await toggle.getAttribute("aria-pressed");
  await toggle.press("Space");
  await page.reload();
  if (await toggle.getAttribute("aria-pressed") === initial) failures.push(`${label} theme did not persist`);
  await toggle.press("Space");
  await page.evaluate(() => localStorage.removeItem("theme"));

  const rows = page.locator("[data-paper]");
  const roles = await rows.evaluateAll(items => items.map(item => item.dataset.role));
  for (const role of ["First author", "Co-author", "All"]) {
    const button = page.getByRole("button", { name: role, exact: true });
    await button.press("Enter");
    const visible = await rows.evaluateAll(items => items.filter(item => item.getClientRects().length).map(item => item.dataset.role));
    const expected = roles.filter(value => role === "All" || value.includes(role));
    if (visible.join() !== expected.join() || await button.getAttribute("aria-pressed") !== "true") {
      failures.push(`${label} incorrect ${role} filter`);
    }
  }
}

const browser = await chromium.launch(process.env.CHROME_PATH
  ? { executablePath: process.env.CHROME_PATH }
  : existsSync(chromium.executablePath()) ? {} : { channel: "chrome" });
try {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.on("pageerror", error => failures.push(`${page.url()} ${error.message}`));
  await page.route("**/*", route => {
    const url = new URL(route.request().url());
    const path = url.origin === origin && files.get(decodeURIComponent(url.pathname));
    if (path) return route.fulfill({ path }); // Playwright infers the MIME type.
    failures.push(`${page.url()} unexpected resource ${url.href}`);
    return route.abort();
  });

  for (const [size, width, height] of [["desktop", 1440, 1000], ["mobile", 390, 844], ["narrow", 320, 720]]) {
    await page.setViewportSize({ width, height });
    const narrow = size === "narrow";
    for (const route of pages) {
      let lightColor;
      for (const colorScheme of narrow ? ["light"] : ["light", "dark"]) {
        const label = `${route} ${size} ${colorScheme}`;
        await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
        await page.goto(origin + route);
        const result = await page.evaluate(async () => {
          await document.fonts.ready;
          const root = document.documentElement;
          return {
            color: getComputedStyle(document.body).color,
            overflow: Math.max(root.scrollWidth, document.body.scrollWidth) - innerWidth,
            motion: getComputedStyle(root).scrollBehavior === "smooth" ||
              document.getAnimations().some(a => a.effect.getComputedTiming().activeDuration > 1),
          };
        });
        if (result.overflow > 0) failures.push(`${label} overflow by ${result.overflow}px`);
        if (result.motion) failures.push(`${label} motion with reduced motion requested`);
        if (narrow) continue;
        if (colorScheme === "light") lightColor = result.color;
        else if (lightColor === result.color) failures.push(`${label} body text did not change color`);
        if (screenshots.has(route)) {
          const path = join(output, `${screenshots.get(route)}-${size}-${colorScheme}.png`);
          await page.screenshot({ path, fullPage: true });
          console.log(path);
          const gap = await page.evaluate(() => {
            const publications = document.querySelector(".publications");
            const next = document.querySelector(".publications ~ section");
            return next.getBoundingClientRect().top - publications.getBoundingClientRect().bottom;
          });
          if (gap < 24) failures.push(`${label} missing gap after publications`);
        }
        await audit(page, label);
        if (route === "/") await controls(page, label);
      }
    }
  }
} finally {
  await browser.close();
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Visual checks passed across ${pages.length} routes in both themes.`);
}
