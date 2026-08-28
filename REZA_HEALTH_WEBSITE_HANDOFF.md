# REZA Health & Performance Website — Handoff: Visuele verfijningsronde

| | |
|---|---|
| **Uitgevoerd door** | Claude Code — Primary Builder (JARVIS Orchestratie Systeem) |
| **Datum** | 2026-08-22 |
| **Bron van waarheid** | `REZA_HEALTH_WEBSITE_VISUAL_AUDIT.md` (Gemini, Visual Excellence Agent, 21-08-2026) |
| **Concept** | The Private Atelier — ongewijzigd, alleen scherpere uitvoering |

---

## 1. Wat is gewijzigd

Alle vier concrete actiepunten uit de audit zijn geïmplementeerd als gerichte
token-/waarde-aanpassingen, geen redesign. Elke wijziging is inline
gedocumenteerd op de plek zelf (`globals.css`, `DESIGN.md`) met verwijzing naar
de audit, in lijn met hoe dit project eerdere bewuste pivots vastlegt.

### 1.1 Mobiele sectie-spacing (auditpunt 1)
`--space-section-y` en `--space-section-y-tight` in `globals.css` hadden een
ondergrens die afweek van wat `DESIGN.md` al beschreef (`spacing.xl`/80px op
mobiel). Op mobiel lag de sectie-afstand (was: 56px) daardoor dicht bij de
vaste interne kop→grid-afstand (`mt-12`, 48px) — vandaar het "compacte lijst"-
gevoel dat de audit signaleerde.

- `--space-section-y`: ondergrens 56px → **80px** (= `spacing.xl`), bovengrens
  ongewijzigd op 160px. Curve aangepast van `clamp(3.5rem, 2rem + 6vw, 10rem)`
  naar `clamp(5rem, 3.5rem + 5vw, 10rem)`.
- `--space-section-y-tight`: ondergrens 40px → **56px**, bovengrens
  ongewijzigd op 96px. Curve aangepast van `clamp(2.5rem, 1.8rem + 3vw, 6rem)`
  naar `clamp(3.5rem, 2.5rem + 3.5vw, 6rem)`. Dit token raakt de meeste
  binnenpagina's (werkwijze, onderzoeken, over-reza, begeleiding,
  strength-log gebruiken vrijwel uitsluitend `rhythm="tight"`), dus dit is de
  wijziging met de breedste praktische impact.
- Desktop-bovengrenzen (160px/96px) zijn bewust **niet** aangeraakt — de
  audit vroeg expliciet om de desktopbalans te behouden.

### 1.2 h3-typografie (auditpunt 2)
`h3` en `h4` deelden tot nu toe dezelfde `line-height: 1.15`. `h3` (uppercase,
0.14em tracking) oogde daardoor net iets te luchtig naast de Playfair-koppen.
`h3` heeft nu een eigen `line-height: 1.1`; `h4` blijft op 1.15. Bijgewerkt in
zowel `globals.css` als `DESIGN.md` (`typography.h3.lineHeight`), conform de
eigen regel van dit project dat beide gesynchroniseerd moeten blijven.

### 1.3 Card-grid consistentie (auditpunt 3)
Drie `<Card>`-grids gebruikten `gap-5` (20px, een losse ad-hoc waarde) op elk
schermformaat: Pijlers (home), Vorm (home) en de begeleidingsvorm-grid
(`/begeleiding`). Aangepast naar `gap-6 sm:gap-8` (24px → 32px) zodat de
negatieve ruimte tussen kaarten dezelfde schaal volgt als de kaart z'n eigen
binnenpadding (`Card` = `p-6 sm:p-8`), in plaats van een ongerelateerd getal.
De grotere index-lijst-gaps in ForWho/Method zijn bewust **niet** aangepast —
dat is een ander, al bestaand patroon (index-lijst i.p.v. kaartgrid, zie
`DESIGN.md` Do's/Don'ts) en viel buiten wat de audit als inconsistent
aanmerkte.

**Interpretatiekeuze, expliciet gemaakt:** de audit vroeg letterlijk om de
kaart-gap "identiek aan de verticale afstand tussen secties" te maken. Dat
letterlijk uitvoeren (56–160px gap tussen kaarten) zou de grids visueel laten
uiteenvallen — dat is tegen zowel "geen grote redesign" als de intentie van de
audit zelf (consistente, niet overdreven negatieve ruimte). Geïnterpreteerd
als: de gap moet een systematische, token-afgeleide waarde zijn in plaats van
een losse ad-hoc waarde — vandaar de koppeling aan de kaart-padding-schaal.
Als dit niet de bedoelde lezing is, hoor ik dat graag terug.

### 1.4 Filmkorrel op retina-schermen (auditpunt 4)
Nieuwe `@media (min-resolution: 2dppx), (-webkit-min-device-pixel-ratio: 2)`-
regel in `globals.css`: dekking van de `body::before`-filmkorrel-overlay
verlaagd van 3,5% naar **2,5%** op high-density schermen. Standaardschermen
(1x) blijven ongewijzigd op 3,5%. Zelfde SVG/techniek, geen nieuwe assets.

