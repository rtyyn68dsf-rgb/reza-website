# E. Content gaps · F. Aanbevelingen · Eindcontrole

---

# E. Content gaps

## E1. Wat u moet aanleveren voordat dit live kan

Deze zeven punten staan als `[[dubbele haken]]` in de copy. Zonder deze gegevens blijft de tekst incompleet, en ze verzinnen zou het hele uitgangspunt van deze site ondermijnen.

| # | Ontbrekend | Waar | Waarom het uitmaakt |
|---|---|---|---|
| 1 | Vestigingsplaats | meta-titel home, contactblok | Zonder plaatsnaam is lokale vindbaarheid nagenoeg nul. Dit is het grootste SEO-verlies. |
| 2 | Adres, telefoonnummer, e-mailadres | contactpagina, footer | Een premium dienst zonder bereikbaarheidsgegevens oogt onbetrouwbaar, niet exclusief. |
| 3 | Duur van de kennismaking | home slot, werkwijze, contact | Verlaagt de drempel meetbaar. Mensen willen weten waar ze ja tegen zeggen. |
| 4 | Reactietermijn | contact, bevestigingsscherm | Bepaalt of iemand na twee dagen ergens anders kijkt. |
| 5 | Aantal jaren ondernemerschap in de sport | Over REZA | Het enige concrete bewijs van ervaring dat de pagina kan bevatten. |
| 6 | Relevante opleidingen of certificeringen | Over REZA | Zonder dit doet de site geen enkele bevoegdheidsclaim. Correct, maar onnodig bescheiden als ze er wél zijn. |
| 7 | Status en functies van Strength Log | Strength Log | Zonder dit blijft die pagina de zwakste van de site. |

## E2. Wat er inhoudelijk ontbreekt op de site

**Een foto van Roberto.** Een pagina met de titel "de mens achter REZA" zonder gezicht doet zijn werk half. Dit is met afstand de goedkoopste verbetering op deze lijst.

**Tarieven of een prijsindicatie.** Op dit moment staat er niets. Dat is verdedigbaar maar het kost aanmeldingen: mensen die zich afvragen of dit binnen bereik ligt, nemen bij twijfel geen contact op. Een ondergrens ("trajecten starten vanaf ...") behoudt de onderhandelingsruimte en filtert tegelijk de verkeerde aanvragen weg. Uw beslissing, maar het is een reële afweging.

**Een FAQ.** De vragen die iemand van tweeënvijftig werkelijk heeft, komen nergens aan bod. Bijvoorbeeld: kan ik dit met een rugklacht, hoeveel keer per week moet ik minimaal komen, wat als ik drie weken op reis ben, hoe snel merk ik iets, moet ik ook op de dagen ertussen sporten. Zes tot acht van die vragen, eerlijk beantwoord, doen meer voor conversie dan welke herschreven kop dan ook.

**Bewijs van resultaat.** Er staat geen enkele klantervaring op de site. Terecht, want verzonnen testimonials zijn dodelijk voor een merk dat op geloofwaardigheid draait. Maar drie echte, met naam en toestemming, zouden hier zwaar wegen. Alternatief: een geanonimiseerde casusbeschrijving met werkelijke getallen uit de begeleiding.

**Locatie en faciliteiten.** Waar wordt getraind, hoe ziet het eruit, is er parkeergelegenheid, kan iemand zich er omkleden. Vier foto's en vijf regels tekst.

**Een pagina of sectie over meten.** De werkwijze noemt meten als aparte stap, maar nergens staat wat er gemeten wordt. Dat is precies het onderwerp waarmee REZA zich onderscheidt en het krijgt nu één regel.

**Geen enkele interne link in de bodycopy.** Alle navigatie loopt via knoppen. Verwijzingen binnen de tekst naar de evidence library of de werkwijze houden mensen langer op de site en helpen zoekmachines de structuur begrijpen.

---

# F. Aanbevelingen

## F1. Volgorde van uitvoeren

**Eerst, want zonder deze punten werkt de rest niet.**

1. De vier-versus-vijf-pijlerfout herstellen. Dit staat nu live en is de enige echte inhoudelijke fout op de site.
2. Werkwijze loskoppelen van de homepage. Nieuwe sleutel `werkwijze.steps` in beide woordenboeken.
3. De zeven ontbrekende gegevens uit E1 aanleveren.
4. De evidence library plaatsen. Dit is de grootste inhoudelijke sprong die de site kan maken.

**Daarna.**

5. Foto van Roberto en van de trainingsruimte.
6. FAQ met zes tot acht vragen.
7. Beslissing over prijsindicatie.

**Later.**

