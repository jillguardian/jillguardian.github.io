// Runs axe-core on every page in light and dark mode at three widths, and fails on
// any violation or horizontal scroll. Serve the built site first (npm run build &&
// npm run preview), then: BASE_URL=http://127.0.0.1:4321 npm run test:a11y
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { chromium } from "playwright-core";

const baseUrl = process.env.BASE_URL ?? "http://127.0.0.1:4321";
const pages = ["/", "/experience/", "/projects/", "/activity/", "/404.html"];
const schemes = ["light", "dark"];
const viewports = [
  { name: "desktop", width: 1100, height: 800 },
  { name: "mobile", width: 390, height: 844 },
  { name: "small", width: 320, height: 640 },
];

const axeSource = readFileSync(
  createRequire(import.meta.url).resolve("axe-core/axe.min.js"),
  "utf8",
);
const browser = await chromium.launch({ channel: "chrome" });
let problems = 0;

for (const path of pages) {
  for (const colorScheme of schemes) {
    for (const { name, width, height } of viewports) {
      const context = await browser.newContext({
        viewport: { width, height },
        colorScheme,
      });
      const page = await context.newPage();
      await page.goto(baseUrl + path, { waitUntil: "networkidle" });
      await page.evaluate(axeSource);
      const { violations } = await page.evaluate(() => axe.run());
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      for (const violation of violations) {
        problems++;
        console.log(
          `${path} ${colorScheme} ${name}: ${violation.id} (${violation.impact}) ${violation.nodes[0].target.join(" ")}`,
        );
      }
      if (overflow > 0) {
        problems++;
        console.log(
          `${path} ${colorScheme} ${name}: horizontal scroll of ${overflow}px`,
        );
      }
      await context.close();
    }
  }
}

await browser.close();
console.log(
  problems === 0
    ? "No accessibility problems found."
    : `${problems} problem(s) found.`,
);
process.exit(problems === 0 ? 0 : 1);
