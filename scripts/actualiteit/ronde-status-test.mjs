// Draaien met: node --test scripts/actualiteit/*-test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { bepaalStatus, nieuweIdsUitDiff, LABELS } from "./ronde-status.mjs";
import { bouwBericht, kop, isProbleem } from "./meld-telegram.mjs";
import { controlepunten, previewPad } from "./wachtlijst.mjs";

const PR = "https://github.com/rtyyn68dsf-rgb/REZA-Legal/pull/123";
const gelezen = (id) => ({ id, bron: "rechtspraak.nl", status: "gelezen", volledige_tekst: true });
const index = (...bronnen) => ({ totaal: bronnen.length, gelezen: bronnen.filter((b) => b.status === "gelezen").length, mislukt: bronnen.filter((b) => b.status !== "gelezen").length, overgeslagen_wegens_limiet: 0, bronnen });
const controle = (...items) => ({ items });
const basis = { bank: "legal", uitkomst: "CANDIDATES", claude: "success" };

test("niets nieuw is een geslaagde scan zonder actie", () => {
  const r = bepaalStatus({ bank: "legal", uitkomst: "NOTHING_NEW" });
  assert.equal(r.status, "scan_geslaagd");
  assert.equal(r.rood, false);
});

test("een mislukte of onvolledige scan is rood", () => {
  for (const uitkomst of ["FAILED", "PARTIAL", ""]) {
    const r = bepaalStatus({ bank: "legal", uitkomst });
    assert.equal(r.status, "mislukt", uitkomst);
    assert.equal(r.rood, true);
  }
});

test("alleen scan en een ontbrekende sleutel zijn geen beoordeling", () => {
  assert.equal(bepaalStatus({ ...basis, claude: "skipped" }).status, "scan_geslaagd");
  assert.equal(bepaalStatus({ ...basis, alleenScan: true }).status, "scan_geslaagd");
  assert.match(bepaalStatus({ ...basis, claude: "skipped" }).vervolgstap, /niet beoordeeld/);
});

test("een beoordeling die faalt is rood met de actie 'API-tegoed'", () => {
  const r = bepaalStatus({ ...basis, claude: "failure" });
  assert.equal(r.status, "mislukt");
  assert.equal(r.rood, true);
  assert.match(r.vervolgstap, /API-tegoed/);
});

test("zonder bronnenindex is de broncontrole onvolledig, ook als de run groen is (het geval van 19 oktober)", () => {
  const r = bepaalStatus({ ...basis, prUrl: PR, index: null, broncontrole: null, denials: 7 });
  assert.equal(r.status, "broncontrole_onvolledig");
  assert.equal(r.rood, true);
  assert.match(r.vervolgstap, /Niet publiceren/);
  assert.ok(r.vervolgstap.includes(PR), "de concept-PR staat in de vervolgstap");
  assert.equal(r.denials, 7);
});

test("een bron die niet kon worden opgehaald maakt de ronde onvolledig en noemt de ECLI", () => {
  const i = index(gelezen("ECLI:NL:A:2026:1"), { id: "ECLI:NL:B:2026:2", status: "mislukt", reden: "HTTP 404" });
  const r = bepaalStatus({ ...basis, index: i, broncontrole: controle({ id: "ECLI:NL:A:2026:1", niveau: "volledig", uitkomst: "OPGENOMEN" }) });
  assert.equal(r.status, "broncontrole_onvolledig");
  assert.ok(r.ontbrekend.includes("ECLI:NL:B:2026:2"));
});

test("een Legal-record op abstractniveau is onvoldoende; bij Health volstaat een abstract", () => {
  const items = controle({ id: "ECLI:NL:A:2026:1", niveau: "abstract", uitkomst: "OPGENOMEN" });
  const i = index(gelezen("ECLI:NL:A:2026:1"));
  assert.equal(bepaalStatus({ ...basis, index: i, broncontrole: items }).status, "broncontrole_onvolledig");
  const hi = index({ id: "PMID 42871766", bron: "pubmed", status: "gelezen", volledige_tekst: false });
  const hc = controle({ id: "PMID 42871766", niveau: "abstract", uitkomst: "OPGENOMEN" });
  assert.equal(bepaalStatus({ bank: "health", uitkomst: "CANDIDATES", claude: "success", index: hi, broncontrole: hc }).status, "beoordeling_volledig");
});

