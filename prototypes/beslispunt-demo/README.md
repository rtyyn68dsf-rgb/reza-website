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
