# Menselijke eindcontrole: Telegram-goedkeuring -> callback -> agenda

**Status: nog niet uitgevoerd (T68, B19).** Alleen Roberto met directe bediening. Claude klikt de knop niet en zet deze rij niet op groen zonder het bewijs hieronder.

## Welke goedkeuring kiezen

Kies de wachtende **SchedulerFlow-goedkeuring (n8n-uitvoering 200)**. Reden (afleiding uit eerder bewijs, geen zekerheid): alleen de Scheduler-route maakt een agenda-evenement na goedkeuring. In uitvoering 127 (26-09) ontstond het evenement `REZA · intakegesprek (SchedulerFlow)` vanuit die route; in de ClientFlow-uitvoeringen 144 en 156 liep de agenda-node niet. Goedkeuring 203 (CommerceFlow, testconnector) en 209 (ClientFlow) wijzigen geen agenda; gebruik ze niet voor deze controle.

## Stappen

1. **Vooraf vastleggen:** tijdstip (Europe/Amsterdam) en het aantal evenementen in de testagenda op de datum van het voorstel (scherm of lijst).
2. Open in Telegram het bericht dat bij uitvoering 200 hoort en tik **zelf** op Goedkeuren. Kies niets anders; laat 203 en 209 ongemoeid.
3. **In n8n** (uitvoering 200 -> status Succeeded): controleer dat deze nodes zijn uitgevoerd: beslissing gelezen, autorisatie van de reviewer via Lead Desk (bevoegd), beslissing naar het bronsysteem (HTTP 200), Google Agenda-afspraak (HTTP 200), bevestigingsbericht in Telegram.
4. **In de agenda:** het nieuwe evenement is zichtbaar met het gekozen tijdslot. Maak een scherm; toon geen adressen of tokens.
5. **Backend (via Codex):** GET /approvals/:id voor deze approval toont status approved; noteer notificationStatus en notificationAttempts (levert bewijs voor T61).
6. **Opruimen:** verwijder het testevenement; laat Codex de flowrecords van 200, 203 en 209 opruimen en tellen (T58). Wil je de andere twee goedkeuringen niet laten verlopen (zeven dagen), kies dan bewust Afwijzen of laat Codex ze annuleren; ook dat is een eigen klik van Roberto.

## Vast te leggen (invullen)

| Veld | Waarde |
|---|---|
| n8n-uitvoering-ID | |
| Tijdstip klik (Europe/Amsterdam) | |
| Gekozen goedkeuring | |
| Autorisatiestap bevoegd (ja/nee) | |
| Beslissing naar bronsysteem (HTTP-status) | |
| Google Agenda-afspraak (HTTP-status) | |
| Evenement zichtbaar in agenda (ja/nee, scherm) | |
| Telegram-bevestiging ontvangen (ja/nee) | |
| notificationStatus / attempts na afloop | |
| Testevenement verwijderd (ja/nee) | |
| Resultaat (geslaagd / mislukt, met reden) | |

Geef de ingevulde tabel terug; dan werk ik T68, T22, T59, T61, T39, B4, B16 en B19 bij op basis van dat bewijs. Bij een mislukking noteer ik die als bevinding.
