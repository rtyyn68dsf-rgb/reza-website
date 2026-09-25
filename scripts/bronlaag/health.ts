/**
 * Bronlaag REZA Health: vult de leeslaag van de Evidence Library vanuit
 * het abstract van de primaire bron (PubMed / Europe PMC).
 *
 *   npx tsx scripts/bronlaag/health.ts [--limit 5] [--dry-run] [--report pad.md]
 *
 * - Alleen studies zonder leeslaag (handmatig of eerder gegenereerd).
 * - Handmatige leeslagen in src/data/leeslaag/<pijler>.ts gaan altijd voor.
 * - Elk veld wordt gevalideerd (lengte, schrijfregels, claimtaal en: elk
 *   getal moet in het abstract staan). Wat niet slaagt, blijft leeg.
 * - Schrijft uitsluitend naar src/data/leeslaag/gegenereerd.json.
 *   De PR is het reviewmoment; niets gaat live zonder merge.
 */
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

import { studies, type Study } from "../../src/data/studies";
import { checkLocalized, type Localized } from "../../src/lib/bronlaag/validate";
import { estimateUsd, runJobs } from "./anthropic.mjs";

const ROOT = resolve(import.meta.dirname, "../..");
const OUT = resolve(ROOT, "src/data/leeslaag/gegenereerd.json");
const RULES = readFileSync(resolve(ROOT, "docs/opdracht-evidence-leeslaag.md"), "utf8");
const MODEL = process.env.BRONLAAG_MODEL || "claude-opus-5-5";
const PRICES: Record<string, { input: number; output: number }> = {
  "claude-opus-5-5": { input: 4, output: 20 },
  "claude-sonnet-5": { input: 2, output: 10 },
};

const FIELDS = {
  plainTitle: 70,
  verdict: 220,
  forWhom: 140,
  scale: 120,
  caveat: 200,
} as const;
type Field = keyof typeof FIELDS;

type Generated = Partial<Record<Field, Localized>> & {
  _bron: { pmid?: string; doi: string; model: string; datum: string; abstractSha256: string };
};

const args = process.argv.slice(2);
const arg = (name: string) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const LIMIT = Number(arg("--limit") ?? "0") || Infinity;
const DRY_RUN = args.includes("--dry-run");
const REPORT = arg("--report");

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function stripTags(xml: string): string {
  return xml
    .replace(/<[^>]+>/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x2009;|&#8201;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

async function fetchText(url: string): Promise<string | null> {
  for (let attempt = 1; attempt <= 3; attempt++) {
    const response = await fetch(url, { headers: { "user-agent": "REZA-bronlaag/1.0 (info@rezahealthandperformance.nl)" } });
    if (response.ok) return response.text();
    if (response.status === 429 || response.status >= 500) await sleep(1500 * attempt);
    else return null;
  }
  return null;
}

async function abstractFromPubmed(pmid: string): Promise<string | null> {
  const xml = await fetchText(`https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=${pmid}&retmode=xml`);
  await sleep(400); // NCBI: max 3 verzoeken per seconde zonder API-sleutel
  if (!xml) return null;
  const parts = [...xml.matchAll(/<AbstractText([^>]*)>([\s\S]*?)<\/AbstractText>/g)].map(([, attrs, body]) => {
    const label = /Label="([^"]+)"/.exec(attrs)?.[1];
    return `${label ? `${label}: ` : ""}${stripTags(body)}`;
  });
  return parts.length ? parts.join("\n") : null;
}

async function abstractFromEuropePmc(doi: string): Promise<{ abstract: string; pmid?: string } | null> {
  const json = await fetchText(
    `https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI:%22${encodeURIComponent(doi)}%22&resultType=core&format=json`,
  );
  if (!json) return null;
  const hit = JSON.parse(json)?.resultList?.result?.[0];
  if (!hit?.abstractText) return null;
  return { abstract: stripTags(hit.abstractText), pmid: hit.pmid };
}

