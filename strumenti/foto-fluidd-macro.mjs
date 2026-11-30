// Foto di Fluidd: pagina intera (sfondo con il logo ADL) e scheda delle macro. Solo lettura.
import { createRequire } from "module";
const require = createRequire("D:/WORKSPACE/Dev/Web/albertodevlabs-web/package.json");
const { chromium } = require("playwright");
const OUT = process.argv[2];
const pausa = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch({ channel: "msedge", headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1.5, colorScheme: "dark" });
await page.goto("http://192.168.68.71:4408", { waitUntil: "domcontentloaded" });
await page.waitForSelector(".pcfs-tile", { timeout: 60000 });
await pausa(6000);
await page.screenshot({ path: `${OUT}/fluidd-pagina-intera.png`, fullPage: true });
const cfs = page.locator(".v-card", { has: page.locator(".pcfs-grid") }).last();
await cfs.scrollIntoViewIfNeeded(); await pausa(800);
await cfs.screenshot({ path: `${OUT}/fluidd-pannello-cfs.png` });
// Titoli delle schede presenti, per trovare quella delle macro
const titoli = await page.$$eval(".v-card .v-card__title, .collapsable-card .v-toolbar__title", els => els.map(e => e.textContent.trim()).slice(0, 30));
console.log(JSON.stringify(titoli));
const macro = page.locator(".v-card", { has: page.locator(":is(.v-card__title,.v-toolbar__title)", { hasText: /^\s*Macro/ }) }).first();
if (await macro.count()) {
  await macro.scrollIntoViewIfNeeded();
  await pausa(800);
  await macro.screenshot({ path: `${OUT}/fluidd-macro.png` });
}
await browser.close();
console.log("fatto");