---

## 2. Geraakte bestanden

| Bestand | Wijziging |
|---|---|
| `src/app/globals.css` | `--space-section-y`, `--space-section-y-tight`, h3/h4 line-height gesplitst, retina-mediaquery voor filmkorrel |
| `DESIGN.md` | `typography.h3.lineHeight` 1.15→1.1 + nieuwe sectie "Herziening 21-08-2026 — Gemini visuele audit" met volledige motivatie |
| `src/components/home/Pillars.tsx` | Card-grid `gap-5` → `gap-6 sm:gap-8` |
| `src/components/home/Vorm.tsx` | Card-grid `gap-5` → `gap-6 sm:gap-8` |
| `src/app/[locale]/begeleiding/page.tsx` | Vorm-grid `gap-5` → `gap-6 sm:gap-8` |

Niet gewijzigd (bewust buiten scope): `ForWho.tsx`, `Method.tsx`,
`Science.tsx`, `AchterReza.tsx` en alle overige pagina's — geen van de vier
auditpunten raakte deze bestanden aantoonbaar.

---

## 3. Testresultaat

| Check | Resultaat |
|---|---|
| `npm run lint` (ESLint) | ✅ Geen fouten, geen waarschuwingen |
| `npm run build` (`next build`, inclusief TypeScript-check) | ✅ Geslaagd — 339 pagina's gegenereerd, geen fouten |
| Responsive gedrag | ⚠️ **Niet visueel geverifieerd** — de Chrome-browserextensie was niet
verbonden in deze sessie, dus geen live screenshot op mobiel/desktop-
breedtes mogelijk. In plaats daarvan zijn de nieuwe `clamp()`-curves
handmatig doorgerekend (zie onderstaande tabel) om te bevestigen dat de
mobiele ondergrens daadwerkelijk 80px/56px raakt en de desktop-bovengrens
(160px/96px) ongewijzigd blijft. **Aanbevolen:** vóór deze wijziging naar
productie gaat, kort handmatig doorlopen op een echt mobiel scherm en op
een retina-scherm (of via devtools-toestelemulatie) — met name de
homepage (Pijlers/Vorm-secties) en één binnenpagina (bv. `/nl/werkwijze`). |
| Productieserver lokaal | ✅ `next start` gestart, `/nl` gaf HTTP 200 |

**Doorrekening `--space-section-y` (mobiel → desktop):**
| Viewportbreedte | Vóór | Nu |
|---|---|---|
| 375px (telefoon) | 56px | **80px** |
| 768px (tablet) | ~87px | ~94px |
| 1280px (desktop) | ~109px | 120px |
| 1920px (breed) | ~147px | 152px |

**Doorrekening `--space-section-y-tight` (raakt vrijwel elke binnenpagina):**
| Viewportbreedte | Vóór | Nu |
|---|---|---|
| 375px (telefoon) | 40px | **56px** |
| 768px | ~53px | ~67px |
| 1280px | ~70px | ~85px |
| ≥1600px (max bereikt) | 96px | 96px (ongewijzigd) |

---

## 4. Commit

Alle bovenstaande bestanden zijn samen met de audit zelf (`REZA_HEALTH_WEBSITE_VISUAL_AUDIT.md`)
gecommit op de huidige branch — zie git-log voor de exacte commit (boodschap
verwijst naar dit handoff-document en de vier auditpunten). Er is niet
gepusht; dat is een aparte, expliciete stap.

---

## 5. Volgende aanbevolen stap

1. **Visuele verificatie inhalen** — deze sessie kon niet visueel testen
   (browserextensie niet verbonden). Vóór verder bouwen: kort handmatig
   controleren op een echt mobiel toestel en een retina-scherm dat de
   spacing/typografie/filmkorrel-aanpassingen het beoogde effect geven en
   niets breekt (met name de 5-koloms Pijlers-grid op `sm`-breedte, waar de
   grotere `gap-8` het krapst zit).
2. **Interpretatiekeuze bij auditpunt 3 laten bevestigen** (zie §1.3) — als
   Gemini/Roberto de letterlijke lezing bedoelden, is een vervolgronde nodig
   met een expliciet besluit over hoe dat zonder layout-breuk kan.
   Anders: bevestigen dat de huidige lezing volstaat en dit puntje sluiten.
   Interessante vervolgstap.
3. **Pushen** naar de remote branch zodra bovenstaande visuele check is
   gedaan — nu bewust nog niet gedaan.
4. Eventueel: dezelfde retina-filmkorrel-correctie en h3-lineHeight-notitie
   ter overweging meegeven aan de REZA Health App-repo (`reza-health-app`),
   die volgens `DESIGN.md` momenteel nog op de oudere (11-aug) tokenset
   draait en dus niet automatisch meeprofiteert van deze verfijningen.

---

*Dit document volgt de audit (`REZA_HEALTH_WEBSITE_VISUAL_AUDIT.md`) als bron
van waarheid voor deze ronde. Geen grote redesign uitgevoerd; concept "The
Private Atelier" ongewijzigd.*
