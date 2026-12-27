import { chromium } from "playwright";
import { context } from "esbuild";
import assert from "node:assert/strict";
const server = await context({});
const { port } = await server.serve({ servedir: "dist", host: "127.0.0.1" });
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => {
    console.error(e);
    errors.push(e.message);
  });
  await page.goto("http://127.0.0.1:" + port);
  await page.waitForSelector("main > *");
  await page.click('#map [aria-label="Wood Hollow / Far West"]');
  assert.equal(await page.inputValue("#stop"), "Wood Hollow / Far West");
  await page.click("summary");
  await page.click("#other");
  assert.equal(await page.locator("#route option").count(), 3);
  assert.equal(await page.locator("#map image").count(), 0);
  await page.selectOption("#route", { label: "72 · Airport" });
  assert.equal(await page.textContent("#trips article:first-child b"), "08:08");
  await page.fill("textarea", "{");
  await page.click("#apply");
  assert.match(await page.textContent("output"), /Check input/);
  await page.click("#reset");
  await Promise.all([page.waitForEvent("download"), page.click("#download")]);
  await page.click("summary");
  await page.evaluate(() => window.scrollTo(0, 0));
  if (process.env.CAPTURE)
    await page.screenshot({ path: "preview.png", fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  assert(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  await server.dispose();
}
