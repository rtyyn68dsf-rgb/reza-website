#!/usr/bin/env node
// CSP-browsercontrole voor de website (security-hardening 17-11-2026).
// Leest alle routes uit de eigen sitemap, laadt ze in Chromium met de echte
// headers, telt CSP-overtredingen en controleert hydratatie. Optioneel wordt
// de cookietoestemming gegeven, zodat ook Google Analytics wordt geladen.
// Gebruik: node scripts/csp-browser-check.mjs http://127.0.0.1:3000 [--consent "Tekst knop"]
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");

const base = (process.argv[2] || "http://127.0.0.1:3000").replace(/\/$/, "");
const consentIdx = process.argv.indexOf("--consent");
const consentText = consentIdx > 0 ? process.argv[consentIdx + 1] : null;
const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const routes = [...new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname))];
const browser = await chromium.launch();
const ctx = await browser.newContext();
let fouten = 0, pagina = 0;
const perDirective = new Map();

for (const route of routes) {
  const page = await ctx.newPage();
  const violations = [];
  page.on("console", (m) => { if (/Content Security Policy/i.test(m.text())) violations.push(m.text().slice(0, 220)); });
  const resp = await page.goto(base + route, { waitUntil: "load" }).catch(() => null);
  await page.waitForTimeout(250);
  if (consentText && pagina === 0) {
    const knop = page.getByRole("button", { name: consentText });
    if (await knop.count()) { await knop.first().click(); await page.waitForTimeout(800); }
  }
  const hydrated = await page.evaluate(() => [...document.querySelectorAll("body *")].some((el) => Object.keys(el).some((k) => k.startsWith("__reactFiber") || k.startsWith("__reactProps"))));
  const csp = resp?.headers()["content-security-policy"] || "";
  const ok = resp && resp.status() < 400 && csp && violations.length === 0 && hydrated;
  for (const v of violations) { const d = (/directive: "([^"]+)"/.exec(v) || [])[1] || v; perDirective.set(d, (perDirective.get(d) || 0) + 1); }
  if (!ok) { fouten++; console.log(`FOUT ${route} status=${resp?.status()} csp=${csp ? "ja" : "NEE"} hydrated=${hydrated} ${violations[0] || ""}`); }
  pagina++;
  await page.close();
}
await browser.close();
console.log(`${routes.length} routes, ${routes.length - fouten} OK, ${fouten} fout${consentText ? ", met toestemming" : ""}`);
for (const [d, n] of perDirective) console.log(`  overtreding ${n}x: ${d}`);
process.exit(fouten ? 1 : 0);
