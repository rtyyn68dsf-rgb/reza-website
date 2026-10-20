#!/usr/bin/env node
/*
 * Status van een actualiteitsronde, los van of de workflow technisch groen is.
 *
 * Een groene run zegt alleen dat de stappen zijn uitgevoerd. Deze module zegt of de ronde ook
 * inhoudelijk compleet is. Aanleiding: de rondes van 14 en 19 oktober 2026 liepen groen, terwijl
 * de beoordeling de volledige brontekst niet kon ophalen en niets kon opnemen.
 *
 * Statussen (in volgorde van een ronde):
 *   scan_geslaagd           de scan is gelopen; er is niets (of nog niets) beoordeeld
 *   broncontrole_onvolledig de beoordeling is gelopen, maar niet alle bronnen zijn volledig gelezen
 *   beoordeling_volledig    beoordeling klaar, alle bronnen volledig gelezen, geen concept-PR nodig
 *   wacht_op_beslissing     beoordeling volledig, concept-PR of beslispunt wacht op Roberto
 *   gepubliceerd            gemerged en live bevestigd (gezet door publicatiecontrole.yml)
 *   mislukt                 de scan of de beoordeling is zelf mislukt
 *   publicatie_niet_bevestigd  gemerged, maar de deployment of de live controle is niet bevestigd (publicatiecontrole.yml)
 *
 * Een ronde is 'rood' (de run faalt) bij broncontrole_onvolledig en mislukt, zodat het dezelfde dag opvalt.
 *
 * Invoer via omgeving (alle optioneel):
 *   BANK                legal | health (bepaalt het vereiste leesniveau: legal = volledige tekst, health = abstract)
 *   UITKOMST            NOTHING_NEW | CANDIDATES | PARTIAL | FAILED
 *   CLAUDE              success | failure | skipped | leeg
 *   SCAN                map met bronnen/index.json en broncontrole.json (standaard .scan-actualiteit)
 *   PR_URL              concept-PR van deze run
 *   WACHT_AANTAL        aantal open PR's met label te-reviewen
 *   DENIALS             aantal geweigerde commando's van de beoordeling (alleen ter informatie)
 *   NIEUWE_IDS          optioneel, komma-gescheiden ECLI's/PMID's die de beoordeling in src/ heeft toegevoegd;
 *                       zonder deze variabele leest het script ze uit `git diff HEAD -- src`
 * Uitvoer: GITHUB_OUTPUT (status, label, vervolgstap, rood, redenen, nieuwe_ids), <SCAN>/status.json en een stapsamenvatting.
 *
 * broncontrole.json (geschreven door de beoordeling, zie opdracht.md):
 *   { "items": [ { "id": "ECLI:NL:...", "niveau": "volledig" | "abstract" | "geen", "uitkomst": "OPGENOMEN"|"KANDIDAAT"|"AFGEWEZEN_NA_LEZING"|"CONFLICT" } ] }
 */
