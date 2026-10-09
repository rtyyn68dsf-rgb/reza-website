#!/usr/bin/env node
// Bouwt fixtures/warehouse.json en stempt alle voorstellen met een ECHTE vingerafdruk uit de
// ApprovalGate van reza_ai_solutions (SHA-256 over het canonieke voorstel). Draait lokaal, geen netwerk.
//   node tools/seed-fixtures.mjs <pad/naar/reza_ai_solutions>
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, resolve } from "node:path";
import { warehouse } from "./warehouse.data.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const backend = resolve(process.argv[2] || "../../../../reza_ai_solutions");
const { ApprovalGate, hashApprovalProposal } = await import(pathToFileURL(resolve(backend, "dist/foundation/index.js")).href);
const fx = (n) => resolve(here, `../fixtures/${n}.json`);
const short = (h) => `${h.slice(0, 6)}…${h.slice(-4)}`;
const TENANT = "demo-tenant";

const packs = { health: JSON.parse(readFileSync(fx("health"), "utf8")), service: JSON.parse(readFileSync(fx("service"), "utf8")), commerce: JSON.parse(readFileSync(fx("commerce"), "utf8")), warehouse: structuredClone(warehouse) };
const amended = (dec) => {
  const p = structuredClone(dec.proposal);
  if (dec.amend?.entry) p[dec.amend.index] = dec.amend.entry;
  else if (dec.amend?.slot) p[1] = ["Moment", dec.amend.slot];
  else if (dec.amend?.amount) p[1] = ["Bedrag", dec.amend.amount];
  return p;
};
const value = (packId, id, rev, proposal) => ({ pack: packId, item: id, revision: rev, proposal: Object.fromEntries(proposal) });

let n = 0, proven = 0;
for (const [packId, pack] of Object.entries(packs)) {
  for (const [id, dec] of Object.entries(pack.decisions)) {
    const it = pack.items.find((i) => i.id === id);
    if (!it || (it.state !== "waiting" && it.state !== "stopped")) continue;
    const rev = dec.version?.n ?? 1;
    const gate = new ApprovalGate();
    const req = gate.request(TENANT, `${packId}.${id}`, "high", `agent:${packId}`, { revision: rev, value: value(packId, id, rev, dec.proposal) });
    dec.version = { n: rev, fp: short(req.proposalHash) };
    dec.approval = { id: req.id.slice(0, 8), revision: req.proposalRevision, source: "lokaal, ApprovalGate" };
    if (dec.amend) {
      const nrev = rev + 1;
      dec.amend.fp = short(hashApprovalProposal(value(packId, id, nrev, amended(dec))));
      let blocked = false;
      try { gate.decide(req.id, TENANT, "reviewer:owner", "approved", { revision: nrev, value: value(packId, id, nrev, amended(dec)) }); } catch (e) { blocked = e.message === "approval_proposal_changed"; }
      if (!blocked) throw new Error(`${packId}.${id}: gewijzigd voorstel werd niet geweigerd`);
      proven++;
    }
    const ok = gate.decide(req.id, TENANT, "reviewer:owner", "approved", { revision: rev, value: value(packId, id, rev, dec.proposal) });
    let twice = false; try { gate.decide(req.id, TENANT, "reviewer:owner", "approved", { revision: rev, value: value(packId, id, rev, dec.proposal) }); } catch (e) { twice = e.message === "approval_already_decided"; }
    if (ok.status !== "approved" || !twice) throw new Error(`${packId}.${id}: gate-gedrag onverwacht`);
    n++;
  }
}
for (const [name, pack] of Object.entries(packs)) writeFileSync(fx(name), JSON.stringify(pack, null, 1) + "\n");
console.log(`${n} open voorstellen gestempeld met echte vingerafdruk; ${proven} keer bewezen dat een gewijzigd voorstel wordt geweigerd (approval_proposal_changed); dubbel beslissen geweigerd (approval_already_decided).`);
