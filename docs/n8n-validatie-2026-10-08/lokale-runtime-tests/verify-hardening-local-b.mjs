/**
 * Lokale hardening-rooktest (geen productie, geen externe berichten).
 * Start de echte backend-servers in NODE_ENV=production op lokale poorten en test
 * de negatieve paden: opstartguard, approval-hash, 409, notificatiestatus,
 * zelfgoedkeuring, consent en synthetische opruiming.
 *
 *   npm run build && npm run test:hardening-local
 */
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
const R = fileURLToPath(new URL("..", import.meta.url)).replace(/\/$/, "");
const U = (n) => `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const results = [];
const rec = (id, name, ok, detail = "") => { results.push({ id, name, ok, detail }); console.log(`${ok ? "PASS" : "FAIL"} ${id} ${name} ${detail}`); };
async function start(app, port, env) {
  const p = spawn("node", [`${R}/apps/${app}/server.mjs`], { env: { PATH: process.env.PATH, NODE_ENV: "production", PORT: String(port), ...env }, stdio: "ignore" });
  for (let i = 0; i < 50; i++) { try { const r = await fetch(`http://127.0.0.1:${port}/healthz`); if (r.ok) return p; } catch {} await new Promise(r => setTimeout(r, 200)); }
  p.kill(); throw new Error("start mislukt " + app);
}
const call = async (port, method, path, body) => { const r = await fetch(`http://127.0.0.1:${port}${path}`, { method, headers: { "content-type": "application/json" }, body: body === undefined ? undefined : JSON.stringify(body) }); let j = null; try { j = await r.json(); } catch {} return { s: r.status, b: j }; };

// ---- hash/revisie op de gebouwde bibliotheek ----
const lib = await import(`${R}/dist/index.js`);
const T = lib.toTenantId(U(10)), REQ = lib.toUserId(U(11)), REV = lib.toUserId(U(12));
const prop = (v, rev = 1) => ({ value: v, revision: rev });
const base = { action: "booking.confirm", slot: "slot-1" };
const expectThrow = (fn, msg) => { try { fn(); return false; } catch (e) { return e.message === msg; } };
{ const g = new lib.ApprovalGate(); const a = g.request(T, "res-1", "selection", REQ, prop(base));
  rec("H1", "Hash: ongewijzigd voorstel wordt goedgekeurd", (() => { try { g.decide(a.id, T, REV, "approved", prop(base)); return g.get(a.id, T).status === "approved"; } catch { return false; } })()); }
{ const g = new lib.ApprovalGate(); const a = g.request(T, "res-2", "selection", REQ, prop(base));
  rec("H2", "Hash: gewijzigd voorstel geweigerd (approval_proposal_changed)", expectThrow(() => g.decide(a.id, T, REV, "approved", prop({ ...base, slot: "slot-2" })), "approval_proposal_changed") && g.get(a.id, T).status === "pending", "status blijft pending"); }
{ const g = new lib.ApprovalGate(); const a = g.request(T, "res-3", "selection", REQ, prop(base));
  rec("H3", "Hash: ontbrekend voorstel geweigerd", expectThrow(() => g.decide(a.id, T, REV, "approved"), "approval_proposal_changed")); }
{ const g = new lib.ApprovalGate(); const a = g.request(T, "res-4", "selection", REQ, prop(base, 1));
  rec("H4", "Hash: gereviseerd voorstel (zelfde inhoud, hogere revisie) geweigerd", expectThrow(() => g.decide(a.id, T, REV, "approved", prop(base, 2)), "approval_proposal_changed")); }
{ const g = new lib.ApprovalGate(); const a = g.request(T, "res-5", "selection", REQ, prop(base));
  rec("H5", "Zelfgoedkeuring geweigerd", expectThrow(() => g.decide(a.id, T, REQ, "approved", prop(base)), "self_approval_forbidden")); }
{ const g = new lib.ApprovalGate(); const a = g.request(T, "res-6", "selection", REQ, prop(base)); g.decide(a.id, T, REV, "approved", prop(base));
  rec("H6", "Tweede beslissing geweigerd (approval_already_decided)", expectThrow(() => g.decide(a.id, T, REV, "rejected", prop(base)), "approval_already_decided")); }

