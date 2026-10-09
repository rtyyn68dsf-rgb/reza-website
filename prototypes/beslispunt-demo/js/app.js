import { h, clear, announce } from "./dom.js";
import { state, subscribe, openPack, reset } from "./state.js";
import { PACKS } from "./data.js";
import * as screens from "./screens.js";

const main = document.getElementById("main");
const route = () => {
  const [, name = "", id = ""] = location.hash.replace(/^#/, "").split("/");
  return { name: name || "queue", id };
};
const NAV = [["queue", "#/", "Wacht op jou"], ["trust", "#/vertrouwen", "Vertrouwen"]];
const NAV_WH = [["queue", "#/", "Wacht op jou"], ["voorraad", "#/voorraad", "Voorraad"], ["inkoop", "#/inkoop", "Inkoop"], ["trust", "#/vertrouwen", "Vertrouwen"]];

function renderChrome() {
  const nav = document.getElementById("nav"), seg = document.getElementById("pack-switch");
  const r = route(), cur = r.name === "queue" || r.name === "beslis" || r.name === "spoor" ? "queue" : r.name === "vertrouwen" ? "trust" : r.name;
  const NV = state.packId === "warehouse" ? NAV_WH : NAV;
  clear(nav).append(...NV.map(([k, href, label]) => h("a", { href, "aria-current": k === cur ? "page" : false }, label, k === "queue" && h("span", { class: "count", "aria-label": `${screens.waitingCount()} wachtend` }, String(screens.waitingCount())))));
  clear(seg).append(...PACKS.map(([id, label]) => h("button", { type: "button", "aria-pressed": String(state.packId === id), onclick: () => { location.hash = "#/"; openPack(id); } }, label)));
}

function render() {
  renderChrome();
  clear(main);
  if (state.err) { main.append(h("h1", {}, "Laden mislukt"), h("p", {}, state.err)); return; }
  if (!state.pack) { main.append(h("p", { class: "muted" }, "Laden…")); return; }
  const r = route();
  if (r.name === "beslis") screens.decision(main, r.id);
  else if (r.name === "spoor") screens.trace(main, r.id);
  else if (r.name === "vertrouwen") screens.trust(main);
  else if (r.name === "voorraad" && state.pack.stock) screens.stock(main);
  else if (r.name === "inkoop" && state.pack.pos) screens.purchasing(main);
  else screens.queue(main);
}

let last = "";
subscribe(() => { const y = scrollY; render(); if (last === location.hash) scrollTo(0, y); last = location.hash; });
addEventListener("hashchange", () => { render(); main.focus({ preventScroll: true }); scrollTo(0, 0); announce(document.title); });
document.getElementById("reset").addEventListener("click", () => { reset(); announce("Demo teruggezet"); });
openPack("health");
