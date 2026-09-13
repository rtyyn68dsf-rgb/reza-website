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
