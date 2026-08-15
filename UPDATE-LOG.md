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

- [2026-08-15 (vervolg) — Duplicaten evidence library, NIEUW-label, Zoho-gids](#2026-08-15-vervolg)
- [2026-08-15 — Dagelijkse audit + technische fixes](#2026-08-15)

---

## 2026-08-15 (vervolg) — Duplicaten evidence library, NIEUW-label, Zoho-gids

**Type:** Reactie op Roberto's besluiten (Zoho-stappenplan, NIEUW-label-scope, akkoord Science Update) + zelfstandig gevonden data-integriteitsbug.
**Verantwoordelijke:** Claude Code.

| # | Bevinding | Bron | Beoordeling | Beslissing | Actie | Test | Status | Vervolgactie |
|---|---|---|---|---|---|---|---|---|
| 7 | **7 publicaties stonden dubbel in de evidence library** — één keer in de oorspronkelijke 60 (`studies.ts`) en nogmaals in de 100-uitbreiding (`studies100.ts`), zelfde DOI/PMID onder een andere slug. Onder meer de ACSM position stand. De site-tekst claimde "honderdzestig" publicaties, wat daardoor niet klopte. | Zelf gevonden tijdens het bouwen van het NIEUW-label: een dedup-controle op DOI/PMID over alle 160 entries. | Rechtstreeks in strijd met de eigen Evidence Standard van de bibliotheek (geen dubbeltellingen, geen onjuiste tellingen) — een duidelijke datafout, geen contentkeuze. Binnen autonomie (sectie 12: "duidelijke fouten corrigeren"). | Zelf opgelost. | De 7 dubbele entries verwijderd uit `studies100.ts` (de `studies.ts`-versie is telkens behouden, incl. het `practice`-veld dat de uitbreiding niet had). Aantal gecorrigeerd naar 153 unieke studies in `nl.ts`/`en.ts`/code-comments/`onderzoeken/page.tsx`. | `npm run lint` (0), `npx tsc --noEmit` (0), `npx next build`: 153 × 2 = 306 detailpagina's (was 320), 0 duplicate DOI's bij herscan. | 🟢 | Geen. |
| 8 | Bij die dedup-controle bleek één studie (`dosis-respons-wekelijks-volume-hypertrofie-2016`) een PMID/URL te dragen die feitelijk naar een ánder artikel wijst (PMID 27433992 hoort bij Schoenfeld/Ogborn/Krieger 2017, niet bij dit Schoenfeld/Grgic/Van Every/Plotkin 2016-artikel) — geverifieerd via een gerichte zoekopdracht, geen aanname. Het juiste PMID kon niet met zekerheid worden vastgesteld. | Zelf gevonden tijdens dezelfde controle; extern geverifieerd via websearch (PubMed-titels/DOI's over meerdere bronnen consistent). | Een fout extern citaat is een geloofwaardigheidsrisico voor precies het onderdeel van de site dat op verifieerbaarheid draait. Gokken naar het juiste PMID zou tegen de eigen Evidence Standard ingaan. | Zelf gecorrigeerd waar zeker, expliciet opengelaten waar onzeker. | `pmid`-veld verwijderd, `url` gewijzigd naar de DOI-resolver (`doi.org/10.1519/JSC.0000000000001514`, wel geverifieerd correct), met een code-comment die de bevinding vastlegt zodat een toekomstige sessie het juiste PMID nog kan aanvullen zodra dat gevonden is. | Zie test bij # 7 (zelfde build/lint/tsc-run). | 🟡 | Juiste PMID voor deze studie alsnog opzoeken zodra er wel netwerktoegang tot PubMed is (zie # 10) — nu geen blokkade, de DOI-link werkt correct. |
| 9 | NIEUW-label (sectie 9): Roberto koos optie (a) — alle 153 studies krijgen met terugwerkende kracht een echte publicatiedatum, niet alleen nieuwe. Mechanisme is gebouwd; datavulling kon vandaag maar voor 1 van de 153 studies écht geverifieerd worden. | Roberto's antwoord op actie 1 (vorige entry) + technische beperking hieronder. | Het mechanisme (schema, automatische 6-maanden-berekening, badge) is code en kon vandaag al volledig gebouwd en getest worden. De 153 echte publicatiedata vragen stuk voor stuk een geverifieerde bronvermelding — dat is geen taak die in één sessie verantwoord af te ronden is zonder risico op gokken. | Mechanisme volledig gebouwd; dataverificatie gestart, niet afgerond. | `Study.publishedDate` (optioneel veld) + `isStudyNew()` toegevoegd aan `studies.ts`; NIEUW-badge toegevoegd aan `ResearchCard.tsx` (bibliotheek-lijst) en de detailpagina. Eén studie (ACSM position stand, PMID 41843416) kreeg een geverifieerde `publishedDate` ("2026-03", online-publicatiedatum, bevestigd via twee onafhankelijke bronnen inclusief een exacte match op volume/pagina's). Toont nu daadwerkelijk het NIEUW-label. De overige 152 zijn bewust niet gevuld — zie # 10. | `npm run lint`/`tsc`/`build` schoon; build-output handmatig gecontroleerd: exact 1 pagina toont "Nieuw" (de ACSM-pagina + de bijbehorende regel in de bibliotheeklijst). | 🟡 | Zie # 10 hieronder — dataverificatie voor de resterende 152 studies is een doorlopende, getrackte taak. |
| 10 | Automatische PubMed/DOI-lookups (nodig om de resterende 152 publicatiedata te verifiëren) zijn technisch geblokkeerd in deze sessie-omgeving: zowel directe HTTP-verzoeken (curl) als de WebFetch-tool krijgen `EGRESS_BLOCKED`/403 op elk extern domein, ook niet-PubMed-domeinen — dit is een organisatiebrede netwerkbeperking van deze sessie, geen PubMed-specifieke blokkade. WebSearch (een apart, wél toegestaan kanaal) werkt wel en leverde voor de ACSM-studie een betrouwbare, dubbel bevestigde datum op, maar is te onnauwkeurig gebleken voor consistente maandprecisie bij de overige geteste studies (jaartallen kwamen wel naar boven, exacte maanden niet betrouwbaar genoeg om zonder twijfel vast te leggen). | Zelf ondervonden tijdens het uitvoeren van actie 1. | Een technische omgevingsbeperking, geen inhoudelijke keuze — gerapporteerd conform sectie 12 ("bij twijfel: niet gokken, rapporteer het probleem"). | Gerapporteerd, geen work-around geprobeerd (conform proxy-richtlijn: organisatiebeleid niet omzeilen). | Geen. | — | 🔴 | Zie "Actieve acties voor Roberto", actie 1 (herzien). |
| 11 | Akkoord ontvangen om de tweewekelijkse Science Update (sectie 8) te starten. | Roberto's antwoord op actie 3 (vorige entry). | Proces mag van start; nog geen datum/aanpak vastgelegd. | Akkoord genoteerd. | Nog geen actie — eerste editie moet nog concreet worden ingepland. | — | 🔵 | Zie "Actieve acties voor Roberto", actie 3 (herzien): startdatum voorstellen. |
| 12 | Stap-voor-stapgids voor Zoho Mail Lite + Vercel-omgevingsvariabelen geleverd als los, visueel document (Roberto vroeg expliciet om duidelijkheid, "waar moet ik het pakken/uitkopiëren"). | Roberto's vraag bij actie 2 (vorige entry). | Buiten de codebase, geen websitewijziging — een hulpmiddel voor Roberto zelf. | Geleverd. | Artifact gepubliceerd met exacte veldnamen, waar elke waarde vandaan komt, en een troubleshooting-sectie. | Handmatig doorgelopen tegen `src/lib/mailer.ts` en `.env.example` — veldnamen en volgorde kloppen 1-op-1 met wat de code verwacht. | 🟢 | Roberto voert de stappen uit; terugkoppeling = testbericht ontvangen (ongewijzigd, zie actie 2). |

### Wat is er in dit vervolg veranderd

Belangrijkste bevinding van vandaag is niet het NIEUW-label zelf, maar wat de bouw ervan blootlegde: de evidence library bevatte 7 dubbele publicaties en één fout extern citaat. Dat woog zwaarder dan verder bouwen aan het label, dus is dat eerst gecorrigeerd. Het "160 studies"-cijfer dat op de site en in de broncode stond, was daardoor onjuist en is overal teruggebracht naar het kloppende 153.

### Wat staat nog open

- 152 van de 153 studies hebben nog geen geverifieerde `publishedDate` — zie actie 1 hieronder voor het voorstel.
- Het juiste PMID voor `dosis-respons-wekelijks-volume-hypertrofie-2016` (bevinding # 8) is nog niet gevonden.
- Eerste editie van de tweewekelijkse Science Update heeft nog geen datum.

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

### Actie 1 (herzien) — Netwerktoegang voor bronverificatie, of handmatige aanlevering

- **Wat:** Roberto koos ervoor alle 153 studies met terugwerkende kracht
  een echte publicatiedatum te geven (bevinding # 9). Dat kan alleen
  verantwoord (niet gegokt) via een van twee routes:
  1. Deze sessie-omgeving krijgt netwerktoegang tot pubmed.ncbi.nlm.nih.gov
     (en idealiter doi.org/api.crossref.org) zodat PMID's/DOI's
     geautomatiseerd en per stuk geverifieerd kunnen worden, of
  2. Roberto (of iemand anders) levert een lijst met publicatiemaand per
     studie aan (bijvoorbeeld een export vanuit het brondocument dat
     content-pack/06 en de 13-08-uitbreiding leverde, als dat de exacte
     data al bevat).
- **Waarom:** WebFetch/curl zijn in deze omgeving geblokkeerd voor élk
  extern domein (organisatiebeleid, niet PubMed-specifiek — zie bevinding
  # 10); het enige werkende kanaal (WebSearch) is niet betrouwbaar genoeg
  voor maandprecisie op 152 studies.
- **Prioriteit:** Middel — het bestaande NIEUW-label werkt al correct voor
  de ene studie die wel geverifieerd is; er is geen bezoekersimpact,
  alleen onvolledige dekking.
- **Exacte stappen:** Eén regel: welke van de twee routes hierboven, of
  "laat maar zitten, alleen nieuwe studies vanaf nu" (dan vervalt deze
  actie en blijft het label pas zichtbaar bij toekomstige toevoegingen).
- **Terugkoppeling:** Route-keuze hier of in Notion.

### Actie 2 — Zoho Mail Lite inrichten (stappenplan geleverd, wacht op uitvoering)

- **Wat:** Zoho Mail Lite inrichten en vijf omgevingsvariabelen invullen
  in Vercel.
- **Waarom:** Enige resterende blokkade tussen "contactformulier werkt
  volledig" en "aanvragen landen alleen in logbestanden".
- **Prioriteit:** Hoog.
- **Stappenplan:** volledig, met exacte veldnamen en een
  troubleshooting-sectie, geleverd als los document (deze sessie, zie
  bevinding # 12) — geen Notion/GitHub-handeling nodig, wel Zoho- en
  Vercel-toegang.
- **Terugkoppeling:** Een testbericht via het live contactformulier sturen
  en bevestigen dat het aankomt.

### Actie 3 (herzien) — Startdatum eerste Science Update

- **Wat:** Akkoord op het proces is binnen (bevinding # 11) — nu een
  concrete eerste datum/sessie inplannen voor de eerste tweewekelijkse
  Science Update (masterprompt sectie 8).
- **Waarom:** Zonder een geplande eerste editie blijft het proces "in
  principe akkoord" zonder ooit te starten.
- **Prioriteit:** Laag/middel.
- **Exacte stappen:** Eén regel: een gewenste datum, of "plan zelf de
  eerstvolgende logische sessie".
- **Terugkoppeling:** Bevestiging hier of in Notion.
