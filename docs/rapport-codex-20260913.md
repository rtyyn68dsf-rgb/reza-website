# Rapport onderzoekslijst — 13 september 2026

## Resultaat

De onderzoekslijst sluit nu aan op de gelaagde detailpagina:

- een aanwezige `plainTitle` staat als primaire titel boven de officiële `topic`;
- zonder `plainTitle` blijft `topic` de primaire titel;
- een aanwezige `verdict` staat als leesbare uitkomst onder de titel;
- zonder `verdict` blijft de bestaande `summary` zichtbaar;
- het bewijsniveau toont naast A–D de betekenis uit `onderzoeken.ratings`;
- de tekstfilter “Alleen met leesbare samenvatting” toont uitsluitend onderzoeken met een niet-lege `verdict` en bewaart de stand als `leeslaag=ja` in de URL;
- zoeken en alfabetisch sorteren nemen de leeslaagvelden mee;
- kaartkaders, breed gespatieerde kapitalen, monospace en niet-actieve gouden accenten zijn uit de lijstweergave verwijderd. De twee uitlegblokken op de pagina zijn nu door haarlijnen gescheiden in plaats van als kaarten vormgegeven.

`StudySummary` bevat hiervoor locale-specifieke `plainTitle`- en `verdict`-waarden. Ontbrekende of lege waarden worden als `null` naar de client gestuurd. De brondata en `src/data/leeslaag/**` zijn niet gewijzigd.

## Regressiedekking

Aan `ResearchLibrary.test.tsx` zijn controles toegevoegd voor:

- de terugvalvolgorde `plainTitle → topic` en `verdict → summary`;
- de betekenis van het bewijsniveau uit de bestaande dictionary;
- het filter voor onderzoeken met een leesbare samenvatting.

## Verificatie

- `npx tsc --noEmit` — geslaagd
- `npx vitest run` — 27 testbestanden, 192 tests geslaagd
- gerichte ESLint-controle op alle gewijzigde TypeScript/TSX-bestanden — geslaagd
- `git diff --check` — geslaagd
