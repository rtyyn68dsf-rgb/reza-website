# Maandblog oktober 2026 (editie 1 oktober): publicatieverslag

Datum concept: 1 oktober 2026 (maandeditie "oktober 2026", workflow Maandblog)
Uitvoering: Claude (Opus 5.5), volgens `scripts/blog/opdracht.md`
Reviewer (publicatiepoort): Roberto Djaló. **Nog niet gereviewd.** Het record staat op `published` met Roberto als reviewer en datum 2026-10-01, omdat de poort dat vraagt; de merge van de PR is het akkoord.

> Bestandsnaam: dit verslag heet bewust niet `docs/blog-publicatie-oktober-2026.md`. Dat bestand bestaat al (oktoberblog over minimale dosis, gepubliceerd 25-09-2026) en is de lat voor elke editie. De PR-tekst van de workflow verwijst automatisch naar die oude naam; het verslag van deze editie is dit bestand.

## Artikel

| Taal | Titel | URL na merge |
| --- | --- | --- |
| NL | Heeft creatine nog zin als u na uw vijftigste krachttraining doet? | https://rezahealthandperformance.nl/nl/blog/creatine-krachttraining-na-vijftig |
| EN | Is creatine worth taking if you strength train after 50? | https://rezahealthandperformance.nl/en/blog/creatine-krachttraining-na-vijftig |

Categorie: Voeding / Nutrition. OG-beeld: het bestaande `/og/reza-og-nl.png`.

Primaire CTA (alleen NL, inline in de slotalinea én in de profielkaart via `profielCtaUrl`):
https://profiel.rezahealthandperformance.nl/?utm_source=blog&utm_medium=organic&utm_campaign=oktober_2026_creatine

Interne links: `/nl|en/blog/minimale-effectieve-dosis-krachttraining`, `/nl|en/blog/eiwitinname-hoeveelheid-timing`, `/nl|en/onderzoeken/creatine-krachttraining-zestigplussers-2026`, `/nl|en/begeleiding`.

## Onderwerpkeuze

Creatine is een vraag die mensen van 40 tot 70 die met krachttraining beginnen vrijwel altijd tegenkomen, en de bibliotheek heeft er sinds de actualiteitsronde van 14-09-2026 een meta-analyse specifiek bij 60-plussers bij (Yao 2026), naast een analyse bij vrouwen na de overgang. Het sluit aan op de oktoberblog (eerst de training) en op het eiwitartikel (eerst de basisvoeding), zonder die te herhalen. De vraag laat zich eerlijk beantwoorden met vier systematische reviews die al in de bibliotheek staan, inclusief de grenzen: de winst is klein en zit vooral in kracht.

Overwogen alternatieven:

1. Valpreventie en krachttraining (Cochrane-update 2026 in de bibliotheek). Afgevallen omdat de populatie vooral 65-plussers met valrisico is en het onderwerp dicht tegen medisch advies aan ligt.
2. Eiwit na de overgang en knijpkracht (Pérez-López et al. 2026, actualiteitsronde 14-09-2026). Afgevallen omdat het te veel overlapt met het bestaande eiwitartikel en op één meta-analyse van observationeel onderzoek (rating C) leunt.

## Geverifieerde bronnen

Alle vier staan in de evidence library (`evidenceSlugs`); bibliografische gegevens komen overeen met de records en met PubMed (E-utilities efetch, 01-10-2026). Elk getal in het artikel is apart als letterlijk citaat in het abstract teruggevonden.

| Bron | DOI | PMID | Populatie | Gebruikte getallen |
| --- | --- | --- | --- | --- |
| Yao L, Yang D, Gao J. Front Nutr. 2026;13:1919884 | 10.3389/fnut.2026.1919884 | 42712402 | 60 jaar en ouder | 11 RCT's; kracht klein maar significant (redelijke zekerheid); spiermassa en functie niet significant (laag / zeer laag); moderatoren; niet extrapoleren naar kwetsbaar/sarcopeen |
| Naddafha S, Antonio J, Kreider RB, Stout JR. J Int Soc Sports Nutr. 2026;23(1):2668435 | 10.1080/15502783.2026.2668435 | 42141930 | Vrouwen na de overgang, gemiddeld ≈ 62 jaar | 7 RCT's, n = 608, 12 tot 104 weken; +0,37 kg vetvrije massa; +7,5 kg beenpers; ≥ 5 g/dag met krachttraining; ≤ 3 g zonder training geen effect; botdichtheid onveranderd; bijwerkingen mild, gelijk aan placebo; nierwaarden onveranderd; risico op vertekening meestal "some concerns" |
| Desai I, et al. J Strength Cond Res. 2024;38(10):1813-1821 | 10.1519/JSC.0000000000004862 | 39074168 | Volwassenen jonger dan 50 | 12 studies; +1,14 kg vetvrije massa; vetpercentage −0,88; geen verschil naar trainingsstatus; 7 g of 0,3 g/kg per dag |
| Burke R, et al. Nutrients. 2023;15(9):2116 | 10.3390/nu15092116 | 37432300 | Volwassenen (jong en oud) | 10 studies, MRI/CT/echo; 0,10 tot 0,16 cm spierdikte; iets meer effect bij jongere dan oudere volwassenen, verschil klein |

