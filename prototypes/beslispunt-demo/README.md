# REZA Beslispunt — prototype (demo)

Eén gedeelde interface voor de menselijke beslissing in ServiceFlow, ClientFlow en CommerceFlow. De agent werkt, de mens beslist, en je ziet wat niet is gebeurd tot jij besloot.

**Status: prototype met synthetische gegevens en gesimuleerde acties.** Elke pagina toont een demo-banner. Er wordt niets verstuurd, geboekt of terugbetaald. Geen echte namen, geen localhost, geen sleutels.

## Wat er in zit

- `index.html`, `css/`, `js/`: statische site zonder build, ES-modules, geen externe bronnen, geen inline scripts of stijlen (strikte CSP, zie `vercel.json`).
- `fixtures/*.json`: drie packs (Gym, Installatie, Webshop) en systeemstatus. Dezelfde vorm als de latere API (`js/data.js` wisselt van bron).
- Vier schermen: **Wacht op jou** (wachtrij), **Beslissing** (voorstel, waarborgen, uitvoering live), **Spoor** (leesbare tijdlijn), **Vertrouwen** (systeemstatus en wat de agent nooit doet).
- **Demo-regie** op het beslisscherm: laat zien wat er gebeurt als het voorstel wijzigt (`approval_proposal_changed`) of de beoordelaar niet bevoegd is. Een tweede beslissing toont de 409-melding.

## Lokaal bekijken

```bash
python3 -m http.server 4173   # in deze map
# open http://localhost:4173
```

## Gemeten (browsertest, 2026-10-09)

34/34 geslaagd: geen console- of CSP-fouten; axe-core 0 serious/critical op vier schermen, mobiel en desktop, licht en donker; aanraakdoelen ≥ 40 px; Goedkeuren bereikbaar met alleen het toetsenbord; uitvoering direct bij `prefers-reduced-motion`; geen `localhost` of demo-scenario's in de pagina.

## Van prototype naar product

1. `js/data.js` leest straks `/api/desk/...` (BFF, `apps/desk-api/`) in plaats van fixtures; het contract komt in `docs/contracts/desk-api-v1.md`.
2. De beslissing loopt door dezelfde poort als Telegram: één beslissing per voorstel, tweede klik 409, voorstel-hash, `ld_authorize_reviewer`.
3. Verwijder de demo-regie en de simulatie; uitvoerstappen komen uit `GET /approvals/:id`.
4. Plaats in de repo `reza_ai_solutions` onder `apps/desk/ui/` zodra `AGENTS.md` ronde 8 geldt (zie `AGENTS-ronde-8-voorstel.md`).


## Update: Magazijn en huisstijl

- **Magazijn** (vierde pakket, WarehouseFlow): wachtrij met vijf open beslissingen (PO goedkeuren, onbekende uitkomst `OUTCOME_UNKNOWN`, voorraadcorrectie, bijna verlopen batch met overdracht aan CommerceFlow, retour van ServiceFlow), schermen *Voorraad* (bestelpunt, FEFO/THT) en *Inkoop* (statusverloop, vaste regels vs. AI-hulp vs. jij beslist, overdrachten). Statussen volgen de echte WarehouseFlow-engine (zie "Gelijkgetrokken met WarehouseFlow" hieronder). Synthetische gegevens.
- **Huisstijl**: `css/brand.css` + `fonts/` komen uit de website (The Private Atelier, altijd donker, goud #c2a675). `node tools/sync-brand.mjs --check` faalt bij drift t.o.v. `src/app/globals.css`; `--write` neemt waarden over. Hergebruik in lead desk en werkbank door `brand.css` + `fonts/` te kopiëren.
- **Open beslissingen zijn echt berekend**: `node tools/seed-fixtures.mjs <pad naar reza_ai_solutions>` laat elk voorstel door de echte `ApprovalGate` lopen (SHA-256-vingerafdruk), bewijst dat een gewijzigd voorstel wordt geweigerd (`approval_proposal_changed`) en dat dubbel beslissen wordt geweigerd (`approval_already_decided`). Dit draait lokaal; er is niets naar productie, Telegram of agenda gestuurd. De Beslispunt kan productie pas lezen zodra de BFF (`apps/desk-api`) bestaat.

## Gelijkgetrokken met WarehouseFlow (10 oktober 2026)

- **Statussen** van het Magazijn volgen de echte engine: `DRAFT`, `AWAITING_APPROVAL`, `APPROVED`, `SENDING`, `SENT`, `OUTCOME_UNKNOWN`, `PARTIALLY_RECEIVED`, `REJECTED`. Goedkeuren en verzenden zijn twee aparte stappen; bij een onbekende uitkomst volgt eerst een statuscontrole bij de leverancier.
- **Echte brug**: `node tools/seed-warehouse-bridge.mjs <pad naar REZA_AI_Solutions>` laat de twee beslispunten met een brugsoort (w1 `purchase_order_approval`, w3 `count_review`) door de echte WarehouseFlow-brug (`apps/warehouseflow/app.mjs`) lopen: echte `wf-…` approval-ID's, SHA-256-vingerafdruk per revisie, en bewijs dat een nieuwe revisie de oude goedkeuring ongeldig maakt (`stale_revision`), een andere vingerafdruk wordt geweigerd (`fingerprint_mismatch`), dubbel beslissen een duplicate is en elke auditregel een eigen `wfa-…` id heeft. Draait lokaal, geen netwerk.
- **Nog niet gekoppeld aan productie**: de Beslispunt leest fixtures. Live lezen kan pas zodra de BFF (`apps/desk-api`) bestaat; de brug levert dan `GET /approvals/:id` en `GET /decisions`.
- `node --test tools/warehouse.test.mjs` bewaakt dat de fixtures en de brug niet uit elkaar lopen.
