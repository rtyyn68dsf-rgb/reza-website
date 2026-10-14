# Fotoshoot-brief REZA Health & Performance

Opgesteld 14 oktober 2026 bij de redesign "Het Folio" (zie `DESIGN.md` §10). Opdrachtgever en eindredactie: Roberto
Djaló.

## Waarom deze shoot

De site heeft nu geen enkele foto van mensen, de locatie of het werk. Dat is bewust: liever geen beeld dan een
stockfoto, een AI-beeld of een foto die iets suggereert wat niet klopt. Elk hoofdstuk is daarom typografisch
compleet en heeft geen lege fotoplek. Echte beelden maken de site wel aanzienlijk sterker, vooral op één punt:
**de bezoeker van 40 tot 70 wil zien bij wie hij of zij binnenkomt en hoe dat eruitziet.**

## Uitgangspunten

1. **Alleen echt.** Echte mensen, echte locatie, echte begeleiding. Geen fitnessmodellen, geen geënsceneerde
   resultaten, geen voor-en-na.
2. **De doelgroep herkent zichzelf.** Wie als cliënt in beeld komt, is volwassen (richtlijn 40–70) en ziet eruit als
   iemand met een vol leven, niet als atleet. Alleen met schriftelijke toestemming (zie "Rechten en privacy").
3. **Rustig, niet heroïsch.** Ooghoogte, geen kikvorsperspectief, geen zweet- of schreeuwmomenten, geen
   spierballenpose. Concentratie, uitleg, aandacht.
4. **Past op het donkere canvas.** De site is warm obsidiaan (`#100f0d`) met beenwit en champagnegoud. Donkere of
   neutrale achtergronden, warme kleurtemperatuur, geen felle kleuren in beeld.

## Shotlist

| # | Shot | Waar op de site | Verhouding | Prioriteit |
| --- | --- | --- | --- | --- |
| 1 | **Portret Roberto**, halflang, kijkt in de camera, rustige achtergrond | Homepage hoofdstuk "Wie u begeleidt", Over REZA | 4:5 staand | P0 |
| 2 | Portret Roberto, driekwart, aan het werk (uitleg, notitie) | Over REZA, contact | 3:2 liggend | P1 |
| 3 | **1-op-1**: Roberto begeleidt één persoon bij een basisoefening (bijv. squat of deadlift), focus op de aanwijzing | Begeleiding, homepage "1-op-1 of 1-op-2" | 3:2 liggend | P0 |
| 4 | **1-op-2**: twee personen trainen samen, Roberto erbij | Begeleiding, homepage | 3:2 liggend | P0 |
| 5 | Het intakegesprek: aan tafel, notitieblok of scherm (zonder leesbare cliëntgegevens) | Werkwijze stap 1–2, contact | 3:2 liggend | P1 |
| 6 | Meten en evalueren: een handeling die bij REZA hoort (bijv. een kracht- of mobiliteitsmeting) | Werkwijze stap 5 | 3:2 liggend | P1 |
| 7 | De locatie: ingang Stadsring 201 en de trainingsruimte, zonder mensen | Contact ("waar u heen gaat"), proefles | 3:2 liggend | P1 |
| 8 | Details: handen aan de stang, schoenen op de vloer, krijt, notitieblok | Hoofdstukovergangen, artikelen | 1:1 en 3:2 | P2 |
| 9 | Een uitsnede voor social/OG: Roberto of een trainingsmoment met ruimte aan één kant | Deelafbeeldingen (1200×630) | 1,91:1 | P2 |

Geven ook anderen namens REZA sessies, voeg dan per persoon shot 1 en 3 toe (zie open punt in
`CONTENT_MIGRATION_LEDGER.md` §9: wie de sessies geeft).

Per shot minstens 3 bruikbare varianten, ook met wat ruimte om het onderwerp heen (de site snijdt bij naar vaste
verhoudingen).

## Licht, kleur en kleding

- **Licht:** natuurlijk zijlicht of één zachte hoofdlamp van opzij. Geen flits recht van voren, geen gekleurde
  lampen. De lichtsituatie op Stadsring 201 is in deze brief niet bekend; bepaal die bij een locatiebezoek vooraf.
- **Kleur:** warm (geen koel blauw tl-licht). Nabewerking alleen in kleurtemperatuur, belichting en contrast, en
  terughoudend. Geen filters, geen kunstmatige korrel, geen huid- of lichaamsretouche buiten tijdelijke
  oneffenheden.
- **Kleding:** effen en donker of neutraal (zwart, antraciet, gebroken wit, zand). Geen grote merklogo's van
  derden. Bestaat er REZA-kleding, dan mag die, maar niet in elk shot.
- **Achtergrond:** opgeruimd en rustig. Geen spiegels met reflecties van de fotograaf, geen rommel, geen schermen
  met leesbare informatie.

## Technisch

- RAW plus geleverde JPEG's in sRGB, lange zijde minimaal 3000 px.
- Bestandsnamen beschrijvend (bijv. `reza-portret-roberto-4x5-01.jpg`).
- Metadata (GPS) verwijderen vóór gebruik op de site.
- Op de site komen beelden via `next/image` met vaste breedte en hoogte (geen layoutverschuiving) in een vel met
  `--radius-sheet`. De hero blijft typografisch, zodat de laadtijd op mobiel niet afhangt van een foto. Komt er
  toch een foto in de hero, dan eerst opnieuw Lighthouse meten (LCP ≤ 2,5 s).

## Rechten en privacy

- **Schriftelijke toestemming (model release)** van iedereen die herkenbaar in beeld komt, met daarin waarvoor het
  beeld gebruikt mag worden (website, social, advertenties) en hoe lang.
- Cliënten alleen als zij dat zelf willen en hebben getekend; een weigering heeft geen gevolgen voor de begeleiding.
- Geen gezondheidsinformatie in beeld (geen schema's, meetwaarden of dossiers van echte cliënten).
- Afspraken met de fotograaf over gebruiksrechten en naamsvermelding vastleggen vóór de shoot.
- Controleer met de beheerder van de locatie of fotograferen in de ruimte en van de ingang is toegestaan.

## Na de shoot (implementatie)

1. Roberto selecteert per shot één hoofdkeuze en één reserve.
2. Een sessie plaatst de beelden op de genoemde plekken en schrijft per beeld een alt-tekst in de u-vorm die
   beschrijft wat er te zien is (geen sleutelwoorden, geen claims).
3. Daarna opnieuw de screenshots (390×667 en 1440×900) en Lighthouse mobiel op de homepage, Begeleiding en
   Over REZA; LCP en CLS moeten binnen de grenzen van `REDESIGN_QA_REPORT.md` blijven.
4. Het Coach-hoofdstuk op de homepage (`src/components/home/Coach.tsx`) en Over REZA zijn de eerste plekken.

## Wat er niet in komt

- Stockfoto's, AI-gegenereerde beelden of beelden van andere sportscholen.
- Voor-en-na, lichaamsmetingen of cijfers in beeld.
- Beelden die een team, faciliteiten of diensten suggereren die REZA niet heeft.
