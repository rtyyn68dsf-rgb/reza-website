// Demo-staat in het geheugen. Alle acties zijn gesimuleerd en gelabeld als demo.
import { load } from "./data.js";

const listeners = new Set();
export const state = { packId: "health", pack: null, system: null, director: "normal", err: null, notice: null, directorOpen: false };
export const subscribe = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
const emit = () => listeners.forEach((fn) => fn());
const nowLabel = () => new Date().toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" });

export async function openPack(id) {
  try {
    state.err = null; state.notice = null;
    const [pack, system] = await Promise.all([load(id), state.system ? state.system : load("system")]);
    state.packId = id; state.pack = pack; state.system = system;
  } catch (e) { state.err = e.message; }
  emit();
}
export const reset = () => openPack(state.packId);
export const item = (id) => state.pack?.items.find((i) => i.id === id);
export const waiting = () => (state.pack?.items || []).filter((i) => i.state === "waiting");
export function setDirector(v) { state.director = v; emit(); }

const addTrace = (id, text) => { (state.pack.trace[id] ||= []).push([nowLabel(), text]); };

// Gevolgen van een keuze op voorraad en inkooporders (alleen in de demo-staat).
function applyEffects(fx = {}) {
  const { stock, pos } = state.pack;
  if (fx.po) { const po = pos?.find((p) => p.id === fx.po[0]); if (po) po.status = fx.po[1]; }
  if (fx.qty) { const row = stock?.find((r) => r.sku === fx.qty[0]); if (row) row.onHand = fx.qty[1]; }
  if (fx.stock) { const row = stock?.find((r) => r.sku === fx.stock[0]); if (row) { row.status = fx.stock[1]; row.settled = true; } }
}
export const choiceOf = (dec, key) => dec.choices?.find((c) => c.id === key);
const SUFFIX = { approved: "goedgekeurd", rejected: "afgewezen", taken: "overgenomen" };
export const stepsFor = (dec) => {
  const ch = choiceOf(dec, dec.decision);
  if (ch) return ch.steps;
  return dec.decision === "approved" || !dec.decision ? dec.steps : dec.steps.slice(0, 2);
};

// Resultaat van een klik, gedreven door de "demo-regie".
export function decide(id, decision, reason) {
  const it = item(id), dec = state.pack.decisions[id];
  state.notice = null;
  if (!it || !dec) return { kind: "missing" };
  if (it.state !== "waiting" && it.state !== "stopped") {
    state.notice = { id, kind: "already", by: it.decidedBy || "de eigenaar", at: it.decidedAt || "eerder" };
    emit(); return state.notice;
  }
  if (state.director === "unauthorized") {
    addTrace(id, "Beslissing geweigerd: beoordelaar niet bevoegd. Niets uitgevoerd");
    state.notice = { id, kind: "unauthorized" }; emit(); return state.notice;
  }
  const ch = choiceOf(dec, decision);
  const commits = ch ? ch.kind === "primary" : decision === "approved";
  if (state.director === "changed" && dec.amend && commits && !dec.changedOnce) {
    dec.changedOnce = true; dec.version = { n: dec.version.n + 1, fp: dec.amend.fp || "e4c1b2…9a07" };
    if (dec.amend.entry) dec.proposal[dec.amend.index] = dec.amend.entry;
    else if (dec.amend.slot) dec.proposal[1] = ["Moment", dec.amend.slot];
    else if (dec.amend.amount) dec.proposal[1] = ["Bedrag", dec.amend.amount];
    const po = state.pack.pos?.find((p) => p.item === id); if (po) po.version = dec.version.n;
    addTrace(id, `Voorstel gewijzigd na je blik (nu versie ${dec.version.n}). Beslissing niet uitgevoerd, opnieuw beoordelen`);
    state.notice = { id, kind: "changed" }; emit(); return state.notice;
  }
  it.state = "executing"; it.decidedBy = "de eigenaar"; it.decidedAt = nowLabel();
  dec.decision = ch ? ch.id : dec.handoff ? "taken" : decision; dec.reason = reason || ""; dec.progress = 0;
  addTrace(id, ch ? `Besluit van de eigenaar: ${ch.label}${reason ? ` (reden: ${reason})` : ""}` : dec.decision === "approved" ? "Goedgekeurd door de eigenaar" : dec.decision === "taken" ? "Overgenomen door de eigenaar" : `Afgewezen door de eigenaar: ${reason}`);
  emit(); return { kind: "started" };
}
export function advance(id) {
  const it = item(id), dec = state.pack.decisions[id];
  if (!it || it.state !== "executing") return false;
  const steps = stepsFor(dec), ch = choiceOf(dec, dec.decision);
  dec.progress += 1;
  addTrace(id, steps[dec.progress - 1].label);
  if (dec.progress >= steps.length) {
    it.state = "done"; it.title = `${it.title} (${ch ? ch.done : SUFFIX[dec.decision]})`;
    if (ch) applyEffects(ch.effects);
    emit(); return false;
  }
  emit(); return true;
}
