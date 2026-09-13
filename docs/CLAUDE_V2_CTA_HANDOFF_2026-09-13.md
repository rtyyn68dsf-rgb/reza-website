# Claude Terminal — CTA-contract handoff (REZA Health & Performance)

Datum: 13-14 september 2026
Repository: `/Users/robertodjalo/Documents/REZA JARVIS/01_Projects/REZA_Health_Website`

## Baseline, branch, commit

- Basis: `origin/main` @ `d6bc7c8934dc37f19238d92d4d9dbb22f1c6ea1c`
  ("Merge pull request #31 from rtyyn68dsf-rgb/opencode/health-leeslaag-v2-20260913")
- Branch: `claude/v2-cta-contract-health-20260913`
- Deze branch is **niet gemerged, niet gedeployed**.

**Shared-worktree hazard (zie ook het Legal-handoff document):** dit
project draait in dezelfde gedeelde werkkopie als andere, gelijktijdig
actieve agents (in dit geval OpenCode, bezig met "leeslaag"-content in
batches, branch `opencode/health-leeslaag-batch2-20260914`). Deze
branch is halverwege deze opdracht onder de sessie vandaan gewisseld.
Er ging geen werk verloren omdat er nog niets gecommit was op dat
moment — alleen `src/lib/analytics-consent-store.ts` bestond al
(untracked, overleeft een checkout). De branch is opnieuw vanaf de
actuele `origin/main` opgebouwd voordat dit werk is gedaan. **Advies aan
Codex/Hermes:** commit en push regelmatig als er meerdere agents in
dezelfde working directory werken — een `git checkout`/branch-wissel
door een andere agent kan ongecommit werk laten verdwijnen.

## Auditbevindingen (homepage → contact/kennismaking)

Gecontroleerd: designsysteem (`Button.tsx`, tokens in `globals.css`),
routecontract (`/[locale]/contact`), formulier (`ContactForm.tsx` +
`actions.ts` + `contact-validation.ts`), analytics/consent
(`AnalyticsConsent.tsx`), SEO (`buildAlternates`/`buildSocialCard`).

| Bevinding | Ernst | Actie |
|---|---|---|
| Primaire CTA-keten was al grotendeels goed: Hero → `/contact`, één gouden knop, ghost-secundair naar Werkwijze. Formulier heeft al server-side validatie, foutmeldingen per veld, een expliciete AVG-toestemmingscheckbox, `aria-live` succesmelding en een honeypot. | — | Geen wijziging nodig; dit was al in orde. |
| Geen mobiele sticky CTA. Op een lange pagina (bijv. `/onderzoeken`, blogartikelen) verdwijnt de primaire actie na de hero volledig uit beeld op mobiel. | Middel | **Opgelost**: `StickyCta` toegevoegd. |
| Hero- en site-brede CTA-labels/bestemmingen stonden los in de dictionary (`nl.ts`/`en.ts`), niet gedeeld met een centraal contract — een toekomstige wijziging aan de belofte ("plan een kennismaking") moest op meerdere plekken los worden bijgehouden. | Laag | **Opgelost** voor de hero: `getCtaContract()` als centrale bron. |
| **Privacyverklaring vs. analytics-consent — inhoudelijke tegenstrijdigheid.** De privacypagina bevat een sectie "Geen tracking of analytics": *"Deze website gebruikt geen advertentie-, marketing- of analysediensten die uw gedrag volgen. Er worden geen cookies geplaatst voor profilering."* (`src/i18n/dictionaries/nl.ts`, sleutel `noTrackingBody`). Tegelijk staat in `src/app/[locale]/layout.tsx` een actieve `AnalyticsConsent`-component met een echte GA4-measurementId (`G-WK1556JN37`) die, ná een toestemmingsklik, Google Analytics laadt. Dat is dezelfde tegenstrijdigheid die op Legal is gevonden (zie `docs/AIDER_LEGAL_CTA_CONSENT_HANDOFF_2026-09-14.md`). | **Hoog — juridisch/vertrouwen** | **Niet zelf opgelost.** Twee eerlijke routes: (a) de privacytekst herschrijven zodat hij het bestaande, toestemmingsgestuurde GA4-gebruik correct beschrijft, of (b) de GA4-koppeling/measurementId verwijderen zodat de tekst weer klopt. Dit is een inhoudelijke/juridische keuze van Roberto, geen technische — bewust niet stilzwijgend een van beide gekozen. |
| Mobiele sticky CTA kon (in theorie) de analytics-consentbalk of de browserbediening bedekken. | Laag | **Voorkomen door ontwerp**: `StickyCta` rendert niets zolang er geen consent-keuze is gemaakt (`useSyncExternalStore` op dezelfde `analytics-consent-store`), en respecteert `env(safe-area-inset-bottom)`. |

## Gedeeld CTA-contract

