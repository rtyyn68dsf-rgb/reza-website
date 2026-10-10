import { h, clear, announce } from "./dom.js";
import { state, item, waiting, decide, advance, setDirector, choiceOf, stepsFor } from "./state.js";

const LABEL = { waiting: ["wait", "Wacht op jou"], stopped: ["stop", "Agent stopte: mens nodig"], agent: ["idle", "Agent bezig"], executing: ["wait", "Wordt uitgevoerd"], done: ["ok", "Afgehandeld"] };
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const badge = (st) => h("span", { class: `badge ${LABEL[st][0]}` }, LABEL[st][1]);
const ico = (kind, ch) => h("span", { class: `ico ${kind}`, "aria-hidden": "true" }, ch);

function card(it) {
  const act = it.state === "waiting" || it.state === "stopped" || it.state === "executing";
  const cls = { waiting: "is-waiting", stopped: "is-stopped", done: "is-done", agent: "is-agent", executing: "is-waiting" }[it.state];
  return h("li", {}, h("article", { class: `card ${cls}` },
    badge(it.state),
    h("h3", {}, h("a", { href: act ? `#/beslis/${it.id}` : `#/spoor/${it.id}` }, it.title)),
    h("p", { class: "muted small" }, `${it.who} · ${it.since}`),
    it.risk && h("p", { class: "small" }, h("b", {}, "Raakt: "), it.risk),
    it.expires && h("p", { class: "small muted" }, `Vervalt ${it.expires}`),
    h("div", { class: "row" },
      act && h("a", { class: "btn primary", href: `#/beslis/${it.id}` }, it.state === "stopped" ? "Oppakken" : "Beoordelen en beslissen"),
      h("a", { class: "small", href: `#/spoor/${it.id}` }, "Bekijk het spoor"))));
}

export function queue(root) {
  const p = state.pack, items = p.items, w = items.filter((i) => i.state === "waiting");
  const by = (st) => items.filter((i) => (st === "stopped" ? i.state === "stopped" : i.state === st));
  const section = (title, list, hint) => list.length === 0 ? null : h("section", { "aria-label": title },
    h("div", { class: "section-title" }, h("h2", {}, title), h("span", { class: "muted small" }, hint || "")),
    h("ul", { class: `cards${list.some((i) => i.state === "waiting" || i.state === "executing") ? " wide" : ""}` }, list.map(card)));
  root.append(
    h("div", { class: "hero" }, h("p", { class: "eyebrow" }, p.pack.label), h("h1", {}, p.pack.headline), h("p", {}, p.pack.lead), p.pack.source && h("p", { class: "small muted" }, p.pack.source)),
    h("div", { class: "kpis", role: "list", "aria-label": "Overzicht" },
      ...[[w.length, "wachten op jou"], [by("stopped").length, "agent stopte zelf"], [by("agent").length, "agent bezig"], [by("done").length, "afgehandeld"]].map(([n, t]) =>
        h("div", { class: "kpi", role: "listitem" }, h("b", {}, n), h("span", { class: "muted" }, t)))),
    section("Wacht op jou", [...by("waiting"), ...by("executing")], "Niets gebeurt zonder jouw beslissing"),
    section("De agent stopte zelf", by("stopped"), "Dit beslist de agent nooit"),
    section("Agent bezig", by("agent")),
    section("Afgehandeld", by("done")));
}

function checks(list) {
  return h("ul", { class: "checks" }, list.map(([ok, label, note]) =>
    h("li", {}, ico(ok ? "ok" : "no", ok ? "✓" : "!"), h("div", {}, h("b", {}, label), h("div", { class: "muted small" }, note)))));
}

const KIND = { primary: "btn primary big", danger: "btn danger big", neutral: "btn big" };

