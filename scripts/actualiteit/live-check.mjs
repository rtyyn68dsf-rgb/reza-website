#!/usr/bin/env node
/*
 * Live-controle na een merge van een actualiteitsronde. Een merge of een geslaagde build is geen bewijs dat
 * een wijziging live staat; dit script vraagt de echte productiesite en vergelijkt met wat in de repository staat.
 *
 *   legal   /jurisprudentiebank toont de toetsdatum uit src/data/actualiteitstoets.ts en het aantal records uit
 *           src/lib/jurisprudentie.ts; elke nieuwe recordpagina geeft 200 en staat in /sitemap.xml
 *   health  /api/evidence geeft publicationVersion en lastUpdated uit src/data/studies.ts, en (als het rapport
 *           een regel "<n> records" onder "## Versie" heeft) hetzelfde totaal
 *
 * Omgeving: BANK (legal|health), BASIS_URL (standaard de productiedomeinen), REPO_DIR (standaard .)
 * Uitvoer: JSON op stdout {ok, controles:[{naam, ok, detail}]}; exitcode 1 als iets niet klopt.
 * Geen sleutels nodig; alleen publieke GET-verzoeken.
 */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const BASIS = { legal: "https://rezalegal.nl", health: "https://rezahealthandperformance.nl" };
const MAANDEN = ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"];

export function formatDatumNl(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  return m ? `${Number(m[3])} ${MAANDEN[Number(m[2]) - 1]} ${m[1]}` : iso;
}

const lees = (pad) => readFileSync(pad, "utf8");
const platteTekst = (html) => html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ");

/** Records uit jurisprudentie.ts: slug, titel en of ze in de laatste toets zijn toegevoegd. */
export function leesLegalRecords(bron, toetsdatum) {
  const begin = bron.indexOf("export const jurisprudentieBasis");
  const eind = bron.indexOf("export const jurisprudentie:", begin);
  const deel = bron.slice(begin, eind === -1 ? undefined : eind);
  const blokken = deel.split(/ {2}\{\n {4}slug:/).slice(1);
  return blokken.map((blok) => {
    const slug = /^\s*"([^"]+)"/.exec(blok)?.[1];
    const titel = /titel:\s*\n?\s*"((?:[^"\\]|\\.)*)"/.exec(blok)?.[1] || "";
    const toegevoegd = /^\s{4}toegevoegdOp:\s*"(\d{4}-\d{2}-\d{2})"/m.exec(blok)?.[1];
    const gecontroleerd = /^\s{4}gecontroleerdOp:\s*"(\d{4}-\d{2}-\d{2})"/m.exec(blok)?.[1];
    return { slug, titel, nieuw: (toegevoegd ?? gecontroleerd) === toetsdatum, conclusie: /conclusie/i.test(slug || "") || /conclusie/i.test(titel) };
  });
}

async function haal(fetchFn, url) {
  const antwoord = await fetchFn(url, { redirect: "follow", headers: { "user-agent": "REZA-publicatiecontrole/1.0" } });
  return { status: antwoord.status, tekst: await antwoord.text(), url: antwoord.url || url };
}

export async function controleer({ bank, repoDir = ".", basisUrl, fetchFn = fetch }) {
  const basis = (basisUrl || BASIS[bank]).replace(/\/$/, "");
  const controles = [];
  const voeg = (naam, ok, detail) => controles.push({ naam, ok: Boolean(ok), detail });

  if (bank === "legal") {
    const toets = lees(join(repoDir, "src/data/actualiteitstoets.ts"));
    const datum = /datum:\s*"(\d{4}-\d{2}-\d{2})"/.exec(toets)?.[1];
    const records = leesLegalRecords(lees(join(repoDir, "src/lib/jurisprudentie.ts")), datum);
    const pagina = await haal(fetchFn, `${basis}/jurisprudentiebank`);
    const tekst = platteTekst(pagina.tekst);
    voeg("bank bereikbaar", pagina.status === 200, `HTTP ${pagina.status}`);
    voeg("toetsdatum live", tekst.includes(`Laatste actualiteitstoets ${formatDatumNl(datum)}`), `verwacht: Laatste actualiteitstoets ${formatDatumNl(datum)}`);
    const m = /(\d+) uitspra\w+(?: en (\d+) conclusie\w*)?/.exec(tekst.slice(tekst.indexOf("Collectie")));
    const live = m ? Number(m[1]) + Number(m[2] || 0) : null;
    voeg("aantal records live", live === records.length, `live ${live ?? "niet gevonden"}, repository ${records.length}`);
    const sitemap = await haal(fetchFn, `${basis}/sitemap.xml`);
    for (const r of records.filter((x) => x.nieuw)) {
      const p = await haal(fetchFn, `${basis}/jurisprudentiebank/${r.slug}`);
      voeg(`nieuw record bereikbaar: ${r.slug}`, p.status === 200, `HTTP ${p.status}`);
      voeg(`nieuw record in sitemap: ${r.slug}`, sitemap.tekst.includes(`/jurisprudentiebank/${r.slug}`), "sitemap.xml");
    }
  } else {
    const bron = lees(join(repoDir, "src/data/studies.ts"));
    const versie = /EVIDENCE_PUBLICATION_VERSION\s*=\s*"([^"]+)"/.exec(bron)?.[1];
    const bijgewerkt = /LIBRARY_LAST_UPDATED\s*=\s*"([^"]+)"/.exec(bron)?.[1];
    const antwoord = await haal(fetchFn, `${basis}/api/evidence`);
    let json = null;
    try {
      json = JSON.parse(antwoord.tekst);
    } catch {
      /* geen JSON */
    }
    voeg("api/evidence bereikbaar", antwoord.status === 200 && json, `HTTP ${antwoord.status}`);
    voeg("publicatieversie live", json?.publicationVersion === versie, `live ${json?.publicationVersion}, repository ${versie}`);
    voeg("laatst bijgewerkt live", String(json?.lastUpdated || "").slice(0, 10) === bijgewerkt.slice(0, 10), `live ${json?.lastUpdated}, repository ${bijgewerkt}`);
    const map = join(repoDir, "docs/actualiteit");
    const rapporten = existsSync(map) ? readdirSync(map).filter((f) => f.endsWith("-health-evidence.md")).sort() : [];
    // Het nieuwste rapport met een regel "## Versie" en "<n> records" geldt; een rapport zonder recordwijziging mag die sectie ook hebben.
    let totaal = null;
    for (const rapport of [...rapporten].reverse()) {
      totaal = /## Versie\s+(\d+) records/.exec(lees(join(map, rapport)))?.[1] ?? null;
      if (totaal) break;
    }
    if (totaal) voeg("totaal records live", json?.totalCount === Number(totaal), `live ${json?.totalCount}, rapport ${totaal}`);
    const pagina = await haal(fetchFn, `${basis}/nl`);
    voeg("homepage bereikbaar", pagina.status === 200, `HTTP ${pagina.status}`);
  }
  return { ok: controles.every((c) => c.ok), controles };
}

async function main() {
  const bank = process.env.BANK === "health" ? "health" : "legal";
  const r = await controleer({ bank, repoDir: process.env.REPO_DIR || ".", basisUrl: process.env.BASIS_URL });
  console.log(JSON.stringify(r, null, 1));
  process.exit(r.ok ? 0 : 1);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((fout) => {
    console.log(JSON.stringify({ ok: false, controles: [{ naam: "uitvoering", ok: false, detail: String(fout?.message || fout) }] }));
    process.exit(1);
  });
}
