# Redesign "Het Folio": eindrapport

REZA Health & Performance · 14 oktober 2026 · branch `claude/vibrant-allen-cdhn8e` · basis `main` @ `b527141`
Status: **lokaal gecommit, niet gepusht, niet gepubliceerd.** Niets gaat live zonder akkoord van Roberto.

## Wat er ligt

| Onderdeel | Waar |
| --- | --- |
| De redesign zelf | alle routes NL/EN: home, Over REZA, Begeleiding, Werkwijze, bibliotheek + 169 studiepagina's, artikelen, Strength Log, Maaltijdbriefing, contact/proefles, juridisch, 404, fout- en laadstaten, menu, footer |
| Audit, conflictregister, drie richtingen en de keuze | `REDESIGN_AUDIT.md` |
| Canoniek ontwerpsysteem (gelijk aan de code) | `DESIGN.md` ↔ `src/app/globals.css` |
| Content ledger met zero-loss-rapport | `CONTENT_MIGRATION_LEDGER.md` (§11) |
| QA-rapport: routes, viewports, tests, toegankelijkheid, performance, SEO, beperkingen | `REDESIGN_QA_REPORT.md` |
| Fotoshoot-brief | `docs/fotoshoot-brief.md` |
| Screenshots voor en na | `docs/redesign/screenshots/voor/` en `na/` |

## De keuze in één alinea

Van de drie richtingen (Folio, Trainingslogboek, warm documentair) is **Het Folio** gekozen: de site leest als het
dossier dat REZA voor een cliënt bijhoudt. Er zijn hoofdstukken met een kantlijn, feiten staan als rijen "label —
waarde", een maatlat markeert wat gemeten wordt en een statusregel zegt bij alles of het vaststaat, een voorbeeld is
of nog komt. Het signatuurelement is het **Performance Folio** in de hero: vijf pijlers die samenkomen in één plan,
de zes stappen en de live stand van de bibliotheek. Kleur-DNA, logo, naam en waarden zijn gebleven. Koppen staan nu
in Newsreader in plaats van Playfair (rechte cijfers, gemaakt voor schermlezen). Goud is alleen nog het signaal voor
de gratis proefles.

## Wat aantoonbaar beter is

| | Vóór | Na |
| --- | --- | --- |
| Proeflesknop op 390×667 | onder de vouw (717 px) | in het eerste scherm (448–500 px) |
| Mobiele homepage | 10.520 px, 9 secties, Roberto op plek 7 | 9.201 px, 8 hoofdstukken, Roberto in de hero en op plek 3 |
| Inhoud zonder JavaScript | 13 secties verborgen; bibliotheek alleen client-side | alles direct zichtbaar; 169 studies in de HTML |
| Formulier | 15px velden, randen 1,2:1, geen focus naar fouten, `form_submit` bij elke klik | 17px, randen 4,2:1, foutoverzicht met focus, conversie pas na geslaagde verzending |
| Mobiel menu | geen scroll-lock, geen focusbeheer, knop 40 px | scroll-lock, focusval, Escape, ≥44 px |
| Lighthouse A11y | 91–100 | 100 op 11 routes |
| Lighthouse Performance (mediaan) | 93–95 | 91–99 |
| Overdracht studiepagina | 708 kB (JS 388 kB) | 431 kB (JS 180 kB) |
| Tests | 295 | 304, alle groen |

## Wat niet (volledig) is gehaald

- **LCP ≤2,5 s in de Lighthouse-simulatie** alleen op Contact (2,2 s, mediaan). Elders 2,4–3,3 s; vóór de redesign 2,8–3,2 s.
  In de browser is LCP 0,13–0,18 s. Velddata na deployment moeten het bevestigen.
- **Geen schermlezertest** (VoiceOver/NVDA), geen Safari/Firefox, geen meting op productie of een preview.
- **Geen foto's.** Bewust: er zijn geen echte. De brief ligt klaar.
- Een tweede onafhankelijke review van de eindstand is niet gedaan.

Dit is geen "10/10". Het is een sterk verbeterde, gemeten basis die pas af is na Roberto's review, echte foto's en
velddata.

## Beslissingen voor Roberto (vóór livegang)

1. **Navigatie:** Strength Log van los hoofditem (uw besluit van 6 oktober) naar "Kennis & tools", met Over REZA als
   derde hoofditem. Labels "Begeleiding & Diensten" → "Begeleiding", "Blog" → "Artikelen", "Onderzoeken" →
   "Onderzoeksbibliotheek". Akkoord of terug?
2. **Paginatitels:** zes pagina's per taal gebruiken nu hun eigen (al bestaande) meta-titel en -beschrijving; de
   studiepagina's zeggen "Onderzoeksbibliotheek". Kan de vindbaarheid tijdelijk raken.
3. **E-mailadres** `info@rezahealthandperformance.nl` zichtbaar op contact en in de footer: actief en gewenst?
4. **Feiten:** duur "jarenlang jurist" / "al jaren ondernemer"; "de meeste mensen zijn geen beginners"; wie de
   sessies geeft; status Maaltijdbriefing; de hero-regel "voor volwassenen met een vol leven".
5. **Engelse Begeleiding-tekst** is vervangen door een vertaling van de Nederlandse (de oude Engelse tekst bevatte
   onbebronde claims).

Volledige lijst: `CONTENT_MIGRATION_LEDGER.md` §9 en §11.

## Volgende stappen

1. Akkoord om de branch te pushen, daarna een Vercel-preview bekijken op telefoon en desktop.
2. Bovenstaande beslissingen; aanpassingen zijn klein (woordenboeken).
3. Eén ronde VoiceOver op iPhone en een blik in Safari.
4. Fotoshoot volgens de brief; daarna beelden plaatsen en opnieuw meten.
5. Na livegang: LCP en conversie (proefles-aanvragen) volgen in echte data.