`src/lib/cta-contract.ts` (zelfde bestandsnaam en vorm als
`REZA_Legal_Website/src/lib/cta-contract.ts`, aangepast aan Health's
per-locale routestructuur i.p.v. Legal's per-taal-routepaar):

- **Primair**: "Plan een kennismaking" → `/{locale}/contact`.
- **Secundair**: "Bekijk de werkwijze" → `/{locale}/werkwijze` (tekstlink, geen tweede knop).
- **Vervolgstap**: één zin bij de knoppen ("U vertelt kort wie u bent...").
- **Geen extern kanaal als enige route**: `/contact` is en blijft de
  primaire actie; er is geen verplichte WhatsApp/Instagram-DM.
- `CTA_EVENTS`-namen (`cta_primary_click`, `cta_secondary_click`,
  `intake_submit`) zijn **gedefinieerd maar nog niet gekoppeld** aan
  `AnalyticsConsent.tsx` — zie het openstaande punt hieronder.

## Gewijzigde/nieuwe bestanden

- `src/lib/cta-contract.ts` (nieuw) + `src/lib/cta-contract.test.ts` (nieuw, 6 tests)
- `src/lib/analytics-consent-store.ts` (nieuw) — gedeelde consent-store, woordelijk identiek aan Legal
- `src/components/ui/CtaPair.tsx` (nieuw) — de knoppenpaar-component uit het contract
- `src/components/ui/StickyCta.tsx` (nieuw) — mobiele CTA-balk
- `src/components/home/Hero.tsx` — CTA-rij vervangen door `<CtaPair>`
- `src/app/[locale]/layout.tsx` — `<StickyCta />` gemount na `<Footer />`
- `scripts/verify-test-inventory.mjs` — bijgewerkt naar 29 bestanden / 205 tests

**Bewust niet aangeraakt:**
- `src/components/home/FinalCta.tsx` — herhaalt dezelfde primaire actie
  onderaan de pagina na alle content (Hero bovenaan, FinalCta onderaan);
  dat is normale, goede praktijk op een lange pagina, geen dubbele
  gelijktijdig zichtbare primaire knop. De secundaire link daar wijst
  bewust naar `/onderzoeken` (inhoudelijk relevant op dat punt in de
  pagina) i.p.v. het generieke contract-secundair — dat is een legitieme
  paginaspecifieke keuze, geen contractschending.
- `src/components/analytics/AnalyticsConsent.tsx` — zie de bevinding
  hierboven; niet gewijzigd zolang de privacyverklaring-tegenstrijdigheid
  niet is opgelost, om niet stilzwijgend te kiezen tussen "meer tracking
  toevoegen" of "tracking uitzetten".
- `src/components/contact/ContactForm.tsx` — al productieklaar (validatie,
  consent, foutmeldingen, succesmelding); geen wijziging nodig.

## Test- en bouwbewijs

- `npm test` (vitest run + test-inventory-gate): **29 bestanden / 205 tests, groen**.
- `npx tsc --noEmit`: schoon.
- `npx eslint` op de gewijzigde bestanden: 0 fouten.
- `npm run build`: slaagt (alle `/nl`/`/en`-routes incl. `/contact`, `/werkwijze`, `/onderzoeken/[slug]` ×334).

Geen los visueel bewijs (screenshots) gegenereerd deze ronde — de
wijziging is beperkt tot het herbedraden van bestaande, al geteste
CTA-knoppen naar één centraal contract plus een nieuwe mobiele balk; AGY
is expliciet de volgende stap voor visuele polish/screenshotcontrole op
deze branch (zie hieronder).

## Afgewezen auditpunten

- **CtaPair site-breed forceren** (ook op `FinalCta`, andere pagina's):
  afgewezen. Health's bestaande "ghost"-knopvariant en de FinalCta-opzet
  zijn al in lijn met de onderliggende contractregels (één gouden
  primair, rustige secundair); een verplichte identieke component overal
  zou een breed redesign zijn, wat de opdracht expliciet uitsluit.
- **AnalyticsConsent.tsx aanpassen om `data-cta`-clicks te meten**:
  afgewezen zolang de privacyverklaring-tegenstrijdigheid open staat
  (zie hierboven) — meer trackinglogica toevoegen aan een component die
  mogelijk sowieso weg moet, is de verkeerde volgorde.

## Aandachtspunten voor de volgende agents

- **Voor Roberto/Codex (releasegoedkeuring):** los eerst de
  privacyverklaring-vs-analytics-tegenstrijdigheid op (zowel hier als op
  Legal) vóór productie-uitrol; het is dezelfde vraag op beide sites.
- **Voor AGY:** visuele controle van `StickyCta` op echte mobiele
  viewportbreedtes (safe-area, contrast tegen `bg-background` in beide
  merken); en van de nieuwe Hero-CTA-rij (labelbreedte bij lange
  vertalingen in `en.ts`).
- **Voor Aider (Health-specifieke conversie/regressie):** `CtaPair`
  staat klaar in `src/components/ui/CtaPair.tsx` voor hergebruik op
  andere pagina's als daar een vergelijkbare CTA-inconsistentie wordt
  gevonden; `getCtaContract(locale)` is de enige plek waar labels/
  bestemmingen wonen.
- **Voor Hermes (eindcontrole):** bevestig dat `/en/werkwijze` en
  `/en/contact` bestaan voor beide locales (gecontroleerd in de build
  hierboven — beide aanwezig).

## Rapportagestatus

- **Gebouwd**: ja.
- **Gecommit**: ja, op `claude/v2-cta-contract-health-20260913`.
- **Gepusht**: ja.
- **Gemerged**: nee.
- **Gedeployed**: nee.
- **Live bewezen**: nee — niets van dit werk is live.
