# Aanbeveling eerstvolgende commerciële stap (update 7, 9 oktober 2026)

**Begeleide gratis pilot: GO, zodra twee dingen zijn vastgelegd. Betalende klant: nog niet.**

## Wat sinds update 5 is bewezen

- `main` (6375d7c) bevat PR 16 tot en met 22. Door Claude gecontroleerd: 34 testbestanden, 497 tests, typecheck, build en 19/19 app-tests groen, en alle 44 lokale runtime-tests slagen op `main`, inclusief de consent-test.
- Productie (aangeleverd, Codex-bewijsrapport): MCP live; vier flows via productiewebhooks inclusief duplicaten; 8/8 HTTP 403 op auth; ontbrekende consent geblokkeerd op alle vier flows; Legal- en Health-formulier lopen end-to-end (n8n 211 en 212); opruiming 0 restdata; drie Telegram-goedkeuringen afgeleverd en wachtend (200, 203, 209).

## Voorwaarden voor de pilot (één Health-lead, Roberto beoordeelt elke goedkeuring)

1. **Menselijke eindcontrole (T68): uitgevoerd en door Roberto gemeld** (uitvoering 217, bevoegde Telegram-goedkeuring, backend geboekt, agenda-evenement bevestigd). Nog vast te leggen: tijdstip en evenement-ID. Claude heeft de klik niet bediend en de uitvoering niet zelf uitgelezen.
2. **E-mailontvangst bevestigd (T70):** vier berichten uit de twee formulierruns (twee intern, twee bevestiging).
3. Roberto is de enige reviewer en kent de maandagse Telegram-test (B8).

## Voorwaarden voor de eerste betalende klant

- Een week pilot zonder onverklaard alarm.
- Legal-24u via de router met deadlinemeting in dezelfde run (T47), router-idempotentie (T31) en het SLA-alarm (T48).
- Auth op de Router en de Telegram-cockpit-webhook (T16), de n8n-validatienodes (T10, T11, T13-T15) hergetest, en B4 volledig: notificatiestatus na een echte cockpitmelding uitgelezen (T61).
- Draaiboek uit sectie 24.

## Wat Claude kan doen zodra de n8n-koppeling in een sessie verbonden is

T10, T11, T13, T14 en T15 uitvoeren met gepinde externe nodes (geen berichten, geen agenda), en de uitkomsten in de matrix zetten. Telegram- en agendatests worden niet herhaald zonder nieuwe expliciete toestemming.