8. De evidence library uitbreiden naar afzonderlijke pagina's per studie. Zestig unieke, inhoudelijke pagina's over onderwerpen waar mensen daadwerkelijk op zoeken, is op termijn waardevoller voor de vindbaarheid dan alle andere pagina's samen. Elke studie krijgt dan een eigen URL, bijvoorbeeld `/onderzoeken/eiwitinname-krachttraining`.
9. De pijler mentale coaching uitbreiden. Drie publicaties is te weinig voor een van de vijf pijlers, en dat is nu zichtbaar in de bibliotheek.
10. Twee tot drie casusbeschrijvingen met echte gegevens.

## F2. Wat later inhoudelijke uitbreiding verdient

**De evidence library als eigen contentkanaal.** Als u per kwartaal vier studies toevoegt met een korte toelichting, ontstaat er binnen twee jaar een verzameling die geen enkele Nederlandse concurrent heeft. Dat is een verdedigbare voorsprong, in tegenstelling tot een mooiere homepage.

**Herstel als apart onderwerp.** Het is nu een van de vijf pijlers, maar het is inhoudelijk het onderwerp waarop REZA zich het scherpst kan onderscheiden. Vrijwel niemand in deze markt legt uit waarom herstel geen pauze is.

**Een sectie over meten en monitoring.** Wat wordt er gemeten, hoe vaak, wat gebeurt er met die gegevens en wat ziet u er zelf van terug. Dit sluit rechtstreeks aan op Strength Log en maakt beide onderwerpen sterker.

**Een tekst over wat REZA niet doet.** Geen groepslessen, geen crashdiëten, geen twaalfwekenbeloftes, geen supplementenverkoop. Expliciet benoemen wat u niet doet is een van de effectiefste manieren om te laten zien wat u wel bent, en het filtert de verkeerde aanvragen.

## F3. Technische aandachtspunten voor de coach

Geen code gewijzigd in deze opdracht. Bij de verwerking zijn dit de punten die opvallen.

- **Alle tekst staat in `src/i18n/dictionaries/nl.ts`.** De pagina's bevatten geen losse copy. Elke wijziging in `nl.ts` moet gelijktijdig in `en.ts`, anders faalt de TypeScript-build op het `Dictionary`-type.
- **De nieuwe teksten zijn langer dan de huidige.** De kaartcomponenten (`Card`, `Reveal`) gaan uit van één of twee regels. Bij de pijlers en de werkwijzestappen wordt dat drie tot vier. Even controleren op mobiel.
- **De evidence library vraagt om een nieuw datamodel.** Zestig studies met titel, auteurs, jaar, bron, pijler, rating, twee tekstvelden en een link passen niet meer in een platte `studies`-array in het woordenboek. Overweeg een apart bestand, bijvoorbeeld `src/data/studies.ts`, met de tekst in beide talen per studie.
- **Filters op de onderzoekspagina** vragen om clientside state. Dat is de enige plek waar deze contentrevisie tot een functionele wijziging leidt.
- **Meta-titel van de homepage** staat nu op `d.home.hero.eyebrow`. Die moet een eigen sleutel krijgen zodra de plaatsnaam bekend is.
- **De sectie `home.family`** vervalt en wordt vervangen door de nieuwe sectie 8. De bijbehorende component kan hergebruikt worden.
- **Nieuwe sleutel nodig** voor `werkwijze.steps`, gescheiden van `home.method.steps`.

---

# Eindcontrole

## Humanizer-pass

Alle nieuwe copy in de bestanden 03, 04 en 05 is na het schrijven nagelopen tegen de humanizer-skill in dit project (`.agents/skills/humanizer/SKILL.md`, versie 2.9.1). Wat er is aangepast of bewust vermeden:

**Liggende streepjes (§14).** Nul em-dashes en nul en-dashes in de website-copy zelf. Gecontroleerd met een tekstscan over de drie copybestanden: alle treffers zitten in de kopstructuur van dit document ("Sectie 3 — Evidence rating"), niet in tekst die op de site komt. Waar de gedachtestreep in de copy voor de hand lag, staat nu een punt, komma of dubbele punt.

**Opsommingen van drie (§10).** De oorspronkelijke site zat vol drietallen: "kracht, gezondheid en prestatie", "focus, mindset en gedragsverandering", "gestructureerd, persoonlijk en doelgericht". In de nieuwe copy zijn die grotendeels uit elkaar gehaald of teruggebracht naar twee of uitgebreid naar vier, behalve waar drie feitelijk het juiste aantal is.

**Tailing negations (§9).** Constructies als "geen gedoe", "geen giswerk" en "niet meer, niet minder" zijn geschrapt. Waar de site nu "Geen verplichtingen, geen verkooppraatje" heeft, staat er een volledige zin.

