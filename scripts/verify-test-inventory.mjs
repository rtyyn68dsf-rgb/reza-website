#!/usr/bin/env node
/**
 * Gezaghebbend testtotaal (test-inventory-gate).
 *
 * Draait `vitest list` met de ónze config (zelfde discovery als `npm test`)
 * en verifieert dat precies het bedoelde stelsel testbestanden én het
 * verwachte aantal tests wordt ontdekt. Dit is de enige plek waar het
 * officiële testtotaal vastligt (zie EXPECTED_FILES en EXPECTED_TEST_COUNT hieronder).
 *
 * Doel:
 * - Voorkomt dat een testbestand stilzwijgend buiten de discovery valt
 *   (het "testdiscovery-gat" rond src/proxy.test.ts en
 *   src/app/api/jarvis/route.test.ts: zodra een bestand wél in de boom
 *   stond maar door config/plaatsing niet werd meegenomen).
 * - Er wordt níets dubbel geteld: `vitest list` voert geen tests uit, het
 *   rapporteert uitsluitend wat de standaard `npm test`-run zou draaien.
 *
 * Bij een mismatch: werk de verwachte set/totalen hieronder bij náást de
 * daadwerkelijke wijziging — nooit in plaats daarvan.
 */
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

/** De bedoelde testsuites — deze moeten ALLEMAAL door `npm test` worden gevonden. */
const EXPECTED_FILES = [
  "src/app/__tests__/sitemap.test.ts",
  "src/app/api/evidence/route.test.ts",
  "src/app/api/internal/lead-generator/route.test.ts",
  "src/app/api/jarvis/route.test.ts",
  "src/components/analytics/__tests__/AnalyticsConsent.test.ts",
  "src/components/layout/__tests__/Header.test.tsx",
  "src/components/home/__tests__/GoudenRoute.test.tsx",
  "src/components/home/__tests__/NieuwOnderzoekMelding.test.tsx",
  "src/components/research/__tests__/ResearchLibrary.test.tsx",
  "src/components/research/__tests__/ResearchLibrarySkeleton.test.tsx",
  "src/components/ui/__tests__/visible-without-js.test.ts",
  "src/data/__tests__/bibliotheek-navigatie.test.ts",
  "src/data/__tests__/blog-publication-gate.test.ts",
  "src/data/__tests__/integriteit.test.ts",
  "src/data/__tests__/nieuw.test.ts",
  "src/data/__tests__/reza-pr2.test.ts",
  "src/data/__tests__/yin-yang-health.test.ts",
  "src/data/company.test.ts",
  "src/data/partners.test.ts",
  "src/data/roberto-elders.test.ts",
  "src/i18n/__tests__/dictionaries.test.ts",
  "src/lib/brand-boundary.test.ts",
  "src/lib/bronlaag/validate.test.ts",
  "src/lib/format-date.test.ts",
  "src/lib/lead-generator/lead-desk-forward.test.ts",
  "src/lib/lead-generator/lead-event.test.ts",
  "src/lib/lead-generator/lead-generator.test.ts",
  "src/lib/jarvis/__tests__/jarvis.demo.test.ts",
  "src/lib/jarvis/__tests__/jarvis.intelligence-flow.test.ts",
  "src/lib/jarvis/__tests__/jarvis.intelligence.test.ts",
  "src/lib/jarvis/__tests__/jarvis.personalization.test.ts",
  "src/lib/jarvis/auth.test.ts",
  "src/lib/locale-content.test.ts",
  "src/lib/seo.test.ts",
  "src/lib/performance-profile.test.ts",
  "src/lib/production-policy.test.ts",
  "src/lib/story.test.ts",
  "src/proxy.test.ts",
];