async function fetchAbstract(study: Study): Promise<{ abstract: string; pmid?: string } | null> {
  if (study.pmid) {
    const abstract = await abstractFromPubmed(study.pmid);
    if (abstract) return { abstract, pmid: study.pmid };
  }
  return study.doi ? abstractFromEuropePmc(study.doi) : null;
}

const SYSTEM = `Je vult de leeslaag van de REZA Evidence Library voor precies één studie.

${RULES}

Werkwijze:
- Je krijgt de bibliografische gegevens en het abstract. Gebruik uitsluitend dat abstract. Geen kennis uit je geheugen, geen andere studies.
- Vul een veld alleen als het rechtstreeks uit het abstract volgt. Anders laat je het weg. Leeg is goed.
- Elk getal dat je noemt, staat letterlijk in het abstract. Een automatische controle verwijdert anders het hele veld.
- Nederlands (nl) is leidend: u-vorm, gewone mensentaal. Engels (en) is dezelfde inhoud in natuurlijk Engels.
- Respecteer de maximale lengtes per veld (in tekens, per taal).`;

const localized = (description: string) => ({
  type: "object",
  description,
  properties: { nl: { type: "string" }, en: { type: "string" } },
  required: ["nl", "en"],
});

const TOOL = {
  name: "leeslaag",
  description: "Lever de leeslaag voor deze studie. Laat velden weg die niet uit het abstract volgen.",
  input_schema: {
    type: "object",
    properties: {
      plainTitle: localized(`Werktitel in gewone taal, max ${FIELDS.plainTitle} tekens.`),
      verdict: localized(`Uitkomst in een of twee zinnen met de getallen uit het abstract, max ${FIELDS.verdict} tekens.`),
      forWhom: localized(`Op wie de bevinding van toepassing is, max ${FIELDS.forWhom} tekens.`),
      scale: localized(`Aantal studies en deelnemers, max ${FIELDS.scale} tekens.`),
      caveat: localized(`Wat de bevinding relativeert, max ${FIELDS.caveat} tekens.`),
    },
  },
};

function userMessage(study: Study, abstract: string): string {
  return [
    `Officiële titel/onderwerp: ${study.topic.en}`,
    `Auteurs: ${study.authors} (${study.year}), ${study.journal}`,
    `Type: ${study.studyType.nl}`,
    `DOI: ${study.doi}`,
    "",
    "Abstract:",
    abstract,
  ].join("\n");
}

const hasLeeslaag = (s: Study) => Boolean(s.plainTitle || s.verdict || s.forWhom || s.scale || s.caveat);

