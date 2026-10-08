# Aanbeveling eerstvolgende commerciële stap (update 4)

**Betalende klant: nog niet. Begeleide gratis pilot: ja, onder vier voorwaarden.**

Wat sinds update 2 is veranderd: alarmketen bewezen (execution 168), live instellingen op de drie flows, hash/status/notificatie in de backends (code, 487 tests door Claude gedraaid, rooktest ClientFlow), configuratiegrens, legacy uit MCP, bewakingsregel gerepareerd. Wat blijft: live negatieve paden, Telegram-reviewer, productie op een open PR, en de gebundelde externe test.

## Voorwaarden voor de pilot (één Health-lead, Roberto beoordeelt elke goedkeuring)

1. **PR 16 naar main** (B15), zodat de volgende uitrol de hardening niet terugdraait.
2. **Pakket A en B hieronder uitgevoerd en groen.** Zonder externe berichten.
3. **Pakket 1 en 2 uitgevoerd en groen**, met expliciete toestemming (berichten).
4. **Roberto is de enige reviewer** zolang de Telegram-cockpit de vaste reviewer gebruikt (B16), en de maandagse Telegram-test is bekend (B8).

## Voorwaarden voor de eerste betalende klant

Pilot zonder onverklaard alarm gedurende een week, plus B3, B4, B5 en B16 met live negatieve bewijzen, en het draaiboek uit sectie 24.

## Testpakketten (nog niets uitgevoerd in deze ronde)

| Pakket | Doel | E-mail | Telegram | Agenda | Wie |
|---|---|---|---|---|---|
| A Intern, geen berichten | Gewijzigd voorstel -> `approval_proposal_changed`; tweede beslissing -> 409; mismatch -> `approval_case_mismatch`; onbevoegde reviewer geweigerd; T10/T11 hertest | 0 | 0 | 0 | Codex/Roberto (productiebackends); T10/T11 kan Claude zodra de n8n-koppeling verbonden is |
| B Auth, geen berichten | Ontbrekende/foute sleutel op Router, Telegram-cockpit, beslissingswebhooks en op Commerce/Scheduler/Service | 0 | 0 | 0 | Roberto of Codex |
| 1 Health via echte pagina | T37 en keten tot ClientFlow, opruiming | 2 | 2 | 0 | na toestemming |
| 2 Legal via echte pagina | T38, T47: 24u via router met execution | 2 | 0 | 0 | na toestemming |
| 3 Zelfde Legal-event 2x | T31 router-idempotentie | 0 | 0 | 0 | na toestemming |
| 5 Commerce-actie + Scheduler-afspraak | T24, B4 write-back, B11 live | 0 | 4 | 0 | na toestemming |
| 5b Agenda-evenement (optioneel) | alleen als een nieuwe agenda-run nodig is; het bestaande bewijs (execution 127) is niet herhaald | 0 | 0 | 1 (testagenda, daarna verwijderen) | alleen op nieuw expliciet verzoek |
| **Totaal externe berichten** | | **4** | **6** | **0-1** | |

Aantallen komen uit de code van de interne leadroute en de Telegram-cockpit; de publieke `/api/leads`-route staat niet in de gelezen repository, dus het aantal klantmails daar is niet geverifieerd. Discord: 0 (bewust uit). De wekelijkse ketentest stuurt daarnaast elke maandag 07:30 1 Telegram-bericht (B8).

Telegram- en agendatests zijn in deze ronde niet herhaald.
