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
  if (state.director === "changed" && !dec.changedOnce) {
    dec.changedOnce = true; dec.version = { n: dec.version.n + 1, fp: "e4c1" + Math.random().toString(16).slice(2, 6) + "…" + Math.random().toString(16).slice(2, 6) };
    if (dec.amend?.slot) dec.proposal[1] = ["Moment", dec.amend.slot];
    if (dec.amend?.amount) dec.proposal[1] = ["Bedrag", dec.amend.amount];
    addTrace(id, `Voorstel gewijzigd na je blik (nu versie ${dec.version.n}). Beslissing niet uitgevoerd, opnieuw beoordelen`);
    state.notice = { id, kind: "changed" }; emit(); return state.notice;
  }
  it.state = "executing"; it.decidedBy = "de eigenaar"; it.decidedAt = nowLabel();
  dec.decision = dec.handoff ? "taken" : decision; dec.reason = reason || ""; dec.progress = 0;
  addTrace(id, dec.decision === "approved" ? "Goedgekeurd door de eigenaar" : dec.decision === "taken" ? "Overgenomen door de eigenaar" : `Afgewezen door de eigenaar: ${reason}`);
  emit(); return { kind: "started" };
}
export function advance(id) {
  const it = item(id), dec = state.pack.decisions[id];
  if (!it || it.state !== "executing") return false;
  const steps = dec.decision === "approved" ? dec.steps : dec.steps.slice(0, 2);
  const suffix = { approved: "goedgekeurd", rejected: "afgewezen", taken: "overgenomen" }[dec.decision];
  dec.progress += 1;
  addTrace(id, steps[dec.progress - 1].label);
  if (dec.progress >= steps.length) { it.state = "done"; it.title = `${it.title} (${suffix})`; emit(); return false; }
  emit(); return true;
}
