// Captures the app screenshots that docs ask for in their `shots` frontmatter.
//
//   npm run docs:shots -- --login        once: opens the app, you sign in, the session is saved to .auth/
//   npm run docs:shots                   captures every shot of every guide
//   npm run docs:shots -- challans       only guides in the challans section
//   npm run docs:shots -- --missing      only shots that have no image yet
//
// A shot is { file, path, selector?, click? } in a guide's frontmatter (see content/docs/README.md).
//
// Point it at the app with DOCS_APP_URL (default http://localhost:5174). Use a business with
// demo data only: screenshots are published on the website.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { chromium } from "playwright";

const APP = (process.env.DOCS_APP_URL || "http://localhost:5174").replace(/\/$/, "");
const AUTH = path.join(process.cwd(), ".auth", "app.json");
const DOCS = path.join(process.cwd(), "content", "docs");
const args = process.argv.slice(2);

if (args.includes("--login")) {
  fs.mkdirSync(path.dirname(AUTH), { recursive: true });
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await context.newPage();
  await page.goto(`${APP}/login`);
  console.log("Sign in in the browser window. The session is saved once you reach the dashboard.");
  await page.waitForURL((u) => !/\/(login|register|forgot-password)/.test(u.pathname), { timeout: 5 * 60_000 });
  await page.waitForLoadState("networkidle");
  await context.storageState({ path: AUTH });
  console.log(`Saved ${path.relative(process.cwd(), AUTH)}`);
  await browser.close();
  process.exit(0);
}

if (!fs.existsSync(AUTH)) {
  console.error("No saved session. Run: npm run docs:shots -- --login");
  process.exit(1);
}

const only = args.find((a) => !a.startsWith("--"));
const missingOnly = args.includes("--missing");

const jobs = [];
for (const section of fs.readdirSync(DOCS, { withFileTypes: true })) {
  if (!section.isDirectory() || (only && section.name !== only)) continue;
  const dir = path.join(DOCS, section.name);
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".md"))) {
    const { data } = matter(fs.readFileSync(path.join(dir, f), "utf8"));
    for (const shot of data.shots || []) {
      const out = path.join(dir, "img", shot.file);
      if (missingOnly && fs.existsSync(out)) continue;
      jobs.push({ ...shot, out, from: `${section.name}/${f}` });
    }
  }
}

const browser = await chromium.launch();
const context = await browser.newContext({
  storageState: AUTH,
  viewport: { width: 1280, height: 800 },
  deviceScaleFactor: 2,
  colorScheme: "light",
});
const page = await context.newPage();
let failed = 0;
for (const job of jobs) {
  try {
    await page.goto(`${APP}${job.path}`, { waitUntil: "networkidle" });
    // `click`: selectors clicked in order first, e.g. open a form or the first row.
    for (const sel of [].concat(job.click || [])) {
      await page.locator(sel).first().click();
      await page.waitForLoadState("networkidle");
      await page.waitForTimeout(400);
    }
    await page.waitForTimeout(600);
    fs.mkdirSync(path.dirname(job.out), { recursive: true });
    const target = job.selector ? page.locator(job.selector).first() : page;
    await target.screenshot({ path: job.out, type: job.out.endsWith(".jpg") ? "jpeg" : "png" });
    console.log(`ok   ${job.from} → ${path.relative(DOCS, job.out)}`);
  } catch (e) {
    failed++;
    console.log(`fail ${job.from} → ${job.file}: ${e.message.split("\n")[0]}`);
  }
}
await browser.close();
console.log(`${jobs.length - failed}/${jobs.length} captured`);
process.exit(failed ? 1 : 0);
