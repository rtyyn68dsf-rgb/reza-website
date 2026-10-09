#!/usr/bin/env node
// Houdt css/brand.css gelijk aan de website. Gebruik:
//   node tools/sync-brand.mjs --check [pad/naar/globals.css]   (CI/pre-deploy: faalt bij drift)
//   node tools/sync-brand.mjs --write [pad/naar/globals.css]   (neemt websitewaarden over)
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { createHash } from "node:crypto";

const here = dirname(fileURLToPath(import.meta.url));
const mode = process.argv[2] || "--check";
const src = resolve(process.argv[3] || resolve(here, "../../../src/app/globals.css"));
const brandPath = resolve(here, "../css/brand.css");
const fontDirs = [resolve(here, "../../../src/fonts"), resolve(here, "../fonts")];

const css = readFileSync(src, "utf8");
const rootBlock = css.match(/:root\s*\{([\s\S]*?)\n\}/)?.[1] ?? "";
const strip = (s) => s.replace(/\/\*[\s\S]*?\*\//g, "");
const web = Object.fromEntries([...strip(rootBlock).matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((m) => [m[1], m[2].trim().replace(/\s+/g, " ")]));

const brand = readFileSync(brandPath, "utf8");
const [, head, block, tail] = brand.match(/([\s\S]*BRAND-TOKENS-START[^\n]*\n)([\s\S]*?)(\n\s*\/\* BRAND-TOKENS-END[\s\S]*)/) ?? [];
if (!block) { console.error("Markers BRAND-TOKENS-START/END ontbreken in brand.css"); process.exit(2); }
const lines = block.split("\n").filter((l) => l.trim());
let drift = 0;
const next = lines.map((l) => {
  const m = l.match(/^(\s*)(--[\w-]+):\s*(.+);$/);
  if (!m) return l;
  const [, ind, name, val] = m;
  const w = web[name];
  if (w === undefined) { console.warn(`! ${name} staat niet (meer) in de website`); drift++; return l; }
  if (w.replace(/\s+/g, " ") !== val.replace(/\s+/g, " ")) { console.log(`~ ${name}: brand=${val} website=${w}`); drift++; return `${ind}${name}: ${w};`; }
  return l;
});
const sha = (p) => createHash("sha256").update(readFileSync(p)).digest("hex").slice(0, 12);
for (const f of ["plus-jakarta-sans-latin-wght-normal.woff2", "playfair-display-latin-wght-normal.woff2"]) {
  try { if (sha(resolve(fontDirs[0], f)) !== sha(resolve(fontDirs[1], f))) { console.log(`~ font ${f} wijkt af`); drift++; } } catch { console.warn(`! font ${f} niet te vergelijken`); }
}
if (mode === "--write") {
  writeFileSync(brandPath, head + next.join("\n") + tail);
  console.log(drift ? `brand.css bijgewerkt (${drift} afwijking(en)). Kopieer fonts handmatig bij fontwijziging.` : "brand.css al gelijk.");
} else if (drift) { console.error(`DRIFT: ${drift} afwijking(en) t.o.v. de website`); process.exit(1); }
else console.log(`OK: ${lines.length} tokens en fonts gelijk aan de website`);
