#!/usr/bin/env node
/*
 * Korte melding van de actualiteitstoets (of de maandblog) naar Roberto via het
 * n8n-webhook "REZA Rolberichten": urgent direct op Telegram, altijd een
 * vastlegging per e-mail. Zie docs/actualiteitstoets.md.
 *
 * Wordt aangeroepen als laatste stap van .github/workflows/actualiteit.yml en
 * blog.yml. Faalt nooit hard: een mislukte melding mag een ronde niet rood
 * kleuren en geen ronde laten vallen. Zonder GitHub-geheim REZA_ROLBERICHT_KEY
 * wordt er niets verstuurd en staat er een waarschuwing in de run.
 *
 * Omgeving:
 *   SOORT             actualiteit | blog
 *   NAAM              legal | health
 *   UITKOMST          (actualiteit) NOTHING_NEW | CANDIDATES | PARTIAL | FAILED
 *   CLAUDE            uitkomst van de beoordelings- of schrijfstap (success | failure | skipped | leeg)
 *   STATUS, STATUS_LABEL, VERVOLGSTAP   rondestatus uit ronde-status.mjs (alleen actualiteit; zonder STATUS geldt het oude gedrag)
 *   PR_URL            concept-PR van deze run, indien er een is
 *   RUN_URL           link naar de run
 *   RUN_ID, RUN_ATTEMPT   voor de notice_key (dedupe in n8n)
 *   WACHT_BESTAND     tab-gescheiden bestand "titel<TAB>url" met open PR's met label te-reviewen
 *   REZA_ROLBERICHT_KEY   header-sleutel van het webhook (GitHub-geheim, nooit in Git)
 *   REZA_ROLBERICHT_URL   optioneel, standaard het productie-webhook
 * Argument --dry-run: print de payload en verstuur niets.
 */
