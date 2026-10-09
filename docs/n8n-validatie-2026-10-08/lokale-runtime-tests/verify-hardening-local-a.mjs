/**
 * Lokale hardening-rooktest (geen productie, geen externe berichten).
 * Start de echte backend-servers in NODE_ENV=production op lokale poorten en test
 * de negatieve paden: opstartguard, approval-hash, 409, notificatiestatus,
 * zelfgoedkeuring, consent en synthetische opruiming.
 *
 *   npm run build && npm run test:hardening-local
 */
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
const R = fileURLToPath(new URL("..", import.meta.url)).replace(/\/$/, "");
const U = (n) => `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const results = [];
const rec = (id, name, ok, detail = "") => { results.push({ id, name, ok, detail }); console.log(`${ok ? "PASS" : "FAIL"} ${id} ${name} ${detail}`); };

// ---- L1: opstartguard (productie zonder config weigert) ----
for (const [app, port] of [["clientflow", 18781], ["commerceflow", 18782], ["schedulerflow", 18783]]) {
  const r = spawnSync("node", [`${R}/apps/${app}/server.mjs`], { env: { PATH: process.env.PATH, NODE_ENV: "production", PORT: String(port) }, timeout: 8000, encoding: "utf8" });
  const out = (r.stderr || "") + (r.stdout || "");
  rec("L1-" + app, `${app}: productiestart zonder configuratie wordt geweigerd`, r.status !== 0 && /startup_configuration_missing/.test(out), (out.match(/startup_configuration_missing:\w+/) || [""])[0]);
}

// ---- helpers ----
async function start(app, port, env) {
  const p = spawn("node", [`${R}/apps/${app}/server.mjs`], { env: { PATH: process.env.PATH, NODE_ENV: "production", PORT: String(port), ...env }, stdio: ["ignore", "pipe", "pipe"] });
  for (let i = 0; i < 50; i++) { try { const r = await fetch(`http://127.0.0.1:${port}/healthz`); if (r.ok) return p; } catch {} await new Promise(r => setTimeout(r, 200)); }
  p.kill(); throw new Error("server start mislukt " + app);
}
const call = async (port, method, path, body) => { const r = await fetch(`http://127.0.0.1:${port}${path}`, { method, headers: { "content-type": "application/json" }, body: body === undefined ? undefined : JSON.stringify(body) }); let j = null; try { j = await r.json(); } catch {} return { s: r.status, b: j }; };

