# REZA DESIGN SYSTEM V3 (Single Source of Truth)

> **Status:** Definitief / Actueel (v3.0.0)  
> **Datum:** 6 september 2026  
> **Eigenaar:** Antigravity (Pair Programming met Roberto)  
> **Geldig voor:** REZA Legal (Website & App), REZA Health & Performance (Website & App), REZA Jarvis (UI & Solutions Control Plane).

---

## 1. Ontwerpfilosofie & Positionering

REZA hanteert een **"Dark-First, Discrete Luxury & Architectural Restraint"** designtaal. Het designsysteem weerspiegelt gezag, intellectuele precisie, medische/fysiologische integriteit en technologische discipline.

### Kernprincipes:
1. **Dark-First Discipline**: Alle REZA-producten zijn exclusief donker ontworpen. Er is géén light mode toggle; lichtgrijze of witte paginavelden zijn merktechnisch uitgesloten.
2. **Extreme Restraint & Zero AI-Glow**: Geen zwevende paarse/blauwe gradients, geen "AI sparklers", geen neon borders en geen decoratieve visualisaties die de inhoud verdringen.
3. **Echte Status vs. Verzonnen Badges**: Statuscapsules tonen uitsluitend feitelijke domeinen (bijv. AVG, Auteursrecht, Privacyrecht, AI-wetgeving) of bewezen systeemstatussen (WAITING_APPROVAL, LIVE, SYNTHETIC). Geen verzonnen "100% compliant" of "AI Powered" badges.
4. **Editorial Typografisch Ritme**: Koppen ademen rust en autoriteit uit via Playfair Display; bodytekst is strikt begrensd op maximaal 65 karakters per regel (`max-w-[65ch]`) met royale regelafstand (`line-height: 1.75`).
5. **Tactiele Diepte zonder Schaduwen**: Vlakken onderscheiden zich door 1px hairlines (`rgba(255, 255, 255, 0.08)`) en subtiele oppervlaktinten (`--surface-tint: rgba(255, 255, 255, 0.02)`), nooit door zware drop-shadows.

---

## 2. Kleurenpalet & Productaccenten

Het kleurensysteem rust op een gedeelde nobele basis (Obsidiaan + Metallic Goud) met bewuste, functionele nuances per productlijn:

### 2.1 Gedeelde Basis (Ecosysteem Standaard)
| Token | CSS Variabele | Hex / RGBA | Betekenis & Gebruik |
|---|---|---|---|
| `gold` | `--gold` | `#D4AF37` | Primair metallic goud accent: eyebrows, primaire CTA, focusringen |
| `gold-light` | `--gold-light` | `#E5C158` | Goud hover state op knoppen en actieve links |
| `gold-border` | `--gold-border` | `#8A6D29` | Gedempte gouden rand voor geselecteerde kaarten en quotes |
| `gold-hairline`| `--gold-hairline` | `rgba(212, 175, 55, 0.12)` | Subtiele 12% gouden hairline voor navigatiecapsules |
| `border` | `--border` | `rgba(255, 255, 255, 0.08)` | Subtiele hairline divider tussen secties en kaarten |
| `border-strong`| `--border-strong`| `rgba(255, 255, 255, 0.42)` | Invoerveldranden conform WCAG 2.2 SC 1.4.11 (≥ 3:1) |

### 2.2 REZA Legal (Website & App)
*The Sovereign Authority — Gezaghebbend, juridisch, architecturaal.*
- `--background`: `#060C14` (Obsidian Navy)
- `--surface`: `#0F172A` (Surface / Card Dark)
- `--foreground`: `#FFFFFF` (Text Primary)
- `--muted-foreground`: `#94A3B8` (Secundaire bodytekst, ~7.2:1 contrast)
- `--subtle-foreground`: `#C5A880` (Taupe Muted metadata / quotes, ~5.8:1 contrast)
- `--statutory-blue`: `#3B82F6` (Wettelijke compliance & jurisprudentie annotaties)
- `--error`: `#D97A6F` (Gedempte foutstatus)

### 2.3 REZA Health & Performance (Website)
*The Private Atelier — Rust, fysiologische precisie, discrete luxe.*
- `--background`: `#0B0C0E` (Deep Velvet Obsidian)
- `--surface`: `#111317` (Atelier Surface Dark)
- `--foreground`: `#EAEAEA` (Been-wit, nooit zuiver hard wit)
- `--muted-foreground`: `#9A9A9A` (Muted copy, > 4.5:1 contrast)
- `--subtle-foreground`: `#838383` (Kolomkoppen, metagegevens, > 4.5:1 contrast)
- `--gold-border`: `#D4AF37` (Zichtbare 1px rand op actieve staat)

### 2.4 REZA Health (Strength Log App)
*High-Contrast Gym Precision — Getest onder fel sportschoollicht en snelle bediening.*
- `--background`: `#0E0F11` / `#121212` (Charcoal Gym Canvas)
- `--surface`: `#141518` / `#1F1F1F` (Kaarten en log-invoer)
- `--foreground`: `#FFFFFF` (Maximale afleesbaarheid)
- `--muted-foreground`: `#B7B7B7`
- `--subtle-foreground`: `#7F7F7F`
- `--primary`: `#D4AF37` (Goud actieknoppen; actieve knoptekst `#121212`)