export function decision(root, id) {
  const it = item(id), dec = state.pack.decisions[id];
  const back = h("a", { class: "back", href: "#/" }, "← Terug naar wacht op jou");
  if (!it || !dec) {
    root.append(back, h("h1", {}, it ? it.title : "Niet gevonden"), h("p", { class: "muted" }, "Voor dit item is geen beslissing nodig."),
      it && h("a", { class: "btn", href: `#/spoor/${id}` }, "Bekijk het spoor"));
    return;
  }
  const open = it.state === "waiting" || it.state === "stopped";
  const verdict = dec.decision; // approved | rejected | taken | <choice-id> | undefined
  const chosen = choiceOf(dec, verdict);
  const multi = !!dec.choices;
  const heading = multi ? (verdict ? "Wat er is gebeurd" : "Wat elke keuze doet")
    : dec.handoff ? (verdict ? "Wat er is gebeurd" : "Wat er nu gebeurt") : verdict === "approved" ? "Wat is uitgevoerd" : verdict === "rejected" ? "Wat er niet is gebeurd" : "Als je goedkeurt";
  const rejectedLike = multi ? chosen?.untouched : verdict === "rejected" ? ["Er is niets uitgevoerd, niets in de agenda gezet en niets naar de klant gestuurd"] : null;
  const untouched = rejectedLike || dec.untouched;
  const showUntouched = !verdict || !!rejectedLike;
  const list = multi && !verdict ? dec.choices.map((c) => h("li", {}, ico(c.kind === "danger" ? "no" : c.kind === "primary" ? "ok" : "idle", c.kind === "danger" ? "!" : c.kind === "primary" ? "→" : "–"), h("div", {}, h("b", {}, c.label), h("div", { class: "muted small" }, c.steps.slice(2).map((x) => x.label).join(" · ") || "Er verandert niets aan voorraad of bestelling")))).concat(dec.consequence.map((c) => h("li", {}, ico("idle", "i"), c)))
    : dec.consequence.map((c) => h("li", {}, ico("ok", "→"), c));
  const left = h("section", { class: "panel", "aria-labelledby": "t-prop" },
    h("h2", { id: "t-prop" }, dec.handoff ? "Wat er gebeurd is" : multi || dec.requestLabel ? "Waar het om gaat" : "Wat de agent voorstelt"),
    h("p", { class: "muted small" }, dec.requestLabel || "Wat de klant schreef"), h("p", { class: "quote" }, `“${dec.request}”`),
    h("dl", { class: "kv" }, dec.proposal.flatMap(([k, v]) => [h("dt", {}, k), h("dd", {}, v)])),
    h("h3", { class: "lead-in" }, heading),
    h("ul", { class: "consequence" }, list),
    showUntouched && h("ul", { class: "untouched", "aria-label": "Wat nog niet is gebeurd" }, untouched.map((c) => h("li", {}, ico("idle", "–"), c))));
  const aiBox = dec.ai?.length ? h("div", { class: "aibox" },
    h("div", { class: "row" }, h("span", { class: "badge ai" }, "Hulp van AI"), h("span", { class: "small muted" }, "Adviseert. Rekent en controleert niet.")),
    h("ul", {}, dec.ai.map((a) => h("li", {}, h("b", {}, `${a.what}: `), a.text)))) : null;
  const right = h("section", { class: "panel", "aria-labelledby": "t-safe" },
    h("h2", { id: "t-safe" }, multi ? "Vaste controles" : "Waarom dit veilig is"), checks(dec.safety), aiBox,
    h("p", { class: "small muted" }, "Voorstel versie ", h("b", {}, String(dec.version.n)), " · vingerafdruk ", h("span", { class: "fp" }, dec.version.fp)),
    dec.approval && h("p", { class: "small muted" }, `Goedkeuring ${dec.approval.id}… · ${dec.approval.source}`),
    it.expires && h("p", { class: "small muted" }, `Vervalt ${it.expires}`),
    h("p", { class: "small muted" }, "Beoordelaar: eigenaar, actief bevoegd"));
  const actions = h("section", { class: "panel", "aria-labelledby": "t-act" }, h("h2", { id: "t-act" }, "Jouw beslissing"));
  const result = h("div", { class: "stack", "aria-live": "polite", id: "result" });

  const n = state.notice && state.notice.id === id ? state.notice : null;
  if (n?.kind === "unauthorized") result.append(h("div", { class: "callout stop", role: "alert" }, h("b", {}, "Niet uitgevoerd: niet bevoegd"), "Alleen een actief bevoegde beoordelaar mag beslissen. Er is niets uitgevoerd."));
  else if (n?.kind === "changed") result.append(h("div", { class: "callout wait", role: "alert" }, h("b", {}, "Voorstel gewijzigd. Opnieuw beoordelen"), "Het voorstel is veranderd nadat je het opende. Je beslissing is niet uitgevoerd. Lees de nieuwe versie en beslis opnieuw."));
  else if (n?.kind === "already") result.append(h("div", { class: "callout stop", role: "alert" }, h("b", {}, "Al besloten (409)"), `Beslist door ${n.by} om ${n.at}. Er is niets nogmaals uitgevoerd.`));
  const run = (kind, reason) => { const r = decide(id, kind, reason); if (r.kind === "started") { announce("Beslissing vastgelegd, uitvoering loopt"); tick(id); } };
  if (open) {
    const reason = h("textarea", { id: "reason", rows: 2, "aria-describedby": "reason-hint" });
    const err = h("p", { class: "small", id: "reason-hint" }, multi ? "Een reden is verplicht bij een keuze met een rode rand." : "Een reden is verplicht bij afwijzen.");
    const needReason = (reasonText) => { if (!reasonText.trim()) { err.textContent = "Vul een reden in voor deze keuze."; err.className = "small callout stop"; reason.focus(); return false; } return true; };
    const buttons = multi
      ? dec.choices.map((c) => h("button", { class: KIND[c.kind], type: "button", onclick: () => { if (c.needsReason && !needReason(reason.value)) return; run(c.id, reason.value.trim()); } }, c.label))
      : [h("button", { class: "btn primary big", type: "button", onclick: () => run("approved") }, dec.handoff ? "Ik neem het over" : "Goedkeuren"),
        !dec.handoff && h("button", { class: "btn danger big", type: "button", onclick: () => { if (!needReason(reason.value)) return; run("rejected", reason.value.trim()); } }, "Afwijzen")];
    actions.append(
      dec.handoff ? h("p", { class: "muted" }, "Neem het dossier over en bel de klant. De agent blijft erbuiten.") :
        h("label", { class: "field" }, h("span", {}, multi ? "Reden (bij een keuze met rode rand)" : "Reden (alleen bij afwijzen)"), reason, err),
      h("div", { class: "row" }, ...buttons),
      !dec.handoff && h("details", { class: "director", open: state.directorOpen, ontoggle: (e) => { state.directorOpen = e.target.open; } }, h("summary", {}, "Demo-regie: wat gebeurt er bij je klik?"),
        h("label", { class: "field" }, h("span", {}, "Scenario"), (() => {
          const sel = h("select", { onchange: (e) => setDirector(e.target.value) },
            ...[["normal", "Normaal verloop"], ["changed", "Het voorstel wijzigt na je blik"], ["unauthorized", "Beoordelaar is niet bevoegd"]].map(([v, t]) => h("option", { value: v, selected: state.director === v }, t)));
          return sel; })())));
  } else {
    const done = it.state === "done";
    actions.append(h("div", { class: "callout ok" }, h("b", {}, done ? "Besloten en uitgevoerd" : "Beslissing vastgelegd"), `Door ${it.decidedBy || "de eigenaar"} om ${it.decidedAt || "eerder"}.`));
    if (done && dec.decision) actions.append(h("p", {}), h("button", { class: "btn", type: "button", onclick: () => run(multi ? dec.choices[0].id : "approved") }, "Probeer nogmaals te beslissen (demo)"));
  }
  const shown = verdict ? stepsFor(dec) : (multi ? dec.choices[0].steps : dec.steps);
  const steps = h("ol", { class: "timeline steps", "aria-label": "Uitvoering" }, shown.map((s, i) => {
    const st = dec.progress == null ? "todo" : (i < dec.progress ? "done" : "todo");
    const skip = !multi && dec.decision === "rejected" && i >= 2;
    return h("li", { "data-state": skip ? "skip" : st }, ico(st === "done" ? "ok" : "idle", st === "done" ? "✓" : String(i + 1)), h("span", {}, skip ? `${s.label} (niet nodig)` : s.label));
  }));
  const execPanel = (dec.progress != null || it.state === "executing" || it.state === "done") ? h("section", { class: "panel", "aria-labelledby": "t-exec" }, h("h2", { id: "t-exec" }, "Uitvoering (gesimuleerd)"), steps) : null;
  left.classList.add("a-prop"); right.classList.add("a-safe"); execPanel?.classList.add("a-exec");
  root.append(back, h("div", { class: "row" }, badge(it.state), h("span", { class: "muted small" }, `${it.who} · ${it.since}`)), h("h1", {}, it.title),
    h("div", { class: "decide-grid" }, left, right, h("div", { class: "a-act stack" }, actions, result), execPanel));
  if (it.state === "executing") tick(id);
}