// ---- ClientFlow ----
const SYS = U(2), REV = U(3), PORT = 18788;
const cf = await start("clientflow", PORT, { CLIENTFLOW_TENANT_ID: U(1), CLIENTFLOW_SYSTEM_ACTOR_ID: SYS, CLIENTFLOW_DEMO_REVIEWER_ID: REV });
try {
  let r = await call(PORT, "POST", "/leads", { externalId: "synthetic_local_001", body: "Ik wil beginnen met krachttraining", source: "reza_lead_desk_synthetic", consent: { marketingOptIn: true } });
  const lead = r.b; rec("L2", "ClientFlow: lead ontvangen (201, qualifying)", r.s === 201 && lead.status === "qualifying", `status=${lead.status}`);
  r = await call(PORT, "POST", `/leads/${lead.id}/qualify`, { goal: "kracht", experienceLevel: "beginner", availability: "morning" });
  rec("L3", "ClientFlow: kwalificatie geeft slotvoorstel", r.s === 200 && r.b.status === "slot_proposed", `status=${r.b.status}`);
  r = await call(PORT, "POST", `/leads/${lead.id}/request-approval`, { requestedBy: SYS });
  const ap = r.b.approval; rec("L4", "ClientFlow: approval aangevraagd met proposalHash en revisie", r.s === 200 && /^[0-9a-f]{64}$/.test(ap?.proposalHash || "") && Number.isInteger(ap?.proposalRevision), `hash=${(ap?.proposalHash || "").slice(0, 8)}… rev=${ap?.proposalRevision}`);
  r = await call(PORT, "GET", `/approvals/${ap.id}`);
  rec("L5", "ClientFlow: GET /approvals/:id geeft autoritatieve status", r.s === 200 && r.b.status === "pending" && r.b.notificationStatus !== undefined, `status=${r.b.status} notif=${r.b.notificationStatus}`);
  r = await call(PORT, "POST", `/approvals/${ap.id}/notification`, { status: "failed", error: "cockpit onbereikbaar" });
  const a1 = r.b?.notificationAttempts;
  r = await call(PORT, "POST", `/approvals/${ap.id}/notification`, { status: "sent" });
  rec("L6", "ClientFlow: notificatiestatus duurzaam bijgehouden (failed -> sent, teller loopt op)", r.s === 200 && r.b.notificationStatus === "sent" && r.b.notificationAttempts === a1 + 1 && a1 === 1, `attempts ${a1} -> ${r.b?.notificationAttempts}`);
  r = await call(PORT, "POST", `/approvals/${ap.id}/notification`, { status: "bogus" });
  rec("L7", "ClientFlow: ongeldige notificatiestatus geweigerd (400)", r.s === 400, `s=${r.s}`);
  r = await call(PORT, "POST", `/approvals/${ap.id}`, { decision: "approved", reviewer: SYS });
  rec("L8", "ClientFlow: zelfgoedkeuring geblokkeerd (403)", r.s === 403 && r.b.error === "self_approval_forbidden", `s=${r.s} ${r.b?.error}`);
  r = await call(PORT, "POST", `/approvals/${ap.id}`, { decision: "approved", reviewer: REV });
  rec("L9", "ClientFlow: beslissing door bevoegde reviewer", r.s === 200, `s=${r.s}`);
  r = await call(PORT, "POST", `/approvals/${ap.id}`, { decision: "rejected", reviewer: REV, reason: "tweede poging" });
  rec("L10", "ClientFlow: tweede beslissing geeft 409 approval_already_decided", r.s === 409 && r.b.error === "approval_already_decided", `s=${r.s} ${r.b?.error}`);
  r = await call(PORT, "GET", `/approvals/${ap.id}`);
  rec("L11", "ClientFlow: status na beslissing is 'approved'", r.s === 200 && r.b.status === "approved", `status=${r.b.status}`);
  r = await call(PORT, "POST", "/leads", { externalId: "synthetic_local_001", body: "Ik wil beginnen met krachttraining", source: "reza_lead_desk_synthetic", consent: { marketingOptIn: true } });
  rec("L16", "ClientFlow: dubbele aanlevering (zelfde externalId) geeft dezelfde lead (idempotent)", r.b?.id === lead.id, `zelfde id=${r.b?.id === lead.id}`);
  const before = (await call(PORT, "GET", `/leads/${lead.id}`)).b?.status;
  r = await call(PORT, "POST", `/leads/${lead.id}/qualify`, { goal: "x", experienceLevel: "beginner", availability: "morning" });
  const g = await call(PORT, "GET", `/leads/${lead.id}`);
  rec("L17", "ClientFlow: statusregressie na beslissing geweigerd (qualify op afgehandelde lead)", r.s >= 400 && g.b?.status === before, `s=${r.s} status ${before} -> ${g.b?.status}`);
  r = await call(PORT, "DELETE", `/leads/${lead.id}/synthetic`, { approvalId: ap.id });
  rec("L12", "ClientFlow: synthetische opruiming complete=true", r.s === 200 && r.b.complete === true, `s=${r.s} complete=${r.b?.complete}`);
  r = await call(PORT, "GET", `/leads/${lead.id}`);
  rec("L13", "ClientFlow: lead na opruiming verdwenen", r.s === 404 || r.s === 422, `s=${r.s}`);
  // normale (niet-synthetische) lead mag niet worden opgeruimd
  r = await call(PORT, "POST", "/leads", { externalId: "echt_local_001", body: "Ik wil een proefles", consent: { marketingOptIn: true } });
  const real = r.b; r = await call(PORT, "DELETE", `/leads/${real.id}/synthetic`, { approvalId: "x" });
  rec("L14", "ClientFlow: echte lead kan niet via de opruimroute worden verwijderd (403/409)", r.s === 403 || r.s === 409, `s=${r.s} ${r.b?.error}`);
  // consent zonder expliciete waarde
  r = await call(PORT, "POST", "/leads", { externalId: "consent_local_001", body: "geen consent veld" });
  rec("L15", "ClientFlow-backend: ontbrekende consent wordt NIET als opt-in behandeld (blocked_consent)", r.s === 201 && r.b?.status === "blocked_consent", `status=${r.b?.status}`);
} finally { cf.kill(); }

// ---- L18: notificatiestatus en approval overleven een herstart (volume-snapshot) ----
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
{
  const dir = mkdtempSync(join(tmpdir(), "reza-state-"));
  const P2 = 18791, env = { CLIENTFLOW_TENANT_ID: U(1), CLIENTFLOW_SYSTEM_ACTOR_ID: SYS, CLIENTFLOW_DEMO_REVIEWER_ID: REV, STATE_DIR: dir };
  let p = await start("clientflow", P2, env), aid, hash;
  try {
    let r = await call(P2, "POST", "/leads", { externalId: "synthetic_restart_001", body: "herstarttest", source: "reza_lead_desk_synthetic", consent: { marketingOptIn: true } });
    const id = r.b.id;
    await call(P2, "POST", `/leads/${id}/qualify`, { goal: "kracht", experienceLevel: "beginner", availability: "morning" });
    r = await call(P2, "POST", `/leads/${id}/request-approval`, { requestedBy: SYS });
    aid = r.b.approval.id; hash = r.b.approval.proposalHash;
    await call(P2, "POST", `/approvals/${aid}/notification`, { status: "failed", error: "cockpit uit" });
  } finally { p.kill(); }
  await new Promise((res) => setTimeout(res, 500));
  p = await start("clientflow", P2, env);
  try {
    let r = await call(P2, "GET", `/approvals/${aid}`);
    rec("L18", "ClientFlow: approval, hash en notificatiestatus 'failed' overleven een herstart", r.s === 200 && r.b.status === "pending" && r.b.notificationStatus === "failed" && r.b.notificationAttempts === 1 && r.b.proposalHash === hash, `s=${r.s} status=${r.b?.status} notif=${r.b?.notificationStatus} attempts=${r.b?.notificationAttempts}`);
    r = await call(P2, "POST", `/approvals/${aid}/notification`, { status: "sent" });
    rec("L19", "ClientFlow: na herstart telt een nieuwe poging door (attempts 2, geen dubbele approval)", r.s === 200 && r.b.notificationAttempts === 2 && r.b.notificationStatus === "sent", `attempts=${r.b?.notificationAttempts}`);
  } finally { p.kill(); rmSync(dir, { recursive: true, force: true }); }
}

console.log(`\n${results.filter(x => x.ok).length}/${results.length} geslaagd`);
process.exit(results.every((x) => x.ok) ? 0 : 1);
