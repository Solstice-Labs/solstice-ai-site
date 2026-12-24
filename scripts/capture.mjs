import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const outDir = "/opt/cursor/artifacts";
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync("screenshots", { recursive: true });

const shots = [
  { name: "desktop-hero", path: "/#/", w: 1440, h: 900, wait: 1800 },
  { name: "desktop-layers", path: "/#/", w: 1440, h: 900, scroll: 1400 },
  { name: "desktop-flagships", path: "/#/", w: 1440, h: 900, scroll: 2800 },
  { name: "desktop-solace", path: "/#/", w: 1440, h: 900, scroll: 4600, wait: 1800 },
  { name: "desktop-benchmarks", path: "/#/", w: 1440, h: 900, scroll: 5600 },
  { name: "desktop-footer", path: "/#/", w: 1440, h: 900, scroll: 99999 },
  { name: "desktop-anvil-kv", path: "/#/anvil", w: 1440, h: 900, scroll: 900 },
  { name: "desktop-leaderboard", path: "/#/leaderboard", w: 1440, h: 900, wait: 1800 },
  { name: "desktop-roadmap", path: "/#/log", w: 1440, h: 900, scroll: 1400 },
  { name: "desktop-models", path: "/#/models", w: 1440, h: 900 },
  { name: "mobile-hero", path: "/#/", w: 390, h: 844, wait: 1800 },
  { name: "mobile-layers", path: "/#/", w: 390, h: 844, scroll: 1600 },
  { name: "mobile-anvil-kv", path: "/#/anvil", w: 390, h: 844, scroll: 1100 },
  { name: "mobile-leaderboard", path: "/#/leaderboard", w: 390, h: 844, wait: 1800 },
  { name: "mobile-roadmap", path: "/#/log", w: 390, h: 844, scroll: 1600 },
  { name: "mobile-footer", path: "/#/", w: 390, h: 844, scroll: 99999 },
  { name: "mobile-menu", path: "/#/", w: 390, h: 844, menu: true },
];

const browser = await chromium.launch();
for (const shot of shots) {
  const page = await browser.newPage({ viewport: { width: shot.w, height: shot.h } });
  await page.goto("http://127.0.0.1:4173" + shot.path, { waitUntil: "networkidle" });
  if (shot.wait) await page.waitForTimeout(shot.wait);
  if (shot.menu) {
    await page.getByRole("button", { name: "Menu" }).click();
    await page.waitForTimeout(300);
  }
  if (shot.scroll) {
    await page.evaluate((y) => window.scrollTo(0, y), shot.scroll);
    await page.waitForTimeout(1800);
  }
  const file = path.join(outDir, `${shot.name}.png`);
  await page.screenshot({ path: file, fullPage: false });
  fs.copyFileSync(file, path.join("screenshots", `${shot.name}.png`));
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  console.log(shot.name, overflow ? "OVERFLOW" : "ok");
  await page.close();
}
await browser.close();