const timers = new Map();
function tick(id) {
  if (timers.has(id)) return;
  const step = () => { const more = advance(id); if (more) timers.set(id, setTimeout(step, reduced() ? 0 : 750)); else { timers.delete(id); announce("Uitvoering klaar"); } };
  timers.set(id, setTimeout(step, reduced() ? 0 : 500));
}

export function trace(root, id) {
  const it = item(id), t = state.pack.trace[id] || [];
  root.append(h("a", { class: "back", href: "#/" }, "← Terug"), h("h1", {}, it ? it.title : "Spoor"), h("p", { class: "muted" }, it ? `${it.who}. Alles wat gebeurd is, in gewone taal.` : ""),
    h("section", { class: "panel", "aria-label": "Spoor" }, h("ol", { class: "timeline" }, t.map(([at, text]) => h("li", {}, h("span", { class: "when" }, at), h("span", {}, text))))),
    it && (it.state === "waiting" || it.state === "stopped") && h("p", {}, h("a", { class: "btn primary", href: `#/beslis/${id}` }, "Naar de beslissing")));
}

export function trust(root) {
  const s = state.system, p = state.pack;
  root.append(h("div", { class: "hero" }, h("p", { class: "eyebrow" }, "Beslispunt"), h("h1", {}, "Vertrouwen"), h("p", {}, "Wat werkt, wat de agent nooit zelf doet, en waarom je de agent kunt laten werken.")),
    h("div", { class: "split" },
      h("section", { class: "panel" }, h("h2", {}, "Systeemstatus"), h("ul", { class: "checks" }, s.checks.map(([k, label, note]) =>
        h("li", {}, ico(k === "ok" ? "ok" : "idle", k === "ok" ? "✓" : "–"), h("div", {}, h("b", {}, label), h("div", { class: "muted small" }, note)))))),
      h("section", { class: "panel" }, h("h2", {}, `Wat de agent nooit zelf doet (${p.pack.audience})`), h("ul", { class: "never" }, p.never.map((n) => h("li", {}, ico("no", "×"), n))))),
    h("section", { class: "panel" }, h("h2", {}, "Vier waarborgen"), h("ul", { class: "checks" }, s.principles.map(([t, d]) => h("li", {}, ico("ok", "✓"), h("div", {}, h("b", {}, t), h("div", { class: "muted small" }, d)))))));
}
export const waitingCount = () => waiting().length;

