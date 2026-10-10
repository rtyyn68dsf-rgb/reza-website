# Screenshots REZA n8n-bewijs, 8 oktober 2026

Gemaakt door Roberto in zijn Chrome-sessie uit de live omgevingen. In deze map staan de vijf beelden die Claude heeft ontvangen, als verkleinde kopieën (2000 x 1168 px; de originelen zijn volgens Roberto 3024 x 1766 px).

| Nr | Bestand | Inhoud | In deze map |
|---|---|---|---|
| 01 | 01-clientflow-live-canvas.jpg | ClientFlow BDumtB0HHljbtifg | Nee, niet ontvangen door Claude |
| 02 | 02-commerceflow-live-canvas.jpg | CommerceFlow wyz3fo7YYxoZF8DJ | Ja |
| 03 | 03-schedulerflow-live-canvas.jpg | SchedulerFlow hhudgrQgy06lGbN2 | Ja |
| 04 | 04-serviceflow-live-canvas.jpg | ServiceFlow 7PenxoFhGuG2Pnkj | Ja |
| 05 | 05-telegram-cockpit-live-canvas.jpg | Telegram-cockpit rezaTelegramCk23 | Ja |
| 06 | 06-mcp-workflows-exposed.jpg | n8n 'Workflows exposed' | Ja |
| 07 | 07-legal-leadpagina.jpg | Legal Reality Scan (HTTP 200) | Nee, niet ontvangen door Claude |
| 08 | 08-health-leadpagina.jpg | Health Performance Profile (HTTP 200) | Nee, niet ontvangen door Claude |

Beelden 01, 07 en 08 zijn door Claude niet gezien en niet beoordeeld. Voeg ze met deze bestandsnamen toe als ze in het pakket voor de partner moeten.

## Bewijsgrens

De canvasbeelden bewijzen de live constructie en publicatiestatus, niet dat elke node is uitgevoerd en niet de live-instellingen (errorWorkflow, timeout, opslag). Een execution-scherm is alleen uitvoeringsbewijs als die execution voor de test bestaat.

## Wat de beelden laten zien (door Claude gelezen)

- 06: vijf productieflows, Central Error Handler, Lead Event Router v2 en twee Ketenbewaking-workflows in de MCP-lijst. Een tweede rij 'REZA ClientFlow — Live (int…' staat onderaan; het ID is niet leesbaar. Acht van tien rijen tonen 'No description'.
- 02-05: alle vier tonen 'Published'. Commerce en Scheduler hebben twee ingangen (aanvraag en beslissing) en een '403 — reviewer niet bevoegd'-pad. Foutpaden eindigen in Stop-and-Error-alarmnodes, die zonder errorWorkflow in de instellingen niemand bereiken (zie B2). Scheduler en Commerce hebben overlappende nodes.
- 05: de cockpit bevat na de bronactie een Google Agenda-node; verloop na maximaal 7 dagen heeft een eigen pad.
