# Marketing-skills demonstratie — REZA Health & Performance (website)

**Status: CONCEPT. Niet toegepast, niet gecommit, live site ongewijzigd.**
Datum: 2026-08-30 · Doel: aantonen dat de geïnstalleerde skills werken op echt REZA-werk.
Repo stond bij het maken op branch `antigravity/health-research-filters-20260829` (van een
andere agent) — daarom bewust géén codewijziging, alleen dit conceptdossier.

**Toegepaste, daadwerkelijk geladen skills bij dit concept:**
- `marketing-skills:copywriting` — herschrijven hero
- `marketing-skills:copy-editing` — aanscherpen lead
- `reza-editorial` — REZA-toon, u-vorm, eerlijke data, geen superlatieven/streepjes
- `frontend-design:frontend-design` — designvoorstel binnen de bestaande tokens
- `.agents/product-marketing.md` (v1, vandaag gemaakt) — als merkcontext

Rol-eigenaar in het 7-rollenmodel: **reza-nl-copywriter** (deel 1+3) en
**reza-art-direction-merkbewaking** (deel 2 + de merk/feitencheck).

---

## Deel 1 — Herschreven tekstsectie (voor / na)

**Sectie:** homepage-hero. Bron: `src/i18n/dictionaries/nl.ts` → `home.hero`
(en de parallel in `en.ts`). **Nu niet aangepast** — dit is het voorstel.

### Voor

| Sleutel | NL (huidig) |
|---|---|
| `title` | **Perfectie in begeleiding.** |
| `titleAccent` | Voor u. Voor wie op u rekent. |
| `lead` | Individuele begeleiding in kracht, gezondheid en herstel. Uitsluitend 1-op-1 of 1-op-2, altijd op basis van uw uitgangspunt en niet op basis van een schema dat toevallig voorhanden was. |

### Bezwaar

"Perfectie" is een holle superlatief: niet te onderbouwen, en het botst met de eigen
merktoon (nuchter, terughoudend — REZA begeleidt *bewust minder* mensen dan mogelijk).
`reza-editorial` en `.agents/product-marketing.md` → *Words to avoid* noemen "perfectie"
expliciet. De rest van de site vermijdt dit soort taal wél consequent; de hero is de
uitzondering.

### Na (voorstel)

| Sleutel | NL (voorstel) | Waarom |
|---|---|---|
| `title` | **Begeleiding die om u heen wordt gebouwd.** | Concreet i.p.v. superlatief. Echoot de `forWho`-belofte ("Het programma wordt daaromheen gebouwd, niet andersom") → interne consistentie. Actieve formulering. |
| `titleAccent` | Voor u. Voor wie op u rekent. | Ongewijzigd — dit is sterk en persoonlijk, en dekt de tweede doelgroepreden ("een reden die verder gaat dan uzelf"). |
| `lead` | Individuele begeleiding in kracht, gezondheid en herstel. Uitsluitend 1-op-1 of 1-op-2, opgebouwd vanuit uw uitgangspunt — niet vanuit een schema dat toevallig voorhanden was. | Iets strakker; "opgebouwd vanuit uw uitgangspunt" sluit aan op de nieuwe titel. |

Let op: het gedachtestreepje in de lead staat *in lopende zin als leesteken*, niet als
decoratief koppelstreepje in een kop — dat is toegestaan. Wil je het weg, dan:
"…opgebouwd vanuit uw uitgangspunt. Niet vanuit een schema dat toevallig voorhanden was."

### Engelse parallel (voor `en.ts`, dezelfde wijziging)

| Sleutel | EN (voorstel) |
|---|---|
| `title` | Coaching built around you. |
| `titleAccent` | For you. For those who count on you. |
| `lead` | Individual coaching in strength, health and recovery. One-on-one or one-on-two only, built on your starting point — not on a schedule that happened to be lying around. |

### Overdracht naar implementatie (niet nu uitgevoerd)

Alleen deze sleutels wijzigen: `home.hero.title` en `home.hero.lead` in
`src/i18n/dictionaries/nl.ts` **en** `en.ts`. `titleAccent` blijft. `Hero.tsx` hoeft niet
mee (rendert `hero.title`/`hero.lead` ongewijzigd). Dictionary-pariteitstest
(`src/i18n/__tests__/dictionaries.test.ts`) blijft groen: zelfde sleutels, alleen andere
waarde. Reviewer: Roberto.

---

## Deel 2 — Designvoorstel (huisstijl behouden)

**Voorstel:** de rechterkolom van de hero — nu alleen het geanimeerde `HeroLogo` in een
kader — krijgt eronder een **stille onderbouwingsstrip**: drie verifieerbare feiten over
de werkwijze, als hairline-lijst. "Informatie is de decoratie" (REZA Design System Master
§1) in plaats van een leeg beeldkader.

### Waarom dit past

- Geen nieuwe tokens. Gebruikt bestaande: `--color-gold-hairline` (`rgba(212,175,55,0.12)`),
  `--radius-surface` (4px), `label-caps` (Plus Jakarta Sans, 0.8125rem, 600, tracking 0.24em),
  `body-md`, `--color-muted`.
