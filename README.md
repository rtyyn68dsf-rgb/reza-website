# reza-website

Deze repo bevat twee bewust gescheiden REZA-merken, elk met een eigen
root layout, eigen design tokens en eigen route group. Geen gedeelde
styling of content tussen de twee — zie de architectuurnotitie hieronder.

## REZA Health & Performance (`/nl`, `/en`)

Marketingwebsite voor REZA Health & Performance. Los project van
[reza-app](../reza-app) (de REZA Strength Log-app), met bewust gedeelde
merk-tokens (zwart + metallic/champagne goud).

- Domein: `rezahealthandperformance.nl`
- Design tokens: `src/app/globals.css`
- Routes: `src/app/(health)/[locale]/...`

### Status

Alle 7 sitemap-pagina's (NL + EN) hebben nu echte content: Home, Over REZA,
Begeleiding & Diensten, Werkwijze, REZA Strength Log, Onderzoeken en Contact.
Contact bevat een volledige, server-side gevalideerde contactflow met
spambescherming (zie `src/lib/mailer.ts` en `.env.example`) — e-mailverzending
staat nog uit tot Zoho Mail Lite is ingericht; tot die tijd landen aanvragen
veilig in de servelogs. Bewust nog open: Over REZA mist het persoonlijke
achtergrondverhaal (placeholder in de brontekst, niet verzonnen), REZA
Strength Log noemt bewust geen status/lanceerdatum, en de Onderzoeken-selectie
is een eerste versie (4 van de 29 onderwerpen uit de kennisbibliotheek).
Zie 🗺️ REZA — Website Plan van Aanpak en 📝 Notulen in Notion voor de volledige
voortgang en openstaande punten.

## REZA Legal (`/legal`)

Marketingwebsite voor REZA Legal — juridische expertise op het snijvlak van
recht, AI en technologie. Bevindt zich nog in de brainstorm-/learningfase
(zie ⚖️ REZA Legal in Notion): geen operationele onderneming, geen
commerciële lancering. De route staat daarom op `noindex, nofollow` tot
Roberto besluit dat de site klaar is om gevonden te worden.

- Design tokens: `src/app/(legal)/legal/legal-globals.css` (Black × Platinum
  + subtiel REZA Gold accent — eigen palet, los van REZA Health)
- Routes/componenten: `src/app/(legal)/legal/...`, `src/components/legal/...`
- Status: Fase 0 — technisch fundament + design foundation + hero. De
  overige secties uit het Concept 3-mockup (werkwijze, vertrouwen/
  certificering, insights, kennismaking-CTA) volgen zodra de onderliggende
  feiten (certificeringen, contactkanaal) er zijn — bewust niet verzonnen.
- Bron: 🌐 REZA Legal — Website Concept 3 | Black × Platinum + Gold Accent
  (onderdeel van ⚖️ REZA Legal in Notion, notulen-besluit 12 augustus 2026).
- **Toekomstplan:** dit hoort volgens het notulenbesluit van 11 augustus
  2026 ("REZA Legal als afzonderlijk project") eigenlijk in een eigen,
  losstaande repository. Dat kon niet automatisch: de GitHub-integratie van
  deze sessie mag geen nieuwe repo's aanmaken (`403 Resource not accessible
  by integration`). Zie de stappen in de chat om dit later handmatig via
  GitHub te verplaatsen naar `reza-legal-website`.

## Stack (beide merken)

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4
- Hosting: Vercel (Pro-tier)

## Development

```sh
npm install
npm run dev
```

## Bronnen (Notion)

- 🌐 REZA — Website (Masterbriefing + Foutenpreventie & Quality Control)
- 💻 Claude Code — REZA Website Masterbriefing
- 🗺️ REZA — Website Plan van Aanpak (Bouwvolgorde voor Claude Code)
- ⚖️ REZA Legal (incl. Website Concept 3)
- 📝 Notulen — REZA | Besluiten & Voortgang
