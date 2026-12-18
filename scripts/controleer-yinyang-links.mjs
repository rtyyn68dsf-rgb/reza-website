#!/usr/bin/env node
/*
 * Vraagt elke link naar yinyanghealth.nl die deze site gebruikt live op (HEAD, met GET als terugval)
 * en faalt bij alles wat geen 200 geeft. Draaien na een wijziging aan src/data/yin-yang-health.ts
 * of als Yin Yang Health bestanden hernoemt.
 *   node scripts/controleer-yinyang-links.mjs
 */
import { execFileSync } from "node:child_process";

const paden = JSON.parse(
  execFileSync("npx", ["tsx", "-e", 'import("./src/data/yin-yang-health.ts").then(m => console.log(JSON.stringify(m.alleYinYangPaden())))'], {
    encoding: "utf8",
  }),
);

const basis = "https://yinyanghealth.nl";
let fout = 0;
for (const pad of paden) {
  const url = basis + pad;
  let status = 0;
  try {
    status = (await fetch(url, { method: "HEAD", redirect: "follow" })).status;
    if (status === 405 || status === 403) status = (await fetch(url, { redirect: "follow" })).status;
  } catch (e) {
    status = `fout: ${e.message}`;
  }
  const goed = status === 200;
  if (!goed) fout++;
  console.log(`${goed ? "ok  " : "FOUT"} ${status} ${url}`);
}
console.log(`\n${paden.length - fout} van ${paden.length} in orde.`);
process.exit(fout ? 1 : 0);
