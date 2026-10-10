#!/usr/bin/env node
// Stempt de Magazijn-beslispunten met een brugsoort door de ECHTE REZA WarehouseFlow-brug
// (REZA_AI_Solutions/apps/warehouseflow/app.mjs). Draait lokaal, geen netwerk, geen Telegram, geen productie.
//   node tools/seed-warehouse-bridge.mjs <pad/naar/REZA_AI_Solutions>
// Bewijst per beslispunt: aanvraag is idempotent; een nieuwe revisie maakt de oude goedkeuring ongeldig
// (stale_revision); een andere vingerafdruk wordt geweigerd (fingerprint_mismatch); dubbel beslissen is een
// duplicate en een tegengestelde beslissing een conflict; elke auditregel heeft een eigen unieke id.
import { writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, resolve } from "node:path";
import { warehouse } from "./warehouse.data.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const backend = resolve(process.argv[2] || "../../../../REZA_AI_Solutions");
const { createWarehouseFlowApp, canonicalJson } = await import(pathToFileURL(resolve(backend, "apps/warehouseflow/app.mjs")).href);
const REVIEWER = "00000000-0000-4000-8000-0000000000aa";
const short = (h) => `${h.slice(0, 6)}…${h.slice(-4)}`;
const fp = (item, rev, proposal) => createHash("sha256").update(canonicalJson({ pack: "warehouse", item, revision: rev, proposal: Object.fromEntries(proposal) })).digest("hex");
const amended = (dec) => { const p = structuredClone(dec.proposal); if (dec.amend?.entry) p[dec.amend.index] = dec.amend.entry; return p; };
const must = (cond, msg) => { if (!cond) throw new Error(msg); };

const pack = structuredClone(warehouse);
let stamped = 0;
for (const [id, dec] of Object.entries(pack.decisions)) {
  if (!dec.bridge) continue;
  const it = pack.items.find((i) => i.id === id);
  const rev = dec.version?.n ?? 1;
  const hash = fp(id, rev, dec.proposal);
  const request = { ...dec.bridge, revision: rev, fingerprint: hash, summary: it.title };

  const app = createWarehouseFlowApp({ config: {} });
  const first = await app.handle("POST", "/decision-requests", request);
  must(first.status === 202 && first.body.status === "pending", `${id}: aanvraag niet aangenomen`);
  const again = await app.handle("POST", "/decision-requests", request);
  must(again.body.duplicate === true && again.body.approvalId === first.body.approvalId, `${id}: aanvraag niet idempotent`);

  if (dec.amend) {
    const nrev = rev + 1, nhash = fp(id, nrev, amended(dec));
    const proof = createWarehouseFlowApp({ config: {} });
    const old = await proof.handle("POST", "/decision-requests", request);
    await proof.handle("POST", "/decision-requests", { ...request, revision: nrev, fingerprint: nhash });
    const stale = await proof.handle("POST", `/approvals/${old.body.approvalId}`, { decision: "approved", reviewer: REVIEWER });
    must(stale.status === 409 && stale.body.error === "stale_revision", `${id}: oude revisie niet ongeldig`);
    dec.amend.fp = short(nhash);
  }
  const wrong = await app.handle("POST", `/approvals/${first.body.approvalId}`, { decision: "approved", reviewer: REVIEWER, fingerprint: "f".repeat(64) });
  must(wrong.body.error === "fingerprint_mismatch", `${id}: verkeerde vingerafdruk niet geweigerd`);
  const ok = await app.handle("POST", `/approvals/${first.body.approvalId}`, { decision: "approved", reviewer: REVIEWER, fingerprint: hash });
  const dup = await app.handle("POST", `/approvals/${first.body.approvalId}`, { decision: "approved", reviewer: REVIEWER });
  const flip = await app.handle("POST", `/approvals/${first.body.approvalId}`, { decision: "rejected", reviewer: REVIEWER, reason: "toch niet" });
  must(ok.body.status === "approved" && dup.body.duplicate === true && flip.body.error === "already_decided", `${id}: beslisgedrag onverwacht`);
  const ids = (await app.handle("GET", "/audit")).body.entries.map((e) => e.auditId);
  must(new Set(ids).size === ids.length, `${id}: auditId's niet uniek`);

  dec.version = { n: rev, fp: short(hash) };
  dec.approval = { id: first.body.approvalId.slice(0, 11), kind: dec.bridge.kind, revision: rev, source: "WarehouseFlow-brug, lokaal" };
  delete dec.bridge.sourceRef;
  stamped++;
}
writeFileSync(resolve(here, "../fixtures/warehouse.json"), JSON.stringify(pack, null, 1) + "\n");
console.log(`${stamped} Magazijn-beslispunten gestempeld door de echte WarehouseFlow-brug; idempotent, stale_revision, fingerprint_mismatch, duplicate/already_decided en unieke auditId's bewezen.`);
