# REZA Health & Performance — website

Marketingwebsite voor REZA Health & Performance. Los project van
[reza-app](../reza-app) (de REZA Strength Log-app), met bewust gedeelde
merk-tokens (zwart + metallic/champagne goud).

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- Hosting: Vercel (Pro-tier)
- Domein: `rezahealthandperformance.nl`

## Status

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

## Development

```sh
npm install
npm run dev
```

## Update log

Zie [`UPDATE-LOG.md`](./UPDATE-LOG.md) voor de centrale, chronologische log
van audits, bevindingen en wijzigingen (masterprompt `AGENTS.md`, sectie 15).

## Bronnen (Notion)

- 🌐 REZA — Website (Masterbriefing + Foutenpreventie & Quality Control)
- 💻 Claude Code — REZA Website Masterbriefing
- 🗺️ REZA — Website Plan van Aanpak (Bouwvolgorde voor Claude Code)
- 📝 Notulen — REZA | Besluiten & Voortgang