const STOCK = { ok: ["ok", "Op peil"], low: ["wait", "Onder bestelpunt"], ordered: ["ok", "Besteld, onderweg"], unknown: ["stop", "Bestelling onzeker"], count: ["wait", "Telverschil"], expiring: ["wait", "Bijna verlopen"], handoff: ["ok", "Overgedragen aan CommerceFlow"], return: ["wait", "Retour wacht"], blocked: ["idle", "Wacht op koppeling"], partial: ["idle", "Deels geleverd"] };
const fmtDate = (d) => (d ? new Date(d).toLocaleDateString("nl-NL", { day: "numeric", month: "short", year: "numeric" }) : "geen THT");

export function stock(root) {
  const p = state.pack, rows = p.stock || [];
  const low = rows.filter((r) => r.onHand - r.reserved < r.reorder).length;
  root.append(h("div", { class: "hero" }, h("p", { class: "eyebrow" }, "Magazijn"), h("h1", {}, "Voorraad"),
    h("p", {}, "Wat er ligt, wat gereserveerd is en wat de vaste regels doen bij het bestelpunt. Eerst-verlopen-eerst-uit bepaalt welke batch de deur uitgaat."),
    h("p", { class: "small muted" }, p.pack.source)),
    h("div", { class: "kpis", role: "list", "aria-label": "Voorraadoverzicht" },
      ...[[rows.length, "artikelen"], [low, "onder bestelpunt"], [rows.filter((r) => r.expiry && new Date(r.expiry) < new Date("2026-12-01")).length, "bijna verlopen"], [rows.filter((r) => r.item && state.pack.items.find((i) => i.id === r.item && (i.state === "waiting" || i.state === "stopped"))).length, "wachten op jou"]]
        .map(([n, t]) => h("div", { class: "kpi", role: "listitem" }, h("b", {}, n), h("span", { class: "muted" }, t)))),
    h("ul", { class: "stocklist", "aria-label": "Artikelen" }, rows.map((r) => {
      const avail = r.onHand - r.reserved, [k, label] = STOCK[r.status] || STOCK.ok;
      const it = r.item && item(r.item), act = it && (it.state === "waiting" || it.state === "stopped");
      return h("li", { class: "stockrow" },
        h("div", { class: "s-name" }, h("b", {}, r.name), h("div", { class: "small muted mono" }, r.sku)),
        h("div", { class: "s-level" },
          h("meter", { min: 0, max: r.target, low: r.reorder, optimum: r.target, value: Math.min(avail, r.target), "aria-label": `Beschikbaar ${avail} van streef ${r.target}, bestelpunt ${r.reorder}` }),
          h("div", { class: "small muted" }, `${avail} beschikbaar · ${r.onHand} aanwezig · ${r.reserved} gereserveerd · bestelpunt ${r.reorder}`)),
        h("div", { class: "s-exp small" }, r.expiry ? [h("span", { class: "muted" }, "THT "), fmtDate(r.expiry)] : h("span", { class: "muted" }, "Geen THT")),
        h("div", { class: "s-state" }, h("span", { class: `badge ${k}` }, label), it && h("a", { class: "small", href: act ? `#/beslis/${it.id}` : `#/spoor/${it.id}` }, act ? "Naar de beslissing" : "Bekijk het spoor")));
    })));
}

