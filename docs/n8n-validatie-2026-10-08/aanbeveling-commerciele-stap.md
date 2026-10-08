# Aanbeveling eerstvolgende commerciële stap (update 2)

**Niet starten met een betalende klant.** Het nieuwe bewijs versterkt de basis (auth 403, API-guards, 24u-deadline, agenda-run), maar sluit B1-B6 niet.

Volgorde:

1. Sluit B1-B6 (alarmketen, instellingen op drie flows, F11/F6/F7, demo-waarden, monitoringregel). Reken op 2-3 werkdagen met de juiste toegang.
2. Voer daarna de gebundelde externe test uit (hieronder) en lever Oscar het bijgewerkte pakket.
3. Begeleide pilot met één Health-lead zonder betaling (gratis proefles); jij beoordeelt elke approval.
4. Pas daarna de eerste betalende klant, met het draaiboek uit sectie 24.

## Voorstel: één gebundelde bevestiging (nog niets uitgevoerd)

Aantallen zijn afgeleid uit de code van de interne leadroute in reza-website (interne mail, bevestigingsmail, Lead Desk, router) en de Telegram-cockpit. De publieke `/api/leads`-route staat niet in deze repository; het aantal klantmails daar is dus niet door mij geverifieerd.

| Pakket | Doel | E-mail | Telegram | Agenda |
|---|---|---|---|---|
| 1 Health via echte pagina (synthetisch, eigen adres) | T37, keten tot ClientFlow, cleanup | 2 (intern + bevestiging) | 2 (vraag + bevestiging) | 0 |
| 2 Legal via echte pagina (synthetisch) | T38, T47: 24u via router met execution | 2 | 0 | 0 |
| 3 Zelfde Legal-event 2x tegen de router | T31: duplicate=true, geen 2e taak | 0 | 0 | 0 |
| 4 Auth op Router, Telegram-cockpit, beslissingswebhooks, foute sleutel op Commerce/Scheduler/Service | T16 volledig | 0 | 0 | 0 |
| 5 Commerce-actie + Scheduler-afspraak met goedkeuring | T24, T39 | 0 | 4 | 1 (testagenda; daarna verwijderen) |
| **Totaal** | | **4** | **6** | **1** |

Discord: 0 (uitgeschakeld). Daarnaast stuurt de wekelijkse ketentest elke maandag 07:30 al 1 Telegram-bericht (B8).

**Mijn advies: voer nu alleen pakket 4 uit (0 berichten).** Pakket 1, 2, 3 en 5 pas na B1-B2: anders moet je ze na de fixes toch herhalen.