/** Gezaghebbend totaal aantal tests zoals bewezen door `npm test` (vitest run). */
/* Historische totaaluitleg van beide samengevoegde wijzigingen:
const EXPECTED_TEST_COUNT = 303; // 15-11-2026: +1 bestand NieuwOnderzoekMelding (2: alleen de laatste ronde, link en datum in beide talen). 12-11-2026: +1 beweging alleen via CSS met de gewone opmaak als eindtoestand (DESIGN.md §5). 11-11-2026 wachtlijsten: +2 bestanden (waitlist 8: validatie, teksten, aanmelding met Lead Desk, gescheiden lijsten, geen toestemming, honeypot, fail-closed, drempel; waitlist-mailer 2: bevestigingsmail NL/EN), +1 merkgrens (datum 2028 blijft geheim). 11-11-2026 koerswijziging (geen 1-op-1/1-op-2 meer): proeflesformulier en contact-mailketen verwijderd (-5 bestanden: ContactForm, contact-action-readiness, contact-inbox, contact-validation, mailer-readiness; -21 tests), +1 bestand partners (3: adressen, UTM zonder persoonsgegevens, redirects), +1 merkgrens (adressen alleen in partners.ts), +1 analytics (doorverwijzingen herkend), Header-menutest aangepast. 21-10-2026: +1 ontvangstbevestiging belooft één werkdag (besluit Roberto). 14-10-2026 redesign, validatie: +2 paginametadata (merk niet dubbel, deelkaart zonder merk), +2 woordenboek buiten de clientbundel (foutteksten gelijk, geen waarde-import in Client Components). 14-10-2026 redesign: Reveal-test (3) vervangen door "inhoud zonder JavaScript" (3), +2 mobiel menu (focus, Escape, scroll-lock), +3 proeflesformulier (fouten, focus, conversie na succes). Header-menutest aangepast aan de nieuwe navigatie. 12-10-2026: +1 akkoord eindredactie novemberartikel (status review). 11-10-2026: +3 novemberconcept zwaar of licht (draft achter de poort). 06-10-2026: +2 hoofdmenu in drie onderdelen en proefles-markering. 06-10-2026: +2 regressies voor duplicate-correlation en veilige idempotente herhaling. 05-10-2026: +3 PII-vrije lead.created.v1-eventketen. 04-10-2026: +1 formulierdoorzetting naar Lead Desk. 02-10-2026: +6 creatine-oktoberblog (publicatiepoort). 01-10-2026: +6 Lead Desk-doorzetting. 25-09-2026: +10 tests oktoberblog (minimale dosis, inline links, aanvullende bronnen, profiellink, absolute titel); +8 productie-hardening (5 headers/CSP, 3 JARVIS-uitschakelaar); +13 bronlaag-validatie.
const EXPECTED_TEST_COUNT = 304; // 17-11-2026: +3 fail-closed coachauthenticatie (productie, preview, expliciete lokale dev). 12-11-2026: +1 beweging alleen via CSS met de gewone opmaak als eindtoestand (DESIGN.md §5). 11-11-2026 wachtlijsten: +2 bestanden (waitlist 8: validatie, teksten, aanmelding met Lead Desk, gescheiden lijsten, geen toestemming, honeypot, fail-closed, drempel; waitlist-mailer 2: bevestigingsmail NL/EN), +1 merkgrens (datum 2028 blijft geheim). 11-11-2026 koerswijziging (geen 1-op-1/1-op-2 meer): proeflesformulier en contact-mailketen verwijderd (-5 bestanden: ContactForm, contact-action-readiness, contact-inbox, contact-validation, mailer-readiness; -21 tests), +1 bestand partners (3: adressen, UTM zonder persoonsgegevens, redirects), +1 merkgrens (adressen alleen in partners.ts), +1 analytics (doorverwijzingen herkend), Header-menutest aangepast. 21-10-2026: +1 ontvangstbevestiging belooft één werkdag (besluit Roberto). 14-10-2026 redesign, validatie: +2 paginametadata (merk niet dubbel, deelkaart zonder merk), +2 woordenboek buiten de clientbundel (foutteksten gelijk, geen waarde-import in Client Components). 14-10-2026 redesign: Reveal-test (3) vervangen door "inhoud zonder JavaScript" (3), +2 mobiel menu (focus, Escape, scroll-lock), +3 proeflesformulier (fouten, focus, conversie na succes). Header-menutest aangepast aan de nieuwe navigatie. 12-10-2026: +1 akkoord eindredactie novemberartikel (status review). 11-10-2026: +3 novemberconcept zwaar of licht (draft achter de poort). 06-10-2026: +2 hoofdmenu in drie onderdelen en proefles-markering. 06-10-2026: +2 regressies voor duplicate-correlation en veilige idempotente herhaling. 05-10-2026: +3 PII-vrije lead.created.v1-eventketen. 04-10-2026: +1 formulierdoorzetting naar Lead Desk. 02-10-2026: +6 creatine-oktoberblog (publicatiepoort). 01-10-2026: +6 Lead Desk-doorzetting. 25-09-2026: +10 tests oktoberblog (minimale dosis, inline links, aanvullende bronnen, profiellink, absolute titel); +8 productie-hardening (5 headers/CSP, 3 JARVIS-uitschakelaar); +13 bronlaag-validatie.
*/
const EXPECTED_TEST_COUNT = 325; // 19-12: +3 blogconcepten (achter de poort, links, u-vorm). 18-12 (6): samenvoeging #137 (+2 slotblok) en #138 (+3 roberto-elders). 18-12 (5): +1 bestand roberto-elders (3: adressen en UTM, footer in beide talen, brug op Over REZA zonder klantcijfers). 18-12 (3): partners +2 (lespagina's Open Air Baarn en infopagina; UTM op een lespagina). 18-12 (2): Strength Tracker en Indoor van de site, wachtlijsten weg: -2 bestanden (waitlist 8, waitlist-mailer 2). 18-12: +1 bestand yin-yang-health (7: oefenkaarten en documenten, adressen gelijk aan yinyanghealth.nl, UTM zonder persoonsgegevens, alleen paden op yinyanghealth.nl, tekstlinks staan in de tekst, geen bedragen). 14-12: +1 bestand GoudenRoute (onderzoeksbibliotheek is de ene gouden route, besluit Roberto); kopbalk-test uitgebreid met homepage en blogoverzicht. 13-12 ronde 2: kopbalk +1 (blogknop omlijnd op 1-op-1 training en Groepslessen, beide talen, ook in het mobiele menu). 13-12: dieptelaag +1 (visible-without-js: de dieptelaag blijft binnen haar regels) en vindbaarheid +6 (seo +5: korte merkvorm " | REZA", x-default, kruimelpad eindigt bij de canonical, deelbeeld bestaat na terugval, organisatie als één knooppunt; sitemap +1: wijzigingsdatum blogoverzicht en bibliotheek). 26-11: merkgrens REZA Fit vervalt (+1). 18-11: zoekmachinevriendelijke onderzoekspaginering (+1). 15-11: NieuwOnderzoekMelding +2; 17-11: fail-closed coachauth +3; 17-11: CSP afdwingen + terugval CSP_REPORT_ONLY (+1, production-policy).