// ---- CommerceFlow over HTTP ----
const CP = 18789;
const cm = await start("commerceflow", CP, { COMMERCEFLOW_TENANT_ID: "tenant-reza-health", COMMERCEFLOW_SYSTEM_ACTOR_ID: U(21) });
try {
  const consent = { serviceUpdatesOptIn: true, capturedAt: "2030-01-01T10:00:00.000Z" };
  let r = await call(CP, "POST", "/intake", { externalId: "c-nocap", orderReference: "ORD-1001", message: "Waar is mijn bestelling?", consent: { serviceUpdatesOptIn: true } });
  rec("C1", "CommerceFlow: consent zonder capturedAt geweigerd (geen 2xx)", r.s >= 400, `s=${r.s} ${JSON.stringify(r.b).slice(0, 80)}`);
  r = await call(CP, "POST", "/intake", { externalId: "c-nocons", orderReference: "ORD-1001", message: "Waar is mijn bestelling?" });
  rec("C2", "CommerceFlow: ontbrekende consent geweigerd of geblokkeerd", r.s >= 400 || /blocked/.test(JSON.stringify(r.b)), `s=${r.s} status=${r.b?.status}`);
  r = await call(CP, "POST", "/intake", { externalId: "c-ok", orderReference: "ORD-1001", message: "Ik wil ORD-1001 annuleren", consent });
  const cid = r.b?.id; rec("C3", "CommerceFlow: geldige intake bewaart consentCapturedAt van de bron", r.s === 200 && r.b.status === "action_drafted" && r.b.consentCapturedAt === consent.capturedAt, `status=${r.b?.status}`);
  r = await call(CP, "POST", "/intake", { externalId: "c-ok", orderReference: "ORD-1001", message: "Ik wil ORD-1001 annuleren", consent });
  rec("C10", "CommerceFlow: dubbele intake (zelfde externalId) geeft dezelfde case (idempotent)", r.s === 200 && r.b?.id === cid, `zelfde id=${r.b?.id === cid}`);
  r = await call(CP, "POST", `/cases/${cid}/request-approval`, { reviewerId: U(21) });
  const aid = r.b?.approvalId;
  r = await call(CP, "GET", `/approvals/${aid}`);
  rec("C4", "CommerceFlow: GET /approvals/:id geeft status + caseId", r.s === 200 && r.b.status === "pending" && r.b.caseId === cid && /^[0-9a-f]{64}$/.test(r.b.proposalHash || ""), `hash=${(r.b?.proposalHash || "").slice(0, 8)}…`);
  r = await call(CP, "POST", `/approvals/${aid}/notification`, { status: "sent" });
  rec("C5", "CommerceFlow: notificatiestatus sent, attempts=1", r.s === 200 && r.b.notificationStatus === "sent" && r.b.notificationAttempts === 1);
  r = await call(CP, "POST", `/approvals/${aid}`, { decision: "approved", reviewer: U(21) });
  rec("C6", "CommerceFlow: zelfgoedkeuring geblokkeerd (403)", r.s === 403, `s=${r.s}`);
  r = await call(CP, "POST", `/approvals/${aid}`, { decision: "approved", reviewer: U(22) });
  rec("C7", "CommerceFlow: goedkeuring door reviewer voert actie uit", r.s === 200 && r.b.status === "action_executed", `status=${r.b?.status}`);
  r = await call(CP, "POST", `/approvals/${aid}`, { decision: "approved", reviewer: U(22) });
  rec("C8", "CommerceFlow: tweede beslissing geeft 409", r.s === 409 && r.b.error === "approval_already_decided", `s=${r.s}`);
  const rr = await fetch(`http://127.0.0.1:${CP}/cases/${cid}?approvalId=verkeerde-approval`);
  rec("C9", "CommerceFlow: approvalId die niet bij de case hoort geeft 409 approval_case_mismatch", rr.status === 409 && (await rr.json()).error === "approval_case_mismatch", `s=${rr.status}`);
} finally { cm.kill(); }

// ---- SchedulerFlow over HTTP ----
const SP = 18790;
const sc = await start("schedulerflow", SP, { SCHEDULERFLOW_TENANT_ID: U(31), SCHEDULERFLOW_SYSTEM_ACTOR_ID: U(32), SCHEDULERFLOW_DEMO_REVIEWER_ID: U(33) });
try {
  const win = { earliest: new Date(Date.now() + 864e5).toISOString(), latest: new Date(Date.now() + 8 * 864e5).toISOString() };
  let r = await call(SP, "POST", "/intake", { externalId: "s-nocons", serviceType: "intakegesprek", window: win });
  rec("S1", "SchedulerFlow: ontbrekende consent -> blocked_consent", r.s === 200 || r.s === 201 ? r.b.status === "blocked_consent" : false, `s=${r.s} status=${r.b?.status}`);
  r = await call(SP, "POST", "/intake", { externalId: "s-ok", serviceType: "intakegesprek", window: win, consent: { schedulingOptIn: true } });
  const id = r.b?.id; rec("S2", "SchedulerFlow: intake met consent geeft voorstel + wacht op goedkeuring", (r.s === 200 || r.s === 201) && /awaiting|approval|proposed/.test(r.b?.status || ""), `status=${r.b?.status}`);
  const aid = r.b?.pendingApproval?.id;
  const dup = await call(SP, "POST", "/intake", { externalId: "s-ok", serviceType: "intakegesprek", window: win, consent: { schedulingOptIn: true } });
  rec("S7", "SchedulerFlow: dubbele intake (zelfde externalId) geeft dezelfde aanvraag (idempotent)", dup.b?.id === id, `zelfde id=${dup.b?.id === id}`);

  r = await call(SP, "GET", `/approvals/${aid}`);
  rec("S3", "SchedulerFlow: GET /approvals/:id geeft autoritatieve status", r.s === 200 && r.b.status === "pending", `s=${r.s} status=${r.b?.status}`);
  r = await call(SP, "POST", `/approvals/${aid}/notification`, { status: "failed", error: "cockpit uit" });
  rec("S4", "SchedulerFlow: notificatiestatus failed wordt bewaard", r.s === 200 && r.b.notificationStatus === "failed" && r.b.notificationAttempts === 1, `s=${r.s}`);
  r = await call(SP, "POST", `/approvals/${aid}`, { decision: "approved", reviewer: U(32) });
  rec("S5", "SchedulerFlow: zelfgoedkeuring geblokkeerd (403)", r.s === 403, `s=${r.s}`);
  r = await call(SP, "POST", `/approvals/${aid}`, { decision: "approved", reviewer: U(33) });
  const first = r.s;
  r = await call(SP, "POST", `/approvals/${aid}`, { decision: "approved", reviewer: U(33) });
  rec("S6", "SchedulerFlow: beslissing ok, tweede beslissing 409 approval_already_decided", first === 200 && r.s === 409 && r.b.error === "approval_already_decided", `eerste=${first} tweede=${r.s} ${r.b?.error}`);
} finally { sc.kill(); }

console.log(`\n${results.filter(x => x.ok).length}/${results.length} geslaagd`);
process.exit(results.every((x) => x.ok) ? 0 : 1);