### 2.5 Jarvis (UI & Solutions Control Plane)
*Mission Control Orchestrator — Realtime telemetrie, 7-inspectievragen, read-only poort.*
- `--bg`: `#0B0F0E` (Obsidian Navy / Emerald Dark)
- `--surface`: `#121816` (Cockpit Surface)
- `--surface-elevated`: `#18221F` (Metric boxen en log items)
- `--border`: `#23332D` (Dark hairlines)
- `--text`: `#E5EDE9` (High-contrast mint-white)
- `--text-muted`: `#859E94`

---

## 3. Typografie

| Font Rol | Lettertype | Waar toegepast | Waarom gekozen |
|---|---|---|---|
| **Editorial Serif** | `Playfair Display` | Koppen (`h1`, `h2`), Display headlines | Geeft gezag, klassieke betrouwbaarheid en boutique-esthetiek (Legal & Health Web) |
| **Humanist Sans** | `Plus Jakarta Sans` | Bodytekst, navigatie, formulieren, App UI | Warme, humanistische rondingen; uitmuntende afleesbaarheid op schermen (Health Web/App & Jarvis) |
| **System Sans** | `Inter` | Bodytekst en navigatie Legal | Neutrale, sobere precisie passend bij juridische contracten en scans |
| **Telemetry Mono** | `JetBrains Mono` | Datums, timestamps, statusstempels, inspectiecodes, protocol-indices | Vaste letterbreedte voorkomt verspringen bij realtime datastromen |

### Typografische Schaal & Ritme
- `text-xs`: `0.8125rem` (13px) — Eyebrows, metagegevens, footer
- `text-sm`: `0.9375rem` (15px) — Knoppen, badges, inspectielabels
- `text-base`: `1.0625rem` (17px) — Standaard leesletter (optimaal comfort op donker fond)
- `text-lg`: `1.1875rem` (19px) — Bento grid titels, callouts
- `text-xl`: `1.3125rem` (21px) — Subkoppen (`h3`)
- `text-2xl` t/m `text-6xl`: Dynamische fluid schaling via `clamp()`:
  - `--text-2xl`: `clamp(1.5rem, 1.4rem + 0.5vw, 1.75rem)`
  - `--text-3xl`: `clamp(1.875rem, 1.65rem + 1.1vw, 2.375rem)`
  - `--text-4xl`: `clamp(2.25rem, 1.85rem + 2vw, 3.25rem)`
  - `--text-5xl`: `clamp(2.75rem, 2.1rem + 3.2vw, 4.25rem)`
  - `--text-6xl`: `clamp(3.25rem, 2.3rem + 4.8vw, 5.5rem)`

---

## 4. Spacing, Layout & Ritme

1. **Sectieritme**:
   - `--space-section-y`: `clamp(3.5rem, 3rem + 3vw, 7rem)` (ruim, redactioneel ademend).
   - `--space-section-y-tight`: `clamp(2.5rem, 2.2rem + 1.6vw, 4rem)` (dashboardpanelen).
2. **Leesbreedte (Reading Rhythm)**:
   - Paragrafen zijn begrensd op `max-w-[65ch]`. Dit garandeert optimale ooglopen bij 1.75 line-height op grote monitoren.
3. **Bento Layouts**:
   - Asymmetrische grids (bijv. 1 brede card links + 2 gestapelde cards rechts) i.p.v. monotone 2x2 of 3x3 tegelmuren.
4. **Bedieningsgrootte (Touch Targets)**:
   - Web: Knoppen en interactieve items minimaal 44x44px.
   - App (Gym context): Minimaal 48x48px voor trefzekere bediening tijdens training.

---

## 5. Radius, Borders & Schaduwen

- **Radius Filosofie**:
  - REZA Legal: Scherp en architecturaal. `--radius-card: 0.75rem` (12px), `--radius-badge: 0.375rem` (6px). Geen `rounded-full` bubbels voor juridische records.
  - REZA Health Web: Vlakke glazen capsules. Floating navigation header gebruikt `rounded-full` capsulevorm met `backdrop-blur-md`.
  - REZA Health App: `--radius: 0.5rem` (8px), consistent Shadcn-token.
  - Jarvis UI: Functionele consoles. `--border-radius: 4px` tot `6px`.
- **Borders**:
  - Uniform 1px hairlines. Decoratieve borders: `rgba(255, 255, 255, 0.08)`. Interactieve borders: `rgba(255, 255, 255, 0.42)`.
- **Schaduwen**:
  - Geen zware drop-shadows. Verhoogde panelen gebruiken borders en contrastverschuivingen van het fond naar de surface (`#060C14` naar `#0F172A`).

---

## 6. Cijfers, Tabular Data & Inspectie