test("een record in src/ zonder volledig gelezen bron in broncontrole.json maakt de ronde onvolledig", () => {
  const i = index(gelezen("ECLI:NL:A:2026:1"));
  const r = bepaalStatus({ ...basis, index: i, broncontrole: controle({ id: "ECLI:NL:A:2026:1", niveau: "volledig", uitkomst: "AFGEWEZEN_NA_LEZING" }), nieuweIds: ["ECLI:NL:A:2026:1"] });
  assert.equal(r.status, "beoordeling_volledig", "wel gelezen, niet opgenomen: geen probleem");
  const r2 = bepaalStatus({ ...basis, index: i, broncontrole: controle(), nieuweIds: ["ECLI:NL:Z:2026:9"] });
  assert.equal(r2.status, "broncontrole_onvolledig");
  assert.match(r2.redenen.join(" "), /ECLI:NL:Z:2026:9/);
});

test("volledig gelezen met een concept-PR wacht op een menselijke beslissing, met directe PR-link", () => {
  const i = index(gelezen("ECLI:NL:A:2026:1"));
  const c = controle({ id: "ECLI:NL:A:2026:1", niveau: "volledig", uitkomst: "OPGENOMEN" });
  const r = bepaalStatus({ ...basis, index: i, broncontrole: c, nieuweIds: ["ECLI:NL:A:2026:1"], prUrl: PR });
  assert.equal(r.status, "wacht_op_beslissing");
  assert.equal(r.rood, false);
  assert.ok(r.vervolgstap.includes(PR));
  const zonderPr = bepaalStatus({ ...basis, index: i, broncontrole: c });
  assert.equal(zonderPr.status, "beoordeling_volledig");
});

test("nieuweIdsUitDiff pakt alleen toegevoegde identificatievelden", () => {
  const diff = [
    "+++ b/src/lib/jurisprudentie.ts",
    '+    ecli: "ECLI:NL:GHAMS:2026:961",',
    '+    overwegingen: "zie ook ECLI:NL:XX:2020:1 in de tekst",',
    '-    ecli: "ECLI:NL:OUD:2020:2",',
    '+    pmid: "42871766",',
  ].join("\n");
  assert.deepEqual(nieuweIdsUitDiff(diff).sort(), ["ECLI:NL:GHAMS:2026:961", "PMID42871766"].sort());
});

test("het bericht noemt status, vervolgstap en de PR-link, en een onvolledige ronde is urgent en een probleem", () => {
  const r = bepaalStatus({ ...basis, prUrl: PR });
  const invoer = { soort: "actualiteit", naam: "legal", datum: "2026-10-26", status: r.status, vervolgstap: r.vervolgstap, prUrl: PR, claude: "success", uitkomst: "CANDIDATES", runUrl: "https://x/run/1", wacht: [] };
  assert.equal(kop(invoer), LABELS.broncontrole_onvolledig);
  assert.equal(isProbleem(invoer), true);
  const b = bouwBericht(invoer);
  assert.equal(b.urgent, true);
  assert.match(b.telegram_text, /Broncontrole onvolledig/);
  assert.match(b.telegram_text, /Vervolgstap:/);
  assert.ok(b.telegram_text.includes(PR));
  assert.match(b.subject, /Broncontrole onvolledig/);
});

test("een wachtend item toont eerst de preview, dan de controlepunten en dan het akkoord", () => {
  const preview = "https://x.vercel.app/blog/artikel";
  const b = bouwBericht({ soort: "blog", naam: "legal", datum: "2026-11-01", claude: "success", prUrl: PR, runUrl: "https://x/run/1", wacht: [{ titel: "Blog", url: PR, preview, controle: "Kies de maand | Lees de citaten" }] });
  assert.ok(b.telegram_text.indexOf(preview) < b.telegram_text.indexOf("Let op: Kies de maand; Lees de citaten"));
  assert.ok(b.telegram_text.indexOf("Let op:") < b.telegram_text.indexOf(`Akkoord: ${PR}`));
  assert.ok(!b.telegram_text.includes("Concept-PR:"));
  assert.ok(!b.telegram_text.includes("https://x/run/1"), "de run-link geeft zonder login een 404");
  assert.ok(b.email_text.includes("https://x/run/1"));
});