async function main() {
  const generated: Record<string, Generated> = JSON.parse(readFileSync(OUT, "utf8"));
  const candidates = studies.filter((s) => !hasLeeslaag(s) && !generated[s.slug]).slice(0, LIMIT);
  console.log(`${studies.length} studies, ${candidates.length} zonder leeslaag in deze run (model ${MODEL}).`);

  const sources = new Map<string, { abstract: string; pmid?: string }>();
  const skipped: string[] = [];
  for (const study of candidates) {
    const source = await fetchAbstract(study);
    if (!source || source.abstract.length < 200) skipped.push(study.slug);
    else sources.set(study.slug, source);
  }
  console.log(`${sources.size} abstracts opgehaald, ${skipped.length} zonder bruikbaar abstract.`);

  const jobs = candidates
    .filter((s) => sources.has(s.slug))
    .map((s) => ({ id: s.slug, system: SYSTEM, user: userMessage(s, sources.get(s.slug)!.abstract), tool: TOOL }));

  if (DRY_RUN) {
    const chars = jobs.reduce((n, j) => n + j.system.length + j.user.length, 0);
    const inTok = Math.round(chars / 3), outTok = jobs.length * 900;
    const p = PRICES[MODEL] ?? PRICES["claude-opus-5-5"];
    const usd = (inTok * p.input + outTok * p.output) / 1_000_000;
    console.log(`DRY RUN: ~${inTok} invoer- en ~${outTok} uitvoertokens, ~$${usd.toFixed(2)} (zonder batch), ~$${(usd / 2).toFixed(2)} met batch.`);
    return;
  }

  const results = await runJobs(jobs, { model: MODEL, maxTokens: 4000 });
  if (results.length > 0 && results.every((r) => !r.input)) {
    // Alles mislukt (sleutel, workspace, tegoed): de run moet rood worden, niet stil "niets nieuws" melden.
    console.error(`Alle ${results.length} verzoeken mislukt. Eerste fout: ${results[0].error}`);
    process.exit(1);
  }
  const today = new Date().toISOString().slice(0, 10);
  const report: string[] = [];
  let acceptedStudies = 0;
  let acceptedFields = 0;

  for (const result of results) {
    const study = candidates.find((s) => s.slug === result.id)!;
    const source = sources.get(result.id)!;
    const sourceText = `${study.topic.en}\n${source.abstract}`;
    const link = source.pmid ? `https://pubmed.ncbi.nlm.nih.gov/${source.pmid}/` : `https://doi.org/${study.doi}`;
    if (!result.input) {
      report.push(`- ❌ \`${study.slug}\`: geen antwoord (${result.error}). [bron](${link})`);
      continue;
    }
    const entry: Partial<Record<Field, Localized>> = {};
    const dropped: string[] = [];
    for (const [field, max] of Object.entries(FIELDS) as [Field, number][]) {
      const value = (result.input as Record<string, unknown>)[field];
      if (value === undefined) continue;
      const check = checkLocalized(value, { maxLength: max, source: sourceText, forbidden: [/\bREZA\b/] });
      if (check.ok) entry[field] = value as Localized;
      else dropped.push(`${field} (${check.reason})`);
    }
    const count = Object.keys(entry).length;
    if (count === 0) {
      report.push(`- ⚠️ \`${study.slug}\`: geen enkel veld door de controle. ${dropped.join("; ")} [bron](${link})`);
      continue;
    }
    generated[study.slug] = {
      ...entry,
      _bron: {
        pmid: source.pmid,
        doi: study.doi,
        model: MODEL,
        datum: today,
        abstractSha256: createHash("sha256").update(source.abstract).digest("hex"),
      },
    };
    acceptedStudies++;
    acceptedFields += count;
    report.push(
      `- ✅ \`${study.slug}\`: ${count}/5 velden${dropped.length ? `; weggelaten: ${dropped.join("; ")}` : ""}. [bron](${link})` +
        (entry.verdict ? `\n  > ${entry.verdict.nl}` : ""),
    );
  }

  const sorted = Object.fromEntries(Object.entries(generated).sort(([a], [b]) => a.localeCompare(b)));
  writeFileSync(OUT, `${JSON.stringify(sorted, null, 2)}\n`);

  const cost = estimateUsd(results, PRICES[MODEL] ?? PRICES["claude-opus-5-5"]);
  const batch = jobs.length > 10;
  const summary = [
    `## Leeslaag Evidence Library: ${acceptedStudies} studies, ${acceptedFields} velden`,
    "",
    `Model \`${MODEL}\`${batch ? " via de Batch API" : ""}. Tokens: ${cost.in} in, ${cost.out} uit. Kosten maximaal ~$${(batch ? cost.usd / 2 : cost.usd).toFixed(2)}.`,
    "",
    "Elk veld komt uitsluitend uit het abstract van de primaire bron en is automatisch gecontroleerd op lengte, schrijfregels, claimtaal en op getallen die niet in het abstract staan. Wat niet slaagde, is weggelaten. **Inhoudelijke review blijft nodig vóór merge**; een entry verwijderen uit `gegenereerd.json` is genoeg om hem niet te publiceren. Handmatige leeslagen in `src/data/leeslaag/<pijler>.ts` gaan altijd voor.",
    "",
    ...report,
    ...(skipped.length ? ["", `Zonder bruikbaar abstract (overgeslagen): ${skipped.map((s) => `\`${s}\``).join(", ")}`] : []),
  ].join("\n");
  if (REPORT) writeFileSync(REPORT, `${summary}\n`);
  console.log(summary);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
