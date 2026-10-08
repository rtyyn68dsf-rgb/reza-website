# Aanbeveling eerstvolgende commerciële stap (update 5)

**Betalende klant: nog niet. Begeleide gratis pilot: ja, onder vijf voorwaarden.**

Wat sinds update 4 is bewezen: 44 lokale runtime-tests op de PR 16-backends in productiemodus slagen (opstartguard, hash/revisie, 409, notificatiestatus incl. herstart, zelfgoedkeuring, opruiming, idempotentie, consent, case-match). Daarbij is een echt defect gevonden en opgelost: de backends behandelden ontbrekende consent als opt-in. De fix zit in `pr16-consent-hardening.patch` en is nog niet uitgerold.

## Voorwaarden voor de pilot (één Health-lead, Roberto beoordeelt elke goedkeuring)

1. **Patch toepassen en PR 16 naar main** (B15, B17). Eén uitrol, daarna `npm run test:hardening-local` en de rooktest.
2. **De vijf flows weer in MCP** (B18) of bevestigen dat ze bewust uit staan. Daarna voert Claude de validatietests T10, T11, T13-T15 uit zonder externe effecten.
3. **Pakket B (auth, geen berichten)** uitgevoerd en groen.
4. **Pakket 1 en 2 (echte formulieren)** met expliciete toestemming, groen.
5. **Roberto is de enige reviewer** zolang de Telegram-cockpit een vaste reviewer gebruikt (B16), en de maandagse Telegram-test is bekend (B8).

## Voorwaarden voor de eerste betalende klant

Pilot zonder onverklaard alarm gedurende een week, B16 opgelost, de live write-back van de notificatiestatus gemeten (T61), en het draaiboek uit sectie 24.

## Testpakketten (in deze ronde niet uitgevoerd tegen productie)

| Pakket | Doel | E-mail | Telegram | Agenda | Wie |
|---|---|---|---|---|---|
| A Lokaal (gedaan) | 44 runtime-tests op PR 16-code | 0 | 0 | 0 | Claude, herhaalbaar met `npm run test:hardening-local` |
| A2 n8n-validatie | T10, T11, T13, T14, T15 met gepinde nodes | 0 | 0 | 0 | Claude, zodra de flows in MCP staan (B18) |
| B Auth, geen berichten | Ontbrekende/foute sleutel op Router, Telegram-cockpit, beslissingswebhooks, Commerce/Scheduler/Service | 0 | 0 | 0 | Roberto of Codex (directe aanroepen naar productie zijn aan Claude geweigerd) |
| 1 Health via echte pagina | T37, keten tot ClientFlow, opruiming | 2 | 2 | 0 | na toestemming |
| 2 Legal via echte pagina | T38, T47: 24u via router met execution | 2 | 0 | 0 | na toestemming |
| 3 Zelfde Legal-event 2x | T31 router-idempotentie | 0 | 0 | 0 | na toestemming |
| 5 Commerce-actie + Scheduler-afspraak | T24, T61 write-back, B4 live | 0 | 4 | 0 | na toestemming |
| **Totaal externe berichten** | | **4** | **6** | **0** | |

Telegram- en agendatests zijn niet herhaald. Aantallen komen uit de code van de interne leadroute en de Telegram-cockpit; de publieke `/api/leads`-route staat niet in de gelezen repository.
