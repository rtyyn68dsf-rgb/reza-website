#!/usr/bin/env node
/*
 * Schrijft de lijst met PR's die op review wachten (label te-reviewen) voor
 * meld-telegram.mjs, tab-gescheiden: titel, PR-link, preview-link, controlepunten.
 *
 * De repositories zijn privé: een PR-link geeft buiten een ingelogde GitHub-sessie
 * een 404, ook in de browser van Telegram. De Vercel-preview is wel zonder login te
 * openen, dus die is de leeslink; de PR-link blijft de plek voor het akkoord.
 *
 * Faalt nooit hard: zonder preview of zonder gh blijft de melding gewoon werken.
 *
 * Omgeving:
 *   NAAM              legal | health (bepaalt de pagina op de preview)
 *   WACHT_BESTAND     doelbestand
 *   PR_URL            PR van deze run; op de preview daarvan wordt maximaal vijf minuten gewacht
 */
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const WACHT_MS = 5 * 60 * 1000;
const POLL_MS = 15 * 1000;
const MAX_PUNTEN = 2;
const MAX_LENGTE_PUNT = 140;

const OVERZICHT = {
  legal: { blog: "/blog", ronde: "/jurisprudentiebank" },
  health: { blog: "/nl/blog", ronde: "/nl/onderzoeken" },
};

/** Pagina op de preview: het artikel zelf als de PR-tekst de slug noemt, anders het overzicht. */
export function previewPad({ naam, titel, body }) {
  const pad = OVERZICHT[naam] || OVERZICHT.legal;
  if (/^blog/i.test(titel)) {
    const slug = /slug:\s*`?([a-z0-9-]+)/i.exec(body || "")?.[1];
    return slug ? `${pad.blog}/${slug}` : pad.blog;
  }
  return /^actualiteitsronde/i.test(titel) ? pad.ronde : "/";
}

/** De regels uit de PR-tekst die om een beslissing of controle vragen, zonder de ruwe scan. */
export function controlepunten(body) {
  return (body || "")
    .split("<details>")[0]
    .split("\n")
    .map((regel) => regel.trim())
    .filter((regel) => /^(⚠️|controleer|kies|los hiervan)/i.test(regel))
    .map((regel) => regel.replace(/^⚠️\s*/, "").replace(/[\t\r]/g, " "))
    .map((regel) => (regel.length > MAX_LENGTE_PUNT ? `${regel.slice(0, MAX_LENGTE_PUNT - 1)}…` : regel))
    .slice(0, MAX_PUNTEN);
}

function gh(...args) {
  return execFileSync("gh", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
}

function previewVan(sha) {
  const id = gh("api", `repos/{owner}/{repo}/deployments?sha=${sha}&per_page=5`, "--jq", '[.[] | select(.environment | test("preview"; "i"))][0].id // empty');
  if (!id) return "";
  const [state, url] = gh("api", `repos/{owner}/{repo}/deployments/${id}/statuses`, "--jq", '.[0] | [.state, .environment_url] | @tsv').split("\t");
  return state === "success" ? url || "" : "";
}

async function wachtOpPreview(sha, moetWachten) {
  const einde = Date.now() + (moetWachten ? WACHT_MS : 0);
  for (;;) {
    let url = "";
    try {
      url = previewVan(sha);
    } catch {
      // Geen preview is geen reden om de melding te laten vallen.
    }
    if (url || Date.now() >= einde) return url;
    await new Promise((klaar) => setTimeout(klaar, POLL_MS));
  }
}

async function main() {
  const doel = process.env.WACHT_BESTAND;
  const naam = process.env.NAAM || "";
  let prs = [];
  try {
    prs = JSON.parse(gh("pr", "list", "--state", "open", "--label", "te-reviewen", "--json", "title,url,body,headRefOid"));
  } catch {
    prs = [];
  }
  const regels = [];
  for (const pr of prs) {
    const basis = await wachtOpPreview(pr.headRefOid, pr.url === process.env.PR_URL);
    const preview = basis ? `${basis}${previewPad({ naam, titel: pr.title, body: pr.body })}` : "";
    regels.push([pr.title, pr.url, preview, controlepunten(pr.body).join(" | ")].join("\t"));
  }
  writeFileSync(doel, regels.length ? `${regels.join("\n")}\n` : "");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((fout) => {
    console.log(`::warning::Wachtlijst niet opgebouwd: ${String(fout?.message || fout).slice(0, 200)}`);
    if (process.env.WACHT_BESTAND) writeFileSync(process.env.WACHT_BESTAND, "");
  });
}