const result = spawnSync("npx", ["vitest", "list"], {
  cwd: ROOT,
  encoding: "utf8",
  shell: process.platform === "win32",
});

if (result.status !== 0) {
  console.error("[verify-test-inventory] `vitest list` mislukt:");
  console.error(result.stderr || result.stdout);
  process.exit(1);
}

const lines = result.stdout.split("\n").filter(Boolean);

function parseFile(line) {
  const match = line.match(/^(.+?\.(?:test|spec)\.(?:ts|tsx)) > /);
  return match ? match[1] : null;
}

const files = [...new Set(lines.map(parseFile).filter(Boolean))].sort();
const total = lines.length;

console.log("Discovered test files (via `npm test`-discovery):");
for (const file of files.sort()) console.log(`  - ${file}`);
console.log("");
console.log(`AUTHORITATIVE TEST TOTAL: ${files.length} files / ${total} tests`);

let ok = true;

const missing = EXPECTED_FILES.filter((f) => !files.includes(f));
const extra = files.filter((f) => !EXPECTED_FILES.includes(f));
if (missing.length > 0) {
  ok = false;
  console.error(`MISSING from discovery: ${missing.join(", ")}`);
}
if (extra.length > 0) {
  ok = false;
  console.error(`Unexpected test files discovered: ${extra.join(", ")}`);
}
if (files.length !== EXPECTED_FILES.length) {
  ok = false;
  console.error(`Expected ${EXPECTED_FILES.length} files, got ${files.length}.`);
}
if (total !== EXPECTED_TEST_COUNT) {
  ok = false;
  console.error(`Expected ${EXPECTED_TEST_COUNT} tests, got ${total}.`);
}

if (!ok) {
  console.error(
    "\nTest-inventory komt niet overeen met het gezaghebbende totaal " +
      `(${EXPECTED_FILES.length} files / ${EXPECTED_TEST_COUNT} tests). Werk ` +
      "`EXPECTED_FILES`/`EXPECTED_TEST_COUNT` in scripts/verify-test-inventory.mjs " +
      "alleen bij samen met de daadwerkelijke wijziging.",
  );
  process.exit(1);
}

console.log("\nOK: standaard `npm test` ontdekt alle bedoelde suites.");