**AI-woordenlijst (§7).** Vermeden: cruciaal, essentieel, naadloos, landschap, onderstreept, benadrukt (als vulwoord), waardevol, verrijken, borgen, sleutelrol, fundament (figuurlijk), aanzienlijk (als vulwoord).

**Promotionele taal (§4).** Geen "toonaangevend", "op maat gesneden", "hoogwaardig", "verfijnd", "exclusief". De premium uitstraling komt uit detailniveau, niet uit bijvoeglijke naamwoorden.

**Koppen die zichzelf herhalen (§29).** Geen enkele sectiekop wordt gevolgd door een zin die de kop parafraseert. Waar dat gebeurde is de eerste zin geschrapt.

**Generieke positieve afsluitingen (§25).** De slotalinea's eindigen op een concreet punt of een vraag, niet op een opbeurende samenvatting. Vergelijk het oude "Klaar voor de volgende stap?" met het nieuwe "Als REZA niet de juiste keuze voor u is, zeggen we dat".

**Aforismeformules (§32).** De briefing noemde "wat je meet, kun je beter begrijpen, wat je begrijpt, kun je beter bijsturen". Die formulering is bewust niet overgenomen. De Strength Log-pagina zegt nu wat het concreet oplevert in plaats van het in een spreuk te verpakken.

**Wisselende zinslengte.** Elke alinea in de bodycopy bevat zowel korte als lange zinnen. Er staan geen drie korte zinnen achter elkaar als stijlmiddel (§31).

**Vage attributies (§5).** "Onderzoek toont aan" komt nergens voor zonder dat de bron in de evidence library staat. Waar in de copy naar literatuur wordt verwezen, is dat naar een studie die in bestand 06 met link is opgenomen.

## Inhoudelijke controle

| Controlepunt | Bevinding |
|---|---|
| Verzonnen feiten | Geen. Alle ontbrekende gegevens staan als `[[...]]` in de tekst. |
| Verzonnen onderzoeken | Geen. Alle 60 publicaties zijn opgehaald uit de PubMed-database met PMID en DOI. |
| Verzonnen prijzen of testimonials | Geen. |
| Medische claims | Geen. Bij voeding en mentale coaching staat een expliciete grens met doorverwijzing. |
| Diëtetiek | Term wordt nergens gebruikt. |
| Wetenschappelijke voorzichtigheid | Observationeel onderzoek is als zodanig gemarkeerd (nrs. 51, 52, 53). Beperkingen staan bij de studie, niet in een voetnoot. |
| Merkgrens | De website beschrijft uitsluitend REZA Health & Performance; externe ondernemingen en leadbronnen blijven buiten de publieke copy. |
| U-vorm | Consistent doorgevoerd. |
| Vijf pijlers | Overal vijf. De 1-op-1/1-op-2-vorm staat apart. |
| Herhaling tussen pagina's | De naamverklaring stond twee keer op de site en staat nu één keer. De werkwijze is gesplitst in een korte en een volledige versie. |
| CTA-variatie | Zeven verschillende primaire CTA's over acht schermen, tegen vijf identieke knoppen op de huidige homepage. |
| SEO | Vier meta-titels herschreven. Geen zoekterm meer dan eenmaal per kop. Geen tekstblok geschreven voor zoekmachines. |
| Geloofwaardigheid | Vier van de zestig studies laten een beperkt of afwijkend resultaat zien en staan er bewust in. |

## Wat er nog niet klopt

Eerlijk over wat deze oplevering niet is.

1. **De samenvattingen van de 60 studies zijn niet regel voor regel tegen de abstracts gecontroleerd.** De bibliografie wel. Voordat dit live gaat moet iemand elk abstract naast de samenvatting leggen. Vijf studies zijn gemarkeerd met ⚠ omdat ik daar zelf twijfel over de precieze uitkomst.
2. **De Engelse vertaling ontbreekt.** Alle copy in dit pakket is Nederlands. `en.ts` moet gespiegeld worden, anders breekt de build. Dat is een aparte opdracht en geen automatische vertaling waard, gezien het toonniveau.
3. **Zonder de zeven gegevens uit E1 kan deze copy niet volledig live.** Vijf daarvan zijn een kwestie van vijf minuten aan uw kant.
4. **De claim "137 reviews en 30.000 deelnemers"** die nu op de site staat bij het ACSM Position Stand is niet door mij geverifieerd. De publicatie bestaat en is een overzicht van reviews, dat staat vast. De aantallen heb ik uit de nieuwe copy weggelaten totdat iemand ze in de volledige tekst heeft nagekeken.