const POFLOW = ["DRAFT", "AWAITING_APPROVAL", "APPROVED", "SENDING", "SENT", "RECEIVED"];
const POK = { RECEIVED: "ok", SENT: "ok", SENDING: "wait", APPROVED: "ok", AWAITING_APPROVAL: "wait", DRAFT: "idle", PARTIALLY_RECEIVED: "wait", OUTCOME_UNKNOWN: "stop", REJECTED: "idle", CANCELLED: "idle" };

export function purchasing(root) {
  const p = state.pack, labels = p.poLabel;
  root.append(h("div", { class: "hero" }, h("p", { class: "eyebrow" }, "Magazijn"), h("h1", {}, "Inkoop"),
    h("p", {}, "WarehouseFlow maakt concepten onder het bestelpunt. Een order wordt pas definitief nadat jij exact die versie hebt goedgekeurd."),
    h("p", { class: "small muted" }, p.pack.source)),
    h("section", { class: "panel", "aria-labelledby": "t-rules" }, h("h2", { id: "t-rules" }, "Wie doet wat"),
      h("div", { class: "split2" },
        h("div", {}, h("span", { class: "badge ok" }, "Vaste regels"), h("p", { class: "small" }, "Bestelhoeveelheid, prijscontrole, toegestane leverancier en dubbele orders. Altijd hetzelfde antwoord bij dezelfde invoer.")),
        h("div", {}, h("span", { class: "badge ai" }, "AI helpt"), h("p", { class: "small" }, "Leverancier voorstellen, offertes lezen, een afwijking uitleggen. AI rekent niet, controleert niet en beslist niet.")),
        h("div", {}, h("span", { class: "badge wait" }, "Jij beslist"), h("p", { class: "small" }, "Definitief maken van een order, voorraadcorrectie boven de grens en wat er gebeurt als een uitkomst onbekend is.")))),
    h("div", { class: "section-title" }, h("h2", {}, "Orders"), h("span", { class: "muted small" }, "Statusverloop: " + POFLOW.map((s) => labels[s]).join(" → "))),
    h("ul", { class: "cards wide" }, p.pos.map((po) => {
      const it = po.item && item(po.item), act = it && (it.state === "waiting" || it.state === "stopped");
      const dec = po.item && p.decisions[po.item];
      return h("li", {}, h("article", { class: `card ${act ? (it.state === "stopped" ? "is-stopped" : "is-waiting") : "is-agent"}` },
        h("span", { class: `badge ${POK[po.status] || "idle"}` }, labels[po.status]),
        h("h3", {}, `${po.id} · ${po.supplier}`),
        h("p", { class: "small" }, `${po.lines} · ${po.total}`),
        h("p", { class: "small muted" }, `${po.note} · ${po.status}${po.version > 1 ? ` · versie ${po.version}` : ""}`),
        dec?.version && act && h("p", { class: "small muted" }, "Vingerafdruk ", h("span", { class: "fp" }, dec.version.fp)),
        act && h("a", { class: "btn primary", href: `#/beslis/${it.id}` }, it.state === "stopped" ? "Oppakken" : "Beoordelen en beslissen")));
    })),
    h("div", { class: "section-title" }, h("h2", {}, "Overdracht aan andere flows")),
    h("ul", { class: "cards" }, p.handoffs.map((x) => h("li", {}, h("article", { class: "card is-agent" }, h("h3", {}, x.to), h("p", { class: "small" }, x.what), h("p", { class: "small muted" }, x.note))))));
}
