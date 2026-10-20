# Actualiteitenronde — elke maandag

Vastgelegd op 13 september 2026, op basis van de werkafspraken in Notion
("REZA Content Intelligence", 27 augustus 2026) en het weekscan-format.

Bezoekers komen voor de wekelijkse update. Die belofte wordt alleen waargemaakt
met geverifieerde inhoud. Niets gaat live op basis van modeloutput alleen.

## Wat wordt er getoetst

1. REZA Legal — Kennisbank (wet- en regelgeving, officiële guidance)
2. REZA Legal — Jurisprudentiebank (nieuwe uitspraken)
3. REZA Health — Evidence library (nieuwe of gewijzigde wetenschappelijke evidence)

## Uitkomststatus per gecontroleerd record of onderwerp

- **NEW EVIDENCE** — nieuw relevant bewijs; nieuw record of kandidaat aanmaken.
- **MATERIAL CHANGE** — bestaand record moet inhoudelijk worden herzien.
- **CONFLICT** — bronnen spreken elkaar tegen; menselijke beoordeling vereist.
- **CHECKED — NO MATERIAL CHANGE** — gecontroleerd, inhoud blijft gelijk.

Ook "geen wijziging" wordt vastgelegd. Dat is de helft van de waarde: de
bezoeker ziet dat er die week echt is gekeken.

## Publicatiegate

Een onderwerp gaat pas van CANDIDATE naar APPROVED FOR WRITING als dit is
vastgelegd:

1. primaire bron (URL, ECLI, DOI of PMID)
2. publicatie- of inwerkingtredingsdatum
3. actuele status
4. kernclaim(s)
5. beperkingen en nuance
6. datum laatste verificatie
7. reviewer

Zonder deze zeven velden geen publicatie. Geen uitzonderingen.

## Flow

Research → bronverificatie → redactie → review → implementatie → deployment →
live verificatie.

## Rolverdeling

| Rol | Wie | Wat |
| --- | --- | --- |
| Onderwerpselectie | Gemini | invalshoeken en kandidaten |
| Onafhankelijke broncontrole | Perplexity / Claude | primaire bron opzoeken en tegenlezen |
| Inhoudelijke regie en eindredactie | GPT / Claude | consolidatie en publicatiebesluit voorbereiden |
| Implementatie in de website | Claude, Codex, OpenCode, AGY | binnen eigen scope, eigen worktree |
| Release- en live-verificatie | Hermes | staat het werkelijk live, kloppen de links |
| Goedkeuring | Roberto | keurt goed, levert zelf niets aan |

## Bronnen

**Juridisch:** rechtspraak.nl (ECLI), EUR-Lex en de tekst van de AI Act,
Autoriteit Persoonsgegevens, EDPB, Europese Commissie (AI Office),
Rijksoverheid voor Nederlandse wetgeving.

**Health:** PubMed als primaire bron. Alleen systematische reviews,
meta-analyses, position stands en grote RCT's; per studie de REZA
evidence rating volgens de bestaande A-D-definities.

## Oplevering

Per bank een scanrapport in `docs/actualiteit/JJJJ-MM-DD-<bank>.md` met per
onderwerp de zeven gate-velden en de uitkomststatus. De inhoudelijke wijziging
komt in dezelfde PR. Roberto merget; daarna controleert Hermes live.

## Wat nooit gebeurt

- Een datum, aantal, ECLI of effectgrootte overnemen zonder primaire bron.
- Een record wijzigen zonder de datum van laatste verificatie bij te werken.
- Publiceren op zondagavond of maandagochtend zonder dat Roberto het heeft gezien.

## Uitvoering sinds 28 september 2026 (GitHub Actions)

De ronde draait niet meer op de Mac van Roberto maar per repository als
workflow `.github/workflows/actualiteit.yml`, elke maandag 05:00 UTC:

1. **Scan** (`scripts/actualiteit/scan.py`, geen API-kosten). Legal:
   rechtspraak.nl, EUR-Lex, Staatsblad en controledata ouder dan 90 dagen.
   Health: PubMed. Het venster loopt vanaf de laatste geslaagde geplande
   ronde; ontdubbeld wordt tegen `main`, open `bot/actualiteit-*`-branches
   én eerdere rapporten in `docs/actualiteit/`, zodat wat eerder is gelezen
   niet terugkomt.
1b. **Bronnen ophalen** (`scripts/actualiteit/haal-bronnen.py`, sinds 20 oktober 2026): de officiële bronteksten van nieuwe
   signalen worden vooraf lokaal opgehaald; de beoordeling leest alleen die bestanden.
2. **Beoordeling** door Claude (Opus 5.5, via de API, met een budgetplafond)
   volgens `scripts/actualiteit/opdracht.md`, alleen als er signalen zijn.
3. **Concept-PR** `Actualiteitsronde <bank> <datum> — VEREIST JURIDISCHE/
   MEDISCHE REVIEW` met rapport en eventuele records. Merget nooit.
3b. **Rondestatus** (`scripts/actualiteit/ronde-status.mjs`): scan geslaagd, broncontrole onvolledig, beoordeling volledig,
   wacht op menselijke beslissing; na de merge `publicatiecontrole.yml`: gepubliceerd en live bevestigd. Zie
   `docs/actualiteitstoets.md`.
4. **Weekmelding** als reactie op het issue "Actualiteitsronde:
   weekmeldingen", ook bij niets nieuws en bij fouten. Een onvolledige ronde
   wordt rood en wordt de week erna ingehaald.

De kennisbank staat in REZA-Legal-App en valt nog buiten deze workflow.

## Uitvoering 24–27 september 2026 (lokaal, vervangen)

De ronde van maandag 21 september is niet uitgevoerd; er bestond geen geplande
taak die dat afdwong. Sindsdien:

1. **Scanner** (`release-evidence/weekly-maintenance/weekly_actualiteit.py` op de
   Mac van Roberto). Scant rechtspraak.nl Open Data, EUR-Lex (SPARQL,
   wijzigingshandelingen AI-verordening, AVG, Data Act, DSA), Staatsblad (SRU)
   en PubMed; ontdubbelt tegen ECLI's, PMID's en DOI's in `origin/main` en open
   actualiteit-branches; signaleert controledata ouder dan 90 dagen. Het venster
   loopt vanaf de laatste geslaagde run, dus een gemiste week wordt ingehaald.
   Schrijft `runs/<run-id>/rapport.md` + `run.json` en een regel in `log.jsonl`.
   Uitkomst NOTHING_NEW, CANDIDATES, PARTIAL of FAILED; bij PARTIAL/FAILED een
   macOS-melding en exitcode ≠ 0.
2. **Geplande taak** "REZA wekelijkse actualiteitsronde (Legal + Health)", elke
   maandag 05:00 UTC (07:00 zomertijd, 06:00 wintertijd). Draait de scanner,
   beoordeelt de signalen tegen primaire bronnen, schrijft `beoordeling.md` en
   opent alleen bij aantoonbare relevantie een DRAFT-PR met "VEREIST
   JURIDISCHE/MEDISCHE REVIEW". Merget nooit. Meldt "niets nieuws" en mislukte
   runs expliciet (push en e-mail).
3. **Review en merge** blijven bij Roberto, zoals hierboven.
