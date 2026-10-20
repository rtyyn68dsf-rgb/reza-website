import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { controleer, formatDatumNl, leesLegalRecords } from "./live-check.mjs";

const antwoord = (status, tekst) => ({ status, url: "x", text: async () => tekst });
const fetcher = (kaart) => async (url) => {
  const u = new URL(url);
  const hit = kaart[u.pathname];
  return hit === undefined ? antwoord(404, "") : antwoord(200, typeof hit === "string" ? hit : JSON.stringify(hit));
};

const JURIS = `export const jurisprudentieBasis: JurisprudentieRecord[] = [
  {
    slug: "oud-1",
    titel: "Een oude uitspraak",
    gecontroleerdOp: "2026-10-14",
    toegevoegdOp: "2026-08-14",
  },  {
    slug: "conclusie-2",
    titel: "Een conclusie",
    gecontroleerdOp: "2026-10-12",
  },
  {
    slug: "nieuw-3",
    titel:
      "Een nieuwe uitspraak",
    gecontroleerdOp: "2026-10-20",
    volledigeTekstGecontroleerdOp: "2026-10-20",
  },
];

export const jurisprudentie: JurisprudentieRecord[] = jurisprudentieBasis.map(metBronlaag);`;

function legalMap(datum = "2026-10-20") {
  const d = mkdtempSync(join(tmpdir(), "live-"));
  mkdirSync(join(d, "src/data"), { recursive: true });
  mkdirSync(join(d, "src/lib"), { recursive: true });
  writeFileSync(join(d, "src/data/actualiteitstoets.ts"), `export const ACTUALITEITSTOETS = {\n  datum: "${datum}",\n} as const;`);
  writeFileSync(join(d, "src/lib/jurisprudentie.ts"), JURIS);
  return d;
}

test("formatteert de toetsdatum zoals de site", () => {
  assert.equal(formatDatumNl("2026-10-20"), "20 oktober 2026");
});

test("leest records ook als twee records op één regel staan, en markeert de nieuwe", () => {
  const r = leesLegalRecords(JURIS, "2026-10-20");
  assert.deepEqual(r.map((x) => x.slug), ["oud-1", "conclusie-2", "nieuw-3"]);
  assert.deepEqual(r.filter((x) => x.nieuw).map((x) => x.slug), ["nieuw-3"]);
  assert.equal(r.filter((x) => x.conclusie).length, 1);
});

test("legal: alles live klopt", async () => {
  const bank = "<h1>Jurisprudentiebank</h1><p>Laatste actualiteitstoets 20 oktober 2026</p><h2>Collectie</h2><p>2 uitspraken en 1 conclusie</p>";
  const r = await controleer({
    bank: "legal", repoDir: legalMap(), basisUrl: "https://test",
    fetchFn: fetcher({ "/jurisprudentiebank": bank, "/sitemap.xml": "<loc>https://test/jurisprudentiebank/nieuw-3</loc>", "/jurisprudentiebank/nieuw-3": "ok" }),
  });
  assert.equal(r.ok, true, JSON.stringify(r.controles));
});

test("legal: oude toetsdatum, ander aantal en ontbrekende pagina worden gevonden", async () => {
  const bank = "<p>Laatste actualiteitstoets 19 oktober 2026</p><h2>Collectie</h2><p>1 uitspraak en 1 conclusie</p>";
  const r = await controleer({ bank: "legal", repoDir: legalMap(), basisUrl: "https://test", fetchFn: fetcher({ "/jurisprudentiebank": bank, "/sitemap.xml": "" }) });
  assert.equal(r.ok, false);
  const fout = r.controles.filter((c) => !c.ok).map((c) => c.naam);
  assert.ok(fout.includes("toetsdatum live"));
  assert.ok(fout.includes("aantal records live"));
  assert.ok(fout.includes("nieuw record bereikbaar: nieuw-3"));
  assert.ok(fout.includes("nieuw record in sitemap: nieuw-3"));
});

function healthMap(totaal = 171) {
  const d = mkdtempSync(join(tmpdir(), "live-"));
  mkdirSync(join(d, "src/data"), { recursive: true });
  mkdirSync(join(d, "docs/actualiteit"), { recursive: true });
  writeFileSync(join(d, "src/data/studies.ts"), `export const LIBRARY_LAST_UPDATED = "2026-10-19T00:00:00.000Z";\nexport const EVIDENCE_PUBLICATION_VERSION = "2026.10.19";`);
  writeFileSync(join(d, "docs/actualiteit/2026-10-19-health-evidence.md"), `# x\n\n## Versie\n\n${totaal} records. tsc schoon.\n`);
  return d;
}

test("health: versie, datum en totaal komen overeen met de repository", async () => {
  const api = { publicationVersion: "2026.10.19", lastUpdated: "2026-10-19T00:00:00.000Z", totalCount: 171 };
  const r = await controleer({ bank: "health", repoDir: healthMap(), basisUrl: "https://test", fetchFn: fetcher({ "/api/evidence": api, "/nl": "ok" }) });
  assert.equal(r.ok, true, JSON.stringify(r.controles));
});

test("health: een oude publicatieversie live wordt gevonden (de deployment is niet doorgekomen)", async () => {
  const api = { publicationVersion: "2026.10.12", lastUpdated: "2026-10-12T00:00:00.000Z", totalCount: 170 };
  const r = await controleer({ bank: "health", repoDir: healthMap(), basisUrl: "https://test", fetchFn: fetcher({ "/api/evidence": api, "/nl": "ok" }) });
  assert.equal(r.ok, false);
  assert.ok(r.controles.filter((c) => !c.ok).map((c) => c.naam).includes("publicatieversie live"));
});
