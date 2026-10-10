// node --test tools/warehouse.test.mjs   (optioneel: REZA_AI_SOLUTIONS_PATH=<pad> draait ook de echte brug)
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const pack = JSON.parse(readFileSync(resolve(here, "../fixtures/warehouse.json"), "utf8"));
const ENGINE = new Set(["DRAFT", "AWAITING_APPROVAL", "APPROVED", "SENDING", "SENT", "OUTCOME_UNKNOWN", "PARTIALLY_RECEIVED", "RECEIVED", "REJECTED", "CANCELLED"]);
const KINDS = new Set(["purchase_order_approval", "count_review", "substitution_authorization"]);

test("alle PO-statussen en de statusstroom gebruiken de woorden van de echte engine", () => {
  for (const po of pack.pos) assert.ok(ENGINE.has(po.status) && pack.poLabel[po.status], `${po.id}: ${po.status}`);
  for (const s of pack.poFlow) assert.ok(ENGINE.has(s) && pack.poLabel[s]);
  for (const dec of Object.values(pack.decisions)) for (const c of dec.choices) {
    const to = c.effects?.po?.[1];
    if (to) assert.ok(ENGINE.has(to), `${c.id} → ${to}`);
  }
});

test("goedkeuren en verzenden zijn gescheiden: goedkeuren maakt de order nooit meteen SENT", () => {
  const approve = pack.decisions.w1.choices.find((c) => c.id === "approve");
  assert.equal(approve.effects.po[1], "APPROVED");
  assert.ok(approve.steps.some((s) => /aparte stap/.test(s.label)));
});

test("beslispunten met een brugsoort zijn gestempeld door de brug (wf-id, geldige soort, vingerafdruk)", () => {
  const stamped = Object.entries(pack.decisions).filter(([, d]) => d.approval?.kind);
  assert.ok(stamped.length >= 2);
  for (const [id, d] of stamped) {
    assert.match(d.approval.id, /^wf-[0-9a-f]{8}$/, id);
    assert.ok(KINDS.has(d.approval.kind), id);
    assert.match(d.version.fp, /^[0-9a-f]{6}…[0-9a-f]{4}$/, id);
    assert.match(d.approval.source, /WarehouseFlow-brug/);
  }
});

test("de teksten noemen geen personen", () => {
  assert.doesNotMatch(readFileSync(resolve(here, "../fixtures/warehouse.json"), "utf8"), /oscar/i);
  assert.doesNotMatch(readFileSync(resolve(here, "../README.md"), "utf8"), /oscar/i);
});

test("met de echte brug: seed-script slaagt en bewijst de gedragsregels", { skip: !process.env.REZA_AI_SOLUTIONS_PATH }, () => {
  const r = spawnSync(process.execPath, [resolve(here, "seed-warehouse-bridge.mjs"), process.env.REZA_AI_SOLUTIONS_PATH], { encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /stale_revision, fingerprint_mismatch/);
});