test("een lange wachtlijst blijft binnen de Telegram-grens met een verwijzing naar de e-mail", () => {
  const wacht = Array.from({ length: 12 }, (_, i) => ({ titel: `PR ${i} ${"x".repeat(60)}`, url: `${PR}${i}`, preview: `https://x.vercel.app/${"y".repeat(70)}${i}`, controle: "z".repeat(140) }));
  const b = bouwBericht({ soort: "actualiteit", naam: "health", datum: "2026-11-02", claude: "success", uitkomst: "CANDIDATES", wacht });
  assert.ok(b.telegram_text.length <= 1500);
  assert.match(b.telegram_text, /\+ \d+ meer in de e-mail/);
  assert.ok(!b.telegram_text.endsWith("…"));
  assert.ok(b.email_text.includes(`${PR}11`));
});

test("de preview opent het artikel als de PR de slug noemt, anders het overzicht", () => {
  assert.equal(previewPad({ naam: "legal", titel: "Blog november 2026", body: "Slug: mijn-artikel (editie)" }), "/blog/mijn-artikel");
  assert.equal(previewPad({ naam: "health", titel: "Blog november 2026", body: "Slug: `mijn-artikel`" }), "/nl/blog/mijn-artikel");
  assert.equal(previewPad({ naam: "health", titel: "Blog november 2026", body: "" }), "/nl/blog");
  assert.equal(previewPad({ naam: "legal", titel: "Actualiteitsronde legal 2026-11-02", body: "" }), "/jurisprudentiebank");
  assert.equal(previewPad({ naam: "legal", titel: "Jurisprudentiebank: bronlaag", body: "" }), "/");
});

test("controlepunten komen uit de PR-tekst en niet uit de ruwe scan", () => {
  const body = "Kern\n⚠️ Besluit gevraagd: rating\nControleer de citaten\nKies de maand\n<details>\n⚠️ scanregel\n</details>";
  assert.deepEqual(controlepunten(body), ["Besluit gevraagd: rating", "Controleer de citaten"]);
  assert.ok(controlepunten(`⚠️ ${"a".repeat(300)}`)[0].length <= 140);
});

test("zonder status blijft het bericht van de maandblog ongewijzigd", () => {
  const b = bouwBericht({ soort: "blog", naam: "health", datum: "2026-11-01", claude: "success", prUrl: PR, uitkomst: "", wacht: [] });
  assert.match(b.subject, /Blog klaar voor review/);
});

test("bronnen die wegens de limiet zijn overgeslagen staan met naam in de vervolgstap", () => {
  const i = { ...index(gelezen("ECLI:NL:A:2026:1")), overgeslagen_wegens_limiet: 1, overgeslagen_ids: ["ECLI:NL:Q:2026:7"] };
  const r = bepaalStatus({ ...basis, index: i, broncontrole: controle({ id: "ECLI:NL:A:2026:1", niveau: "volledig", uitkomst: "OPGENOMEN" }), nieuweIds: ["ECLI:NL:A:2026:1"] });
  assert.equal(r.status, "broncontrole_onvolledig");
  assert.ok(r.ontbrekend.includes("ECLI:NL:Q:2026:7"));
});

test("een CONFLICT is altijd een menselijke beslissing, ook zonder concept-PR", () => {
  const i = index({ id: "PMID 42870311", bron: "pubmed", status: "gelezen", volledige_tekst: true });
  const c = controle({ id: "PMID 42870311", niveau: "abstract", uitkomst: "CONFLICT" });
  const r = bepaalStatus({ bank: "health", uitkomst: "CANDIDATES", claude: "success", index: i, broncontrole: c });
  assert.equal(r.status, "wacht_op_beslissing");
  assert.match(r.redenen.join(" "), /CONFLICT tussen bronnen: PMID 42870311/);
  assert.match(r.vervolgstap, /CONFLICT/);
});