- Geen box-shadow, geen gloed, geen gradient, geen extra animatie (`HeroLogo` blijft de
  enige beweging; respecteert `prefers-reduced-motion` zoals nu).
- Vult de "lege" rechterkolom met echte inhoud i.p.v. sfeer.
- Elk van de drie punten is navraagbaar en staat elders op de site — geen nieuwe claim.

### Schets (concept, geen productiecode)

```
┌─────────────────────────────┐
│                             │
│        [ HeroLogo ]         │   ← ongewijzigd, 4px kader, border-border
│                             │
├─────────────────────────────┤   ← 1px hairline: var(--color-gold-hairline)
│ WAT DAT CONCREET BETEKENT   │   ← label-caps, var(--color-muted)
│                             │
│ Uitsluitend 1-op-1 en 1-op-2│   ← body-md, foreground
│ Vijf pijlers, samen bekeken │
│ Bronnen openbaar, met link  │
└─────────────────────────────┘
```

```html
<!-- concept — plaatsing: onder <HeroLogo/> in de rechterkolom van Hero.tsx -->
<dl class="mt-6 border-t border-[color:var(--color-gold-hairline)] pt-5">
  <p class="text-label-caps text-[color:var(--color-muted)]">Wat dat concreet betekent</p>
  <div class="mt-3 space-y-2 text-body-md">
    <div>Uitsluitend 1-op-1 en 1-op-2</div>
    <div>Vijf pijlers, samen bekeken</div>
    <div>Bronnen openbaar, met link</div>
  </div>
</dl>
```

(Exacte classnames afstemmen op de Tailwind-v4-tokenmapping in `globals.css`; bovenstaande
gebruikt de tokennamen uit `DESIGN.md` als richtlijn.)

### Alternatief, nog minimaler

Laat het beeldkader zoals het is en zet dezelfde drie regels als één dunne hairline-strip
over de volle breedte, direct onder de hero (boven `forWho`). Zelfde tokens, nul risico
voor de kolombalans op mobiel.

### Overdracht

Naar implementator: het is puur additief in `Hero.tsx`, geen tokenwijziging, geen nieuw
component nodig. Visuele check + `prefers-reduced-motion`-check door
`reza-art-direction-merkbewaking` vóór merge. Reviewer: Roberto / Gemini (visuele regie).

---

## Deel 3 — Merkconsistentie- en feitencheck (homepage)

Uitgevoerd tegen `DESIGN.md`, `reza-editorial` en `.agents/product-marketing.md`.
Bron per bevinding: `src/i18n/dictionaries/nl.ts` tenzij anders vermeld.

| # | Bevinding | Type | Ernst | Advies |
|---|---|---|---|---|
| 1 | `home.hero.title` "Perfectie in begeleiding." | Holle superlatief — schendt merkregel | Middel | Herschrijven (deel 1) |
| 2 | `achterReza.body` claimt "Roberto is jurist" en "jarenlang … ondernemer in de sport" | Feitelijke claim over personen | Laag | Verifiëren bij Roberto; "jarenlang" mag pas concreet worden als het jaartal bevestigd is (staat al als gat in de dictionary-noot) |
| 3 | `science` / `research`: "de bronnen staan op deze site", wegingsschaal A/B/… | Feitelijke claim | Laag | Klopt met de Evidence Library-route; check dat elke pijlerbewering in de library ook echt een bron heeft (rol `reza-seo-vindbaarheid` + `reza-nl-copywriter`) |
| 4 | Geen prijs, testimonial, keurmerk of resultaatcijfer op de homepage | Correct — bewuste keuze | — | Zo houden; niet "aanvullen" met verzonnen proof |
| 5 | `meta.title` homepage bevat geen vestigingsplaats | Gemiste SEO-kans (al benoemd in de dictionary-noot) | Laag | Bij "Amersfoort" toevoegen aan titel/among-copy — nu bevestigd in `src/data/company.ts` (29-08-2026) |
| 6 | Aanspreekvorm consequent 'u', doelgroep past bij 40–70 | Correct | — | — |
| 7 | `REZA_CONTENT_MACHINE_STRATEGY.md` deel 2 mikt op "atleten/high-performers", je-vorm | Tegenstrijdigheid met de live site (40–70, u-vorm) | Middel | Handboek-deel 2 is verouderd t.o.v. de site; `reza-editorial` volgt 40–70/u-vorm. Handboek bijwerken of markeren (rol `reza-marketing-strateeg`) |
| 8 | Kleur: `STATUS.md` "#0E0F11" vs `DESIGN.md` "#0b0c0e" | Documentatie-inconsistentie | Laag | `DESIGN.md`/`globals.css` is bron van waarheid; `STATUS.md` bijwerken |
| 9 | Decoratieve verbindingsstreepjes in zichtbare tekst | Niet aangetroffen op de homepage | — | Goed; blijven weren |

**Samengevat:** de homepage is inhoudelijk sterk en eerlijk (geen verzonnen proof,
consequent u-vorm). Eén echte copy-fix (hero-superlatief), verder kleine
documentatie-opschoning en twee dingen die Roberto moet bevestigen (jaartal
ondernemerschap, en of het handboek-deel-2 herzien wordt).