Effectgroottes (g = 0,31 enzovoort) staan bewust niet in de lopende tekst; ze staan in de bibliotheekrecords waarnaar het artikel linkt.

## Bewust weggelaten claims

- Veiligheid in het algemeen ("creatine is veilig"). Alleen Naddafha rapporteert bijwerkingen en nierwaarden, en dan bij gezonde vrouwen; het artikel zegt precies dat en verwijst bij een nieraandoening of medicatie naar arts of apotheker.
- Effecten op cognitie, botdichtheid als voordeel, vallen of sarcopenie: niet onderbouwd door de gebruikte abstracts (botdichtheid veranderde juist niet).
- Waterretentie en gewichtstoename door creatine: staat in geen van de abstracts.
- Een vergelijking tussen het effect van training en dat van creatine ("training levert meer op dan welk supplement ook"). Stond in het eerste concept, geschrapt: de studies vergelijken creatine plus training met alleen training, niet met niet trainen.
- Advies over merk, vorm (monohydraat versus andere vormen), laadfase of timing. Yao vond dat dosis en laadfase de verschillen niet verklaarden; verder geen bron.
- Een persoonlijke dosering. De genoemde doses staan als "onderzoeksdoseringen, geen persoonlijk advies".
- Leeftijdsgroep 50 tot 60: geen gerichte analyse gevonden in de bibliotheek. Het artikel zegt dat expliciet.

## Stem en controles

Kort, u-vorm, lopende tekst met zeven tussenkoppen; geen gedachtestreepjes (test in NL en EN), geen verboden opvulwoorden, slot herhaalt de inleiding niet. Engelse versie herschreven in natuurlijk Engels; de Engelse slotalinea heeft geen profiellink (het profiel bestaat alleen in het Nederlands). Medische disclaimer in dezelfde opbouw als de oktobereditie, uitgebreid met supplementen en nieraandoeningen.

## Technische wijzigingen

- `src/data/blog.ts`: nieuw tweetalig record `creatine-krachttraining-na-vijftig` met `profielCtaUrl`; geen nieuwe velden of componenten nodig.
- `src/data/__tests__/blog-publication-gate.test.ts`: aantallen 5 naar 6; nieuw describe-blok met zes tests (publicatie en evidence met DOI/PMID, absolute titel, sitemap NL/EN, profielcampagne alleen NL, interne links naar bestaande artikelen/onderzoeken/pagina's, tussenkoppen en stijlregels); het opmaaktest-filter sluit ook dit artikel uit.
- `scripts/verify-test-inventory.mjs`: verwacht totaal 271 naar 277.

## Tests

| Controle | Uitkomst |
| --- | --- |
| `npx tsc --noEmit` | groen |
| `npm run lint` | groen |
| `npm test` | 33 bestanden / 277 tests groen, inventaris klopt |

Productiebuild en preview zijn niet gedraaid; dat gebeurt op de PR (Vercel).

## ⚠️ Punten voor Roberto

1. **Testinventaris valt buiten de commit.** De workflow commit alleen `src docs public`. De wijziging in `scripts/verify-test-inventory.mjs` (271 naar 277) komt dus niet mee, en `npm test` faalt dan in CI op de inventarisgate. Neem die ene regel handmatig mee in de PR, of breid `git add` in `.github/workflows/blog.yml` uit met `scripts`.
2. **Dubbele editie oktober.** De oktobereditie stond al live sinds 25-09-2026. Deze run (1 oktober, cron) heeft opnieuw "oktober 2026" als editie gekozen. Besluit of dit artikel als tweede oktoberstuk live gaat of als novembereditie; in het laatste geval de datums en de UTM-campagne (`oktober_2026_creatine`) aanpassen. Ook overschrijft de PR-branch `bot/blog-oktober-2026` en de PR-tekst verwijst naar het oude verslag.
3. **Datums en review.** `gereviewdOp`, `gepubliceerdOp` en `laatstBijgewerktOp` staan op 2026-10-01 en `evidenceGeverifieerd`/`vertalingenGeverifieerd` op `true` omdat de poort dat eist. Pas de datum aan naar de echte mergedag als die later valt (en dan ook de test die 2026-10-01 verwacht).
4. **Leeftijd van de bronnen.** Twee bronnen gaan over 60-plus (resp. vrouwen van gemiddeld 62), één over jonger dan 50; 50 tot 60 valt ertussen. Staat in de tekst en in `beperkingen`.
5. **Belangenverstrengeling.** Bij Burke 2023 meldt PubMed financiële banden van meerdere auteurs met supplementfabrikanten. Voor Naddafha 2026 is dat niet gecontroleerd. Het staat niet in het artikel; controleer de verklaringen en overweeg één zin.
6. **Bibliotheekrecords Burke en Desai** hebben nog een summiere samenvatting zonder getallen. Het artikel noemt getallen uit de abstracts die (nog) niet in die records staan; dat is in lijn met de regels, maar de records kunnen bij een volgende actualiteitsronde worden aangevuld.
7. **Abstracts via WebFetch.** De PubMed-pagina's waren niet direct leesbaar en `curl` was in deze omgeving niet toegestaan. Abstracts zijn opgehaald via de E-utilities met WebFetch, dat samenvat; elk getal is daarom met een apart, letterlijk citaat bevestigd. Een steekproef op PubMed vóór de merge is verstandig.