import { existsSync, readFileSync, writeFileSync, appendFileSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

export const LABELS = {
  scan_geslaagd: "Scan geslaagd",
  broncontrole_onvolledig: "Broncontrole onvolledig",
  beoordeling_volledig: "Beoordeling volledig afgerond",
  wacht_op_beslissing: "Wacht op menselijke beslissing",
  gepubliceerd: "Gepubliceerd en live bevestigd",
  publicatie_niet_bevestigd: "Publicatie niet bevestigd",
  mislukt: "Ronde mislukt",
};

const ID_RE = /ECLI:NL:[A-Z0-9]+:\d{4}:[A-Z0-9]+|CELEX:\d[0-9A-Z]+|PMID[ :]?\d{5,9}/g;

function lees(pad) {
  if (!pad || !existsSync(pad)) return null;
  try {
    return JSON.parse(readFileSync(pad, "utf8"));
  } catch {
    return { _ongeldig: true };
  }
}

/** Welke bronnen ontbreken of zijn niet op het vereiste niveau gelezen? */
export function beoordeelBroncontrole({ bank, index, broncontrole, nieuweIds = [], signalen = true }) {
  const vereist = bank === "health" ? ["abstract", "volledig"] : ["volledig"];
  const redenen = [];
  const ontbrekend = [];
  if (!signalen) return { redenen, ontbrekend };

  const bronnen = new Map(((index && index.bronnen) || []).map((b) => [normaliseer(b.id), b]));
  if (!index) {
    redenen.push("de bronnen zijn niet vooraf opgehaald (geen bronnen/index.json)");
  } else if (index._ongeldig) {
    redenen.push("bronnen/index.json is onleesbaar");
  } else {
    if (index.mislukt > 0 || index.overgeslagen_wegens_limiet > 0) {
      const namen = [...(index.bronnen || []).filter((b) => b.status !== "gelezen").map((b) => b.id), ...(index.overgeslagen_ids || [])];
      ontbrekend.push(...namen);
      redenen.push(
        `${index.mislukt + (index.overgeslagen_wegens_limiet || 0)} van ${index.totaal + (index.overgeslagen_wegens_limiet || 0)} bronnen niet opgehaald${namen.length ? ` (${namen.join(", ")})` : ""}`,
      );
    }
  }

  if (!broncontrole) {
    redenen.push("de beoordeling heeft geen broncontrole.json geschreven");
  } else if (broncontrole._ongeldig || !Array.isArray(broncontrole.items)) {
    redenen.push("broncontrole.json is onleesbaar of mist 'items'");
  } else {
    const perId = new Map(broncontrole.items.map((i) => [normaliseer(i.id), i]));
    for (const item of broncontrole.items) {
      if (["OPGENOMEN", "KANDIDAAT", "AFGEWEZEN_NA_LEZING", "CONFLICT"].includes(item.uitkomst)) {
        if (!vereist.includes(item.niveau)) {
          ontbrekend.push(item.id);
          redenen.push(`${item.id}: bron niet op het vereiste niveau gelezen (${item.niveau || "onbekend"})`);
        } else if (index && !index._ongeldig && !bronnen.get(normaliseer(item.id))?.status?.startsWith("gelezen")) {
          ontbrekend.push(item.id);
          redenen.push(`${item.id}: als gelezen gemeld, maar er is geen lokale bron opgehaald`);
        }
      }
    }
    // Alles wat de beoordeling in src/ heeft toegevoegd moet in broncontrole staan met een gelezen bron.
    for (const id of nieuweIds) {
      const gemeld = perId.get(normaliseer(id));
      if (!gemeld || !vereist.includes(gemeld.niveau)) {
        ontbrekend.push(id);
        redenen.push(`${id}: toegevoegd in src/ zonder volledig gelezen bron in broncontrole.json`);
      }
    }
  }
  return { redenen: [...new Set(redenen)], ontbrekend: [...new Set(ontbrekend)] };
}

function normaliseer(id) {
  return String(id || "").replace(/^PMID[ :]?/i, "PMID").replace(/\s+/g, "").toUpperCase();
}

export function bepaalStatus(invoer) {
  const {
    bank = "legal", uitkomst = "", claude = "", prUrl = "", wachtAantal = 0, denials = 0,
    index = null, broncontrole = null, nieuweIds = [], alleenScan = false, sleutelOntbreekt = false,
  } = invoer;

  if (!["NOTHING_NEW", "CANDIDATES"].includes(uitkomst)) {
    return maak("mislukt", {
      redenen: [uitkomst === "PARTIAL" ? "de scan is onvolledig (een bron was niet bereikbaar)" : "de scan is mislukt"],
      vervolgstap: "Open de run, bekijk de stap Scan en start de workflow opnieuw (Actions, Actualiteitsronde, Run workflow). Het scanvenster loopt vanaf de laatste geslaagde geplande ronde.",
      prUrl,
    });
  }
  if (uitkomst === "NOTHING_NEW") {
    return maak("scan_geslaagd", { redenen: ["geen nieuwe signalen"], vervolgstap: wachtAantal > 0 ? `Geen nieuwe signalen. Er ${wachtAantal === 1 ? "wacht 1 PR" : `wachten ${wachtAantal} PR's`} nog op review (label te-reviewen).` : "Geen actie nodig.", prUrl, wachtAantal });
  }
  if (claude === "failure") {
    return maak("mislukt", {
      redenen: ["de beoordeling is niet afgerond (budget, beurten of fout)"],
      vervolgstap: "Controleer het API-tegoed en de bestedingslimiet, en start de workflow opnieuw (docs/actualiteitstoets.md, 'Als de automatisering niet werkt').",
      prUrl,
    });
  }
  if (claude === "skipped" || claude === "" || alleenScan) {
    return maak("scan_geslaagd", {
      redenen: [alleenScan ? "alleen scan gevraagd" : sleutelOntbreekt ? "geen API-sleutel" : "de beoordeling is niet gestart"],
      vervolgstap: "De signalen zijn gevonden maar niet beoordeeld. Start de workflow zonder 'alleen scan', of doe een handmatige ronde (docs/actualiteitstoets.md).",
      prUrl,
    });
  }

  const { redenen, ontbrekend } = beoordeelBroncontrole({ bank, index, broncontrole, nieuweIds, signalen: true });
  if (redenen.length) {
    return maak("broncontrole_onvolledig", {
      redenen,
      ontbrekend,
      vervolgstap:
        `Niet publiceren op basis van deze ronde. Lees de ontbrekende bronnen zelf (${ontbrekend.length ? ontbrekend.join(", ") : "zie de redenen"}) of start de beoordeling opnieuw` +
        (prUrl ? `. Concept-PR (niet mergen voordat de broncontrole is afgerond): ${prUrl}` : "."),
      prUrl,
      denials,
    });
  }
  // Een CONFLICT tussen bronnen beslist altijd een mens; de automatisering leest de volledige teksten van beide kanten niet.
  const conflicten = ((broncontrole && broncontrole.items) || []).filter((i) => i.uitkomst === "CONFLICT").map((i) => i.id);
  if (prUrl || wachtAantal > 0 || conflicten.length) {
    return maak("wacht_op_beslissing", {
      redenen: [
        prUrl ? "concept-PR met rapport en eventuele records wacht op review" : "er wacht een PR op review",
        ...(conflicten.length ? [`CONFLICT tussen bronnen: ${conflicten.join(", ")}; de beslissing is voor Roberto en de volledige teksten van beide kanten zijn door de automatisering niet gelezen`] : []),
      ],
      vervolgstap: prUrl
        ? `Lees het rapport en de records in de concept-PR en merge na akkoord: ${prUrl}.${conflicten.length ? ` Beslispunt CONFLICT (${conflicten.join(", ")}): lees beide bronnen volledig voordat u beslist.` : ""} De publicatiecontrole meldt daarna of het live staat.`
        : `Er wachten ${wachtAantal} PR's met label te-reviewen.${conflicten.length ? ` Beslispunt CONFLICT: ${conflicten.join(", ")}.` : ""}`,
      prUrl,
      wachtAantal,
      denials,
    });
  }
  return maak("beoordeling_volledig", { redenen: ["alle bronnen volledig gelezen, geen wijziging nodig"], vervolgstap: "Geen actie nodig.", prUrl, denials });
}

function maak(status, extra) {
  return {
    status,
    label: LABELS[status],
    rood: status === "broncontrole_onvolledig" || status === "mislukt",
    redenen: extra.redenen || [],
    ontbrekend: extra.ontbrekend || [],
    vervolgstap: extra.vervolgstap || "",
    prUrl: extra.prUrl || "",
    denials: extra.denials || 0,
  };
}

/** ECLI's en PMID's die de beoordeling in src/ heeft toegevoegd (uit `git diff HEAD -- src`, alleen + regels). */
export function nieuweIdsUitDiff(uitvoerDiff) {
  const ids = new Set();
  for (const regel of uitvoerDiff.split("\n")) {
    if (!regel.startsWith("+") || regel.startsWith("+++")) continue;
    // Alleen het eigen identificatieveld van een record (begin van de regel), niet een ECLI in lopende tekst.
    const veld = regel.match(/^\+\s*(ecli|pmid)\s*:\s*["']([^"']+)["']/i);
    if (!veld) continue;
    if (veld[1].toLowerCase() === "pmid") ids.add(`PMID${veld[2].trim()}`);
    else for (const m of veld[2].matchAll(ID_RE)) ids.add(m[0]);
  }
  return [...ids];
}

function uitEnv(env) {
  const scan = env.SCAN || ".scan-actualiteit";
  // Is NIEUWE_IDS gezet (ook leeg), dan geldt dat; de tweede aanroep na het committen van de concept-PR ziet geen diff meer.
  let nieuweIds = env.NIEUWE_IDS !== undefined ? env.NIEUWE_IDS.split(",").map((x) => x.trim()).filter(Boolean) : null;
  if (!nieuweIds) {
    try {
      nieuweIds = nieuweIdsUitDiff(execFileSync("git", ["diff", "HEAD", "-U0", "--", "src"], { encoding: "utf8", maxBuffer: 20_000_000 }));
    } catch {
      nieuweIds = [];
    }
  }
  return {
    bank: env.BANK === "health" ? "health" : "legal",
    uitkomst: env.UITKOMST || "",
    claude: env.CLAUDE || "",
    prUrl: env.PR_URL || "",
    wachtAantal: Number(env.WACHT_AANTAL || 0),
    denials: Number(env.DENIALS || 0),
    alleenScan: env.ALLEEN_SCAN === "true",
    sleutelOntbreekt: env.SLEUTEL_ONTBREEKT === "true",
    index: lees(join(scan, "bronnen", "index.json")),
    broncontrole: lees(join(scan, "broncontrole.json")),
    nieuweIds,
    scan,
  };
}

export function samenvatting(r) {
  const regels = [`**Status: ${r.label}**`, ""];
  if (r.redenen.length) regels.push(...r.redenen.map((x) => `- ${x}`), "");
  if (r.denials > 0) regels.push(`De beoordeling kreeg ${r.denials} geweigerde commando's; zie de run.`, "");
  regels.push(`**Vervolgstap:** ${r.vervolgstap}`);
  return regels.join("\n");
}

function main() {
  const invoer = uitEnv(process.env);
  const r = bepaalStatus(invoer);
  mkdirSync(invoer.scan, { recursive: true });
  writeFileSync(join(invoer.scan, "status.json"), JSON.stringify(r, null, 1));
  const tekst = samenvatting(r);
  console.log(tekst);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `\n${tekst}\n`);
  if (process.env.GITHUB_OUTPUT) {
    const enkel = (s) => String(s).replace(/\r?\n/g, " ");
    appendFileSync(
      process.env.GITHUB_OUTPUT,
      `status=${r.status}\nlabel=${r.label}\nrood=${r.rood}\nvervolgstap=${enkel(r.vervolgstap)}\nredenen=${enkel(r.redenen.join("; "))}\nnieuwe_ids=${invoer.nieuweIds.join(",")}\n`,
    );
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
