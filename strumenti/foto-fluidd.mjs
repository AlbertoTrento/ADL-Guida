// Foto di Fluidd per la guida: solo lettura, nessun pulsante che cambia qualcosa.
import { createRequire } from "module";
const require = createRequire("D:/WORKSPACE/Dev/Web/albertodevlabs-web/package.json");
const { chromium } = require("playwright");

const OUT = process.argv[2];
const URL = "http://192.168.68.71:4408";
const pausa = ms => new Promise(r => setTimeout(r, ms));

const browser = await chromium.launch({ channel: "msedge", headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1.5, colorScheme: "dark" });
await page.goto(URL, { waitUntil: "domcontentloaded" });
await page.waitForSelector(".pcfs-tile", { timeout: 60000 });
await pausa(6000);
await page.screenshot({ path: `${OUT}/fluidd-dashboard.png` });

// La scheda CFS: il contenitore che racchiude la griglia degli slot
const scheda = page.locator(".pcfs-grid").first().locator("xpath=ancestor::div[contains(@class,'v-card')][1]");
await scheda.screenshot({ path: `${OUT}/fluidd-pannello-cfs.png` });

// Modifica di una bobina (si apre e si chiude, senza salvare)
await page.locator(".pcfs-tile").first().click();
await page.waitForSelector(".pcfs-dialog", { timeout: 10000 });
await pausa(800);
await page.locator(".pcfs-dialog").first().screenshot({ path: `${OUT}/fluidd-modifica-bobina.png` });

// Nuovo filamento, dalla finestra di modifica (si apre e si chiude, senza aggiungere)
const nuovo = page.locator(".pcfs-dialog button", { hasText: /Nuovo filamento|New filament/ }).first();
if (await nuovo.count()) {
  await nuovo.click();
  await pausa(800);
  await page.locator(".pcfs-dialog").first().screenshot({ path: `${OUT}/fluidd-nuovo-filamento.png` });
}
await page.keyboard.press("Escape");
await pausa(500);
await page.goto(URL, { waitUntil: "domcontentloaded" });
await page.waitForSelector(".pcfs-tile", { timeout: 60000 });
await pausa(4000);

// Finestra della diagnostica (solo apertura)
const diag = page.locator("button", { hasText: /DIAGNOSTICA CFS|CFS DIAGNOSTICS/ }).first();
if (await diag.count()) {
  await diag.click();
  await pausa(2500);
  await page.locator(".pcfs-dialog").first().screenshot({ path: `${OUT}/fluidd-diagnostica.png` });
}
await browser.close();
console.log("fatto");