Voor alle telemetrie, dashboards, herhalingsaantallen en datums geldt:
- `font-feature-settings: 'tnum' on, 'zero' on` (`font-variant-numeric: tabular-nums`).
- Cijfers zijn monospaced uitgelijnd zodat tellers (zoals KPI-tellers in Jarvis of gewicht in Health App) niet dansen tijdens realtime updates.
- Tijdsaanduidingen tonen humane relatieve ouderdom ("2m geleden") gecombineerd met absolute ISO-timestamps in tooltips of subtekst.

---

## 7. Statuses & State Tokens

| Status | Kleur | Betekenis & Indicator |
|---|---|---|
| **Live / Actief** | `#22C55E` (Emerald) | Direct verbonden service met bewezen externe callbacks (`● LIVE`) |
| **Synthetisch** | `#94A3B8` (Slate) | Lokale sandbox, geëmuleerde workflow of testomgeving (`🧪 SYNTHETIC`) |
| **Fallback** | `#F59E0B` (Amber) | Bronservice offline; gegevens getoond uit in-memory cache (`⚠️ FALLBACK`) |
| **Stale Data** | `#F59E0B` (Amber) | Gegevens ouder dan de drempelwaarde (30s) (`⚠️ STALE DATA`) |
| **Waiting Approval** | `#EAB308` (Yellow) | Consequentiële actie vereist Roberto's expliciete akkoord (`⚠️ WAITING_APPROVAL`) |
| **Fout / Mislukt** | `#EF4444` (Crimson) | Mislukte webhook, contractbreuk of HTTP 500 (`✕ ERROR`) |
| **Review / Goedkeuring**| `#D4AF37` (Gold) | Read-only inspectiepoort & permanente audittrail (`READ-ONLY POORT`) |

---

## 8. Bewuste Verschillen Tussen de Platformen

| Eigenschap | REZA Legal (Web/App) | REZA Health (Web) | REZA Health (App) | Jarvis (Cockpit) |
|---|---|---|---|---|
| **Canvas Fond** | `#060C14` (Obsidian Navy) | `#0B0C0E` (Deep Velvet) | `#0E0F11` (Charcoal Gym) | `#0B0F0E` (Mission Dark) |
| **Hoofdlettertype** | Playfair Display + Inter | Playfair Display + Plus Jakarta | Plus Jakarta Sans | Plus Jakarta + JetBrains Mono |
| **Statuscapsules** | 4 rechtsgebieden (AVG, etc.) | 5 gezondheidspijlers | 5 kernfuncties | 4 flowkaarten + 7 inspectievragen |
| **Radius badges** | `0.375rem` (Scherpe recordstempel) | `rounded-full` (Zwevende capsule) | `0.5rem` (Touch target) | `3px` (Console pill) |
| **Interactie Model**| Discreet, CTA-rust | Redactioneel informatief | Haptisch / Direct loggen | Read-only inspectie + Human gate |

---

## 9. Toegankelijkheid, Contrast & Motion

1. **WCAG 2.2 AA Contrast**:
   - Alle tekstkleuren (`--foreground`, `--muted-foreground`, `--subtle-foreground`) zijn berekend tegen de donkere achtergrond en halen minimaal 4.5:1 (kleine tekst) of 3.0:1 (grote tekst en grafische grenzen).
   - Invoervelden hebben `--border-strong` met minimaal 3:1 contrast tegen de achtergrond.
2. **Prefers-Reduced-Motion**:
   - Op alle platformen is de volgende override verplicht en actief:
     ```css
     @media (prefers-reduced-motion: reduce) {
       *, *::before, *::after {
         animation-duration: 0.01ms !important;
         animation-iteration-count: 1 !important;
         transition-duration: 0.01ms !important;
         scroll-behavior: auto !important;
       }
     }
     ```
3. **Toetsenbordbediening**:
   - Focus-visible ringen zijn altijd zichtbaar in goud (`outline: 2px solid var(--gold); outline-offset: 2px;`).
   - Sneltoetsen zijn consistent gedocumenteerd (bv. `R` voor verversen, `?` voor sneltoetsenhulp).

---

## 10. Visueel Bewijs & Screenshots

Hieronder de actuele representaties van de drie hoofdplatformen:

````carousel
![REZA Legal Homepage](/Users/robertodjalo/.gemini/antigravity-cli/brain/4cfe6ef2-26dd-45ce-ad59-142443f740e0/screenshots/reza_legal_home.png)
<!-- slide -->
![REZA Health & Performance Homepage](/Users/robertodjalo/.gemini/antigravity-cli/brain/4cfe6ef2-26dd-45ce-ad59-142443f740e0/screenshots/reza_health_home.png)
<!-- slide -->
![Jarvis Solutions Control Plane](/Users/robertodjalo/.gemini/antigravity-cli/brain/4cfe6ef2-26dd-45ce-ad59-142443f740e0/screenshots/jarvis_cockpit_populated.png)
````

---
*Vastgesteld namens het REZA AI & Design Team — Antigravity, 6 september 2026.*