import { existsSync, readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { LABELS } from "./ronde-status.mjs";

const PROBLEEM_STATUSSEN = new Set(["broncontrole_onvolledig", "mislukt", "publicatie_niet_bevestigd"]);

export const STANDAARD_URL = "https://n8n-lvxm.srv1964443.hstgr.cloud/webhook/reza-rolbericht";
const MAX_TELEGRAM = 1500; // grens van het webhook
const MAX_ONDERWERP = 150;

export function leesWacht(pad) {
  if (!pad || !existsSync(pad)) return [];
  return readFileSync(pad, "utf8")
    .split("\n")
    .map((regel) => regel.trim())
    .filter(Boolean)
    .map((regel) => {
      const [titel, url] = regel.split("\t");
      return { titel: (titel || "").trim(), url: (url || "").trim() };
    })
    .filter((item) => item.titel && item.url);
}

export function kop({ soort, uitkomst, claude, prUrl, status }) {
  if (soort !== "blog" && status && LABELS[status]) return LABELS[status];
  if (soort === "blog") {
    return prUrl && claude === "success" ? "Blog klaar voor review" : "Blog niet (volledig) gelukt";
  }
  switch (uitkomst) {
    case "NOTHING_NEW":
      return "Niets nieuws";
    case "CANDIDATES":
      if (claude === "failure") return "Signalen gevonden, beoordeling mislukt";
      if (!claude || claude === "skipped") return "Signalen gevonden, niet beoordeeld";
      return "Signalen beoordeeld";
    case "PARTIAL":
      return "Scan onvolledig";
    default:
      return "Ronde mislukt";
  }
}

/** Is er iets mis dat vandaag aandacht vraagt? */
export function isProbleem({ soort, uitkomst, claude, status }) {
  if (soort !== "blog" && status) return PROBLEEM_STATUSSEN.has(status) || claude === "failure";
  if (claude === "failure") return true;
  if (soort === "blog") return false;
  return !["NOTHING_NEW", "CANDIDATES"].includes(uitkomst);
}

export function bouwBericht(invoer) {
  const { soort = "actualiteit", naam = "", datum, prUrl = "", runUrl = "", runId = "0", runAttempt = "1", wacht = [] } = invoer;
  const titel = soort === "blog" ? "MAANDBLOG" : "ACTUALITEITSTOETS";
  const hoofd = kop(invoer);
  const probleem = isProbleem(invoer);
  const regels = [`${titel} ${naam.toUpperCase()} ${datum}`, hoofd];
  if (soort !== "blog" && invoer.status) {
    if (invoer.vervolgstap) regels.push(`Vervolgstap: ${invoer.vervolgstap}`);
  } else if (invoer.claude === "failure") {
    regels.push("De beoordeling is niet gelopen: controleer het API-tegoed en start de workflow opnieuw (docs/actualiteitstoets.md).");
  }
  if (prUrl && !(invoer.vervolgstap || "").includes(prUrl)) regels.push(`Concept-PR: ${prUrl}`);
  if (wacht.length) {
    regels.push("", `Wacht op jou (${wacht.length}):`);
    for (const item of wacht) regels.push(`- ${item.titel}`, `  ${item.url}`);
  } else {
    regels.push("", "Niets wacht op review.");
  }
  if (runUrl) regels.push("", `Run: ${runUrl}`);

  let telegram = regels.join("\n");
  if (telegram.length > MAX_TELEGRAM) telegram = `${telegram.slice(0, MAX_TELEGRAM - 2)}…`;
  const urgent = probleem || Boolean(prUrl) || wacht.length > 0;
  const onderwerp = `${titel} ${naam.toUpperCase()}: ${hoofd}`.slice(0, MAX_ONDERWERP);
  return {
    role: "roberto",
    subject: onderwerp,
    urgent,
    notice_key: `${soort}-${naam}-${runId}-${runAttempt}`.replace(/[^A-Za-z0-9._:-]/g, "-").slice(0, 120),
    telegram_text: telegram,
    email_text: `${regels.join("\n")}\n\nWerkwijze: docs/actualiteitstoets.md in de repository.\n`,
  };
}

function uitEnv(env) {
  return {
    soort: env.SOORT === "blog" ? "blog" : "actualiteit",
    naam: env.NAAM || "",
    datum: new Date().toISOString().slice(0, 10),
    uitkomst: env.UITKOMST || "FAILED",
    claude: env.CLAUDE || "",
    status: env.STATUS || "",
    vervolgstap: env.VERVOLGSTAP || "",
    prUrl: env.PR_URL || "",
    runUrl: env.RUN_URL || "",
    runId: env.RUN_ID || "0",
    runAttempt: env.RUN_ATTEMPT || "1",
    wacht: leesWacht(env.WACHT_BESTAND),
  };
}

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const payload = bouwBericht(uitEnv(process.env));
  if (dryRun) {
    console.log(JSON.stringify(payload, null, 2));
    return;
  }
  const sleutel = process.env.REZA_ROLBERICHT_KEY;
  if (!sleutel) {
    console.log("::warning::REZA_ROLBERICHT_KEY ontbreekt als GitHub-geheim; er is geen Telegram-melding verstuurd.");
    return;
  }
  try {
    const antwoord = await fetch(process.env.REZA_ROLBERICHT_URL || STANDAARD_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-REZA-Key": sleutel },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15000),
    });
    const tekst = await antwoord.text();
    if (!antwoord.ok) {
      console.log(`::warning::Telegram-melding geweigerd (HTTP ${antwoord.status}): ${tekst.slice(0, 200)}`);
      return;
    }
    console.log(`Telegram-melding: HTTP ${antwoord.status} ${tekst.slice(0, 200)}`);
  } catch (fout) {
    console.log(`::warning::Telegram-melding mislukt: ${String(fout?.message || fout).slice(0, 200)}`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((fout) => console.log(`::warning::Telegram-melding mislukt: ${String(fout?.message || fout)}`));
}
