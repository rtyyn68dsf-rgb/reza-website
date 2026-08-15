# REZA Health & Performance — Update Log

Eén centrale, chronologische log van alle audits, bevindingen en
wijzigingen aan de website (zie `AGENTS.md`, sectie 15). Nieuwste entry
bovenaan. Elke entry is een losse `##`-kop met datum + type, zodat dit
document uitklapbaar/doorzoekbaar blijft in plaats van één lange tekst.

Kolommen per bevinding: **datum · type · bevinding · bron · beoordeling ·
beslissing · uitgevoerde actie · testresultaat · status · verantwoordelijke
· vervolgactie.**

Status-legenda: 🟢 opgelost/klaar · 🟡 openstaand, geen blokkade · 🔴
blokkade, actie van Roberto nodig · 🔵 voorgesteld, wacht op besluit.

---

## Index

- [2026-08-15 — Dagelijkse audit + technische fixes](#2026-08-15)

---

## 2026-08-15 — Dagelijkse audit + technische fixes

**Type:** Dagelijkse audit (sectie 13) + kleine autonome technische fix.
**Verantwoordelijke:** Claude Code.

| # | Bevinding | Bron | Beoordeling | Beslissing | Actie | Test | Status | Vervolgactie |
|---|---|---|---|---|---|---|---|---|
| 1 | `error.tsx` ontbrak volledig — bij een runtime-fout zag een bezoeker Next.js' kale foutscherm i.p.v. de gemerkte donker/goud-pagina. | Zelf gevonden; stond al als 🟡-punt 6 in `REZA-website-productieklaar-audit.md` (12-08-2026), sindsdien niet opgepakt. | Duidelijke fout, geen strategische/inhoudelijke impact — valt binnen autonomie (sectie 12: "bugs oplossen"). | Zelf opgelost. | `src/app/[locale]/error.tsx` toegevoegd: locale-aware error boundary, zelfde visuele patroon als `not-found.tsx` (Eyebrow/H1/lead/knoppen), met "opnieuw proberen" (reset) en "terug naar home". Client Component met eigen kleine NL/EN-copyset (niet de gedeelde `getDictionary()`, want die importeert `server-only` en zou de client-bundel laten falen). | `npm run lint` (0), `npx tsc --noEmit` (0), `npx next build` (339 pagina's, succesvol). Geen losse browsertest van de errorstate zelf (vraagt een bewust geforceerde throw); risico laag, patroon 1-op-1 gekopieerd van het al geteste `not-found.tsx`. | 🟢 | Geen — optioneel later een keer handmatig verifiëren door een tijdelijke `throw` in een pagina. |
| 2 | Stale code-comment in `globals.css` (`interactive-motion`): beschreef nog een "gouden gradient die op hover opschuift" via `background-position`, terwijl die gradient met de 14-08-pivot naar Concept 1 is verwijderd — `Button.tsx` gebruikt sindsdien een vlakke `hover:bg-gold/[0.08]`-was. `background-position` stond nog wel (nutteloos) in de `transition-property`-lijst. | Zelf gevonden tijdens designaudit van `globals.css` tegen `DESIGN.md`/`Button.tsx`. | Documentatie liep achter op de code sinds de vorige commit (`56ed60d`, Designsysteem-pivot) — geen gedragswijziging, wel verwarrend voor de volgende sessie/mens die de comment leest. | Zelf opgelost. | Comment herschreven zodat hij het huidige (vlakke) hover-gedrag beschrijft, `background-position` uit `transition-property` gehaald. | `npm run lint` (0), `npx tsc --noEmit` (0), `npx next build` succesvol. Visueel geen wijziging (was al dode property). | 🟢 | Geen. |
| 3 | "NIEUW"-label (sectie 9 masterprompt: automatisch tonen bij publicaties < 6 maanden oud, automatisch verdwijnen na 6 maanden) bestaat nog nergens in de Evidence Library. `Study`-type (`src/data/studies.ts`) heeft alleen `year: number`, geen maand/dag — dus "minder dan 6 maanden oud" is met de huidige data niet te berekenen. | Zelf gevonden tijdens vergelijking masterprompt sectie 9 ↔ `src/data/studies.ts` + `ResearchCard.tsx`. | Feature staat expliciet en specifiek in de masterprompt, dus geen aanname/uitvinding — maar vraagt een datamodel-uitbreiding (publicatiedatum per studie, niet alleen jaar) die ik niet zonder brondata wil verzinnen voor 160 bestaande studies. | Voorstel, nog niet uitgevoerd. | Geen code-wijziging. | — | 🔵 | Zie "Actieve acties voor Roberto" hieronder, actie 1. |
| 4 | Evidence Standard (A/B/C/D) wordt al zichtbaar uitgelegd op `/onderzoeken` (methode-sectie + rating-toelichting) — sectie 6/7 van de masterprompt is dus al gedekt, geen actie nodig. | Zelf geverifieerd (`src/app/[locale]/onderzoeken/page.tsx`). | Voldoet al aan de eis. | Geen actie nodig. | — | Handmatig gelezen, komt overeen met masterprompt-sectie 7. | 🟢 | Geen. |
| 5 | Contactformulier verstuurt nog geen e-mail — Zoho Mail Lite-omgevingsvariabelen (`ZOHO_SMTP_*`, `CONTACT_TO_EMAIL`) ontbreken. Aanvragen landen in serverlogs. | Bevestigd, al bekend sinds `REZA-website-productieklaar-audit.md` (12-08-2026, 🟡 punt 1). | Buiten mijn autonomie: vraagt Roberto's Zoho-inloggegevens, geen codewijziging nodig. | Geen actie door mij. | — | — | 🔴 | Zie "Actieve acties voor Roberto" hieronder, actie 2 (ongewijzigd t.o.v. 12-08). |
| 6 | Lint/typecheck/build zijn schoon op de huidige stand van `main`/werkbranch (`npm run lint`, `npx tsc --noEmit`, `npx next build` — alle drie 0 issues, 339 statisch gegenereerde pagina's). | Zelf getest, vandaag. | Gezonde technische baseline, geen actie nodig. | Geen actie nodig. | — | Zie hierboven. | 🟢 | Geen. |

### Wat stond er / wat is er sinds gisteren veranderd

De laatste commit (`56ed60d`, 14-08-2026) voerde de designsysteem-pivot
naar "Concept 1: The Private Atelier" door (vlak mat goud, scherpe
2px/4px-hoeken, Playfair Display i.p.v. Fraunces, evidence library als
bibliografische indexlijst). Sindsdien is er geen nieuwe commit geweest
tot vandaag; deze sessie is dus de eerste controle ná die pivot. Bevinding
2 hierboven (stale gradient-comment) is het enige inconsistentie-restje
dat die pivot heeft achtergelaten.

### Wat werkt nog niet perfect / wat kan mooier

- De evidence library mist het "NIEUW"-label uit sectie 9 (zie bevinding 3).
- Contactformulier-e-mail staat nog uit (Zoho, bevinding 5) — enige harde
  blokkade voor een volledig werkende contactflow in productie.
- Zeven contentgegevens (vestigingsplaats, adres/telefoon, duur
  kennismaking, reactietermijn, jaren ondernemerschap, opleidingen, status
  Strength Log) staan nog open sinds `content-pack/07-gaps-...md` — bewust
  niet verzonnen, wacht op Roberto.
- Geen foto van Roberto op "Over REZA" — expliciet genoemd in
  `content-pack/07` als goedkoopste verbetering met het meeste effect op
  "menselijkheid voelbaar maken" (masterprompt sectie 1).
- Geen FAQ, geen prijsindicatie, geen klantresultaten/testimonials (bewust
  leeg — geen verzonnen content) — zie `content-pack/07`, sectie E2.

### Prioriteit vandaag / voorstel voor morgen

1. Roberto levert de zeven ontbrekende gegevens (E1) en de Zoho-SMTP-
   gegevens aan — dit ontgrendelt het meeste vervolgwerk.
2. Volgende sessie: besluit over het "NIEUW"-label datamodel (zie actie 1
   hieronder) vóórdat er verder aan de evidence library wordt gebouwd.
3. Twee-wekelijkse Science Update (masterprompt sectie 8) nog niet
   opgestart als terugkerend proces — voorstel: eerste editie plannen
   zodra Roberto akkoord geeft op de aanpak (zie actie 3).

---

## Actieve acties voor Roberto

### Actie 1 — Besluit datamodel "NIEUW"-label evidence library

- **Wat:** Beslissen hoe de Evidence Library publicatiedatum vastlegt
  (alleen jaar volstaat niet voor een "< 6 maanden"-check).
- **Waarom:** Masterprompt sectie 9 vraagt een automatisch NIEUW-label dat
  na 6 maanden vanzelf verdwijnt; dat kan pas gebouwd worden met een
  echte datum per studie.
- **Prioriteit:** Middel — geen bezoekersimpact vandaag, wel nodig zodra de
  eerstvolgende Science Update (sectie 8) publicaties toevoegt.
- **Exacte stappen:**
  1. Kies: (a) publicatiemaand per studie handmatig aanleveren/opzoeken
     voor de 160 bestaande studies, of (b) alleen nieuw toegevoegde
     studies vanaf nu van een volledige datum voorzien en de 160
     bestaande zonder NIEUW-label laten (ze zijn toch allemaal >6 mnd oud
     op dit moment).
  2. Terugkoppelen welke optie, of een alternatief.
- **Waar:** Dit gesprek, of een reactie in Notion (Plan van Aanpak).
- **Terugkoppeling:** Eén regel volstaat, bijvoorbeeld "optie b, alleen
  nieuwe studies".

### Actie 2 — Zoho Mail Lite-omgevingsvariabelen (ongewijzigd sinds 12-08)

- **Wat:** Vier omgevingsvariabelen invullen in Vercel.
- **Waarom:** Enige resterende blokkade tussen "contactformulier werkt
  volledig" en "aanvragen landen alleen in logbestanden".
- **Prioriteit:** Hoog.
- **Exacte stappen:**
  1. Zoho Mail Lite-account inrichten (indien nog niet gedaan).
  2. Vercel → project `reza-website` → Settings → Environment Variables.
  3. Toevoegen: `ZOHO_SMTP_HOST` (`smtp.zoho.eu`), `ZOHO_SMTP_PORT`
     (`465`), `ZOHO_SMTP_USER`, `ZOHO_SMTP_PASS`, `CONTACT_TO_EMAIL`.
     Optioneel `CONTACT_FROM_EMAIL`.
  4. Redeploy (Vercel doet dit automatisch bij een nieuwe env-var-save, of
     handmatig via "Redeploy").
- **Terugkoppeling:** Een testbericht via het live contactformulier sturen
  en bevestigen dat het aankomt.

### Actie 3 — Akkoord op aanpak tweewekelijkse Science Update

- **Wat:** Bevestigen of de tweewekelijkse science-update (masterprompt
  sectie 8) als terugkerende sessie mag starten, en met welke frequentie
  dit praktisch wordt ingepland.
- **Waarom:** Staat als verplicht proces in de masterprompt maar is nog
  nooit uitgevoerd; wachten op een expliciet startsein voorkomt dat er
  zonder overleg content wordt gepubliceerd.
- **Prioriteit:** Laag/middel — geen technische blokkade, wel een
  procesbeslissing.
- **Exacte stappen:** Eén regel: "start de tweewekelijkse update" of een
  gewenste alternatieve frequentie/aanpak.
- **Terugkoppeling:** Bevestiging hier of in Notion.
