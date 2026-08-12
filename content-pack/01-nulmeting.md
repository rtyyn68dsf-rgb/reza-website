# A. Nulmeting REZA Health & Performance

**Peildatum:** 12 augustus 2026
**Bron:** codebase `reza-website` (Next.js App Router). Alle zichtbare tekst staat in `src/i18n/dictionaries/nl.ts` en de Engelse spiegel `en.ts`. De pagina's zelf bevatten geen losse copy.
**Doel:** vastleggen waar REZA stond vóór de contentrevisie, zodat later exact te vergelijken is wat er inhoudelijk is veranderd.

---

## 1. Sitestructuur

Zeven routes, elk in twee talen (`/nl/...` en `/en/...`), plus sitemap en robots.

| # | Pagina | Route | Bestand |
|---|---|---|---|
| 1 | Home | `/[locale]` | `app/[locale]/page.tsx` |
| 2 | Over REZA | `/[locale]/over-reza` | `app/[locale]/over-reza/page.tsx` |
| 3 | Begeleiding & Diensten | `/[locale]/begeleiding` | `app/[locale]/begeleiding/page.tsx` |
| 4 | Werkwijze | `/[locale]/werkwijze` | `app/[locale]/werkwijze/page.tsx` |
| 5 | REZA Strength Log | `/[locale]/strength-log` | `app/[locale]/strength-log/page.tsx` |
| 6 | Onderzoeken | `/[locale]/onderzoeken` | `app/[locale]/onderzoeken/page.tsx` |
| 7 | Contact | `/[locale]/contact` | `app/[locale]/contact/page.tsx` |
| – | 404 | fallback | `app/not-found.tsx`, `app/[locale]/not-found.tsx` |

Navigatie: Home, Over REZA, Begeleiding & Diensten, Werkwijze, REZA Strength Log, Onderzoeken, Contact. Vaste header-CTA: "Plan een kennismaking".
Footer: tagline, copyright, taalwisselaar.

Domein in `sitemap.ts` en `seo.ts`: `https://rezahealthandperformance.nl`.

---

## 2. Pagina 1 — Home

**Route:** `/nl`
**Metatitel:** "REZA Health & Performance" (hero-eyebrow wordt als title gebruikt)
**Metabeschrijving:** "Persoonlijke 1-op-1 en 1-op-2 begeleiding op het gebied van kracht, gezondheid en prestatie, voor uzelf en voor wie op u rekent."

**Sectievolgorde:** Hero → Voor wie → Vier pijlers → Persoonlijke aanpak → Wetenschap → Onderzoeksteaser → Werkwijze → Familie → Slot-CTA. Negen secties.

### Huidige koppen en bodycopy

**Hero**
- Eyebrow: REZA Health & Performance
- H1: "Perfectie in begeleiding." + accentregel "Voor u. Voor uw familie."
- Lead: "Persoonlijke 1-op-1 en 1-op-2 begeleiding op het gebied van kracht, gezondheid en prestatie. Wetenschappelijk onderbouwd, en afgestemd op een leven met werk, gezin en verantwoordelijkheden."
- CTA primair: "Plan een persoonlijke kennismaking" → `/contact`
- CTA secundair: "Ontdek onze werkwijze" → `/werkwijze`

**Voor wie**
- Eyebrow: Voor wie
- H2: "Voor mensen met een vol leven en een duidelijk doel"
- Lead: "REZA is er voor volwassenen die willen investeren in kracht, gezondheid, vitaliteit en duurzaam resultaat. Niet naast het leven, maar erin."
- Drie kaarten: "Een drukke carrière" / "Een gezin" / "Een duidelijk doel", elk met één regel.

**Vier pijlers**
- Eyebrow: Vier pijlers
- H2: "Eén persoon, vier onderling verbonden pijlers"
- Lead: "Training, voeding, mindset en herstel staan bij REZA nooit los van elkaar."
- Vier kaarten: Personal Training / Voedingsbegeleiding / Mentale coaching / Prestatie & herstel, elk één regel.

**Persoonlijke aanpak**
- Eyebrow: Persoonlijke aanpak
- H2: "Perfectie in begeleiding staat voorop"
- Lead: "Geen massaproductie van trainingsschema's en geen groepslesgevoel. Elke aanpak wordt zorgvuldig afgestemd op de persoon, het doel en de belastbaarheid."
- Twee kaarten: 1-op-1 / 1-op-2.
- Noot: "REZA biedt geen small-group training en geen groepslessen. Dat onderscheid is bewust."

**Wetenschap**
- Eyebrow: Wetenschap zichtbaar
- H2: "Wetenschap, vertaald naar uw praktijk"
- Lead: "REZA werkt evidence-first: training en voeding worden gebaseerd op actuele, kritisch beoordeelde wetenschappelijke inzichten en pas dan vertaald naar een persoonlijk plan."
- Vier stappen: Wetenschap → Persoonlijke toepassing → Praktische uitvoering → Meetbare progressie.

**Onderzoeksteaser**
- Eyebrow: Onderzoeken
- H2: "Wij verkopen geen trainingsmethode. Wij kunnen uitleggen waarom"
- Lead over systematische reviews en RCT's die zwaarder wegen dan een losse studie.
- CTA: "Bekijk onze onderzoeken" → `/onderzoeken`

**Werkwijze**
- Eyebrow: Werkwijze
- H2: "Gestructureerd, persoonlijk en doelgericht"
- Zes stappen met één regel elk: Intake, Analyse, Plan, Begeleiding, Meten, Bijsturen.

**Familie**
- Eyebrow: De mens achter REZA
- H2: "REZA staat voor Roberto, Esra en Zeynep Ayah"
- Lead over de familienaam en gedeelde waarden.
- Vier waarden: Krachtig, Familie, Gezondheid, Wetenschap.

**Slot-CTA**
- H2: "Klaar voor de volgende stap?"
- Lead: "Een persoonlijke kennismaking begint met een gesprek. Geen verplichtingen, geen verkooppraatje."
- CTA primair "Plan een persoonlijke kennismaking", secundair "Bekijk onze werkwijze".

**Conversie-elementen:** vijf CTA-knoppen plus de vaste header-CTA. Geen formulier op de pagina.
**Onderzoeksverwijzingen:** genoemd op categorieniveau (systematische reviews, RCT's), geen concrete studies.

---

## 3. Pagina 2 — Over REZA

**Route:** `/nl/over-reza`
**Metatitel:** "Over REZA"
**Metabeschrijving:** de tekst van de naamsectie.

**Secties:** twee, plus een losse CTA.

1. **H1 "Over REZA"** met daaronder H2 "De naam die alles vertelt" en één alinea over Roberto, Esra en Zeynep Ayah.
2. **H3 "Vijf waarden, iedere dag"** met vijf kaarten: Krachtig, Prestatiegericht, Familie, Gezondheid, Wetenschap.
3. CTA: "Plan een persoonlijke kennismaking".

**Onderzoeksverwijzingen:** geen.
**Formulieren:** geen.
**Gedocumenteerd hiaat in de code:** de sectie "Perfectie in begeleiding, als persoonlijke overtuiging" staat in de bronbriefing als open placeholder en is bewust niet ingevuld. Roberto's eigen verhaal ontbreekt volledig.

Totale paginalengte: circa 120 woorden. Dit is verreweg de dunste pagina van de site.

---

## 4. Pagina 3 — Begeleiding & Diensten

**Route:** `/nl/begeleiding`
**Metatitel:** "Begeleiding & Diensten"

**Secties:** intro, vijf dienstblokken, afsluiting met CTA.

- H1: "Begeleiding & Diensten"
- Lead: "Vijf pijlers, één persoonlijke aanpak. Bij REZA staat nooit een schema centraal, maar altijd u: uw doel, uw belastbaarheid en uw leven."
- Verborgen H2 "Onze diensten" (alleen voor schermlezers)
- Vijf H3-blokken:
  1. **Personal Training 1-op-1** — circa 45 woorden over individuele afstemming.
  2. **Personal Training 1-op-2** — circa 65 woorden, inclusief het expliciete onderscheid met small-group en groepslessen.
  3. **Voedingsbegeleiding** — circa 90 woorden. Noemt eiwit, voedingskwaliteit, energie-inname, haalbaarheid.
  4. **Mentale coaching** — circa 65 woorden over focus, mindset, gewoontes, met disclaimer dat dit geen psychologische of medische behandeling vervangt.
  5. **Prestatie & herstel** — circa 65 woorden over krachtontwikkeling, trainingsbelasting, herstel en slaap.
- Afsluiting: "Benieuwd wat deze begeleiding voor u kan betekenen? Een persoonlijke kennismaking geeft direct duidelijkheid, zonder verplichtingen."
- CTA: "Plan een persoonlijke kennismaking".

**Onderzoeksverwijzingen:** geen, ook niet waar de tekst wetenschappelijke begrippen gebruikt.
**Geen tarieven.** Bewust weggelaten omdat die nog niet zijn vastgesteld.

---

## 5. Pagina 4 — Werkwijze

**Route:** `/nl/werkwijze`
**Metatitel:** "Werkwijze"

- H1: "Werkwijze"
- Lead: "Gestructureerd, persoonlijk en doelgericht. Bij REZA weet u altijd waar u staat en wat de volgende stap is."
- Verborgen H2 "De stappen"
- Zes genummerde stappen. **De teksten zijn letterlijk dezelfde zes regels als de homepage-teaser** (`home.method.steps` wordt hergebruikt). De pagina voegt inhoudelijk niets toe aan wat de bezoeker op de homepage al las.
- CTA primair "Plan een persoonlijke kennismaking", secundair "Bekijk onze onderzoeken".

Totale unieke tekst op deze pagina: twee regels.

---

## 6. Pagina 5 — REZA Strength Log

**Route:** `/nl/strength-log`
**Metatitel:** "REZA Strength Log"

- H1: "REZA Strength Log"
- Lead: circa 45 woorden. Beschrijft de app als persoonlijke trainingstracker binnen het REZA-ecosysteem.
- Body: "Wilt u weten hoe REZA Strength Log aansluit op uw persoonlijke begeleiding? Neem dit gerust mee in een kennismakingsgesprek."
- CTA: "Plan een persoonlijke kennismaking".

**Gedocumenteerd hiaat in de code:** status van de app (live, besloten test, in ontwikkeling) is bewust opengelaten. Er is geen schermafbeelding, geen functieoverzicht en geen link naar de app.

Totale paginalengte: circa 75 woorden.

---

## 7. Pagina 6 — Onderzoeken

**Route:** `/nl/onderzoeken`
**Metatitel:** "Onderzoeken"

**Secties:** intro, beoordelingsmethode, evidence rating, vier voorbeeldstudies, afsluiting, twee CTA's.

- H1 "Onderzoeken", H2 "Training en voeding, onderbouwd door onderzoek", intro-alinea van circa 70 woorden.
- H3 "Hoe REZA onderzoek beoordeelt": alinea over studieontwerp, steekproefomvang, controlegroep, vertekening, effectgrootte en toepasbaarheid.
- H3 "REZA Evidence Rating": vier niveaus A tot en met D met korte omschrijving.
- H3 "Enkele voorbeelden uit onze kennisbibliotheek": vier kaarten.

| Onderwerp | Genoemde bron | Rating |
|---|---|---|
| Krachttraining, de grote lijn | ACSM Position Stand (2026), 137 reviews, 30.000+ deelnemers | A |
| Eiwit en spierbehoud | Morton e.a., 49 studies, 1.863 deelnemers | A |
| Trainingsvolume en spiergroei | Schoenfeld e.a., 15 studies | A/B |
| Trainen tot spierfalen | Grgic e.a., 15 studies | B |

- Afsluiting over het toevoegen en vervangen van inzichten.
- CTA primair "Plan een persoonlijke kennismaking", secundair "Bekijk onze werkwijze".

**Kritieke observatie:** de vier studies worden genoemd met auteur en jaartal, maar er staat **geen enkele klikbare link** naar de originele publicatie. De bezoeker kan niets controleren. Er is geen DOI, geen PubMed-verwijzing, geen tijdschriftnaam.

---

## 8. Pagina 7 — Contact

**Route:** `/nl/contact`
**Metatitel:** "Contact"

- H1: "Een persoonlijke kennismaking begint met een gesprek"
- Lead over kort vertellen wie u bent en waar u naartoe wilt.
- H2 "Wat u kunt verwachten" met drie punten: Geen verplichtingen, Persoonlijk contact, Persoonlijke reactie.
- **Formulier** met velden: Naam, E-mailadres, Telefoonnummer (optioneel), interesse-dropdown (1-op-1, 1-op-2, Voedingsbegeleiding, Mentale coaching, Prestatie & herstel, Anders), bericht, akkoordvinkje, verzendknop.
- Volledige set foutmeldingen en een bevestigingstekst.

**Techniek:** server-side validatie, honeypot, rate limiting, locale-bewuste foutmeldingen. Wacht nog op de e-mailconfiguratie.
**Ontbreekt:** geen adres, geen telefoonnummer, geen e-mailadres, geen openingstijden, geen reactietermijn, geen locatievermelding.

---

## 9. Beoordeling per onderdeel

### Wat al sterk is en behouden moet blijven

- **"Perfectie in begeleiding" als kernonderscheid.** Dit is een verdedigbare, concrete positionering en geen marketingfrase. Behouden.
- **Het expliciete verbod op groepslessen en small-group.** Dit maakt onmiddellijk duidelijk wat REZA wel en niet is. Zeldzaam scherp voor deze branche.
- **De wetenschapsflow op de homepage** (wetenschap → toepassing → uitvoering → progressie). Structuur klopt, uitwerking is te dun.
- **"Vijf waarden, iedere dag"** op Over REZA. Behouden als identiteitsanker.
- **De zes werkwijzestappen.** Structuur klopt volledig. Alleen de beschrijving is te kort.
- **De REZA Evidence Rating.** Dit is het beste idee op de hele site. Vrijwel geen enkele Nederlandse PT-website beoordeelt de eigen bronnen expliciet op kwaliteit.
- **De discipline om niets te verzinnen.** Waar informatie ontbrak, staat een gedocumenteerde placeholder in plaats van opvulling. Dat is de juiste keuze en die lijn houden we aan.
- **Contactformulier en foutmeldingen.** Vakkundig, warm geformuleerd, geen wijziging nodig behalve enkele microcopy-verfijningen.

### Wat inhoudelijk beter kan

- **Bijna alles is één regel lang.** Vrijwel elke kaart op de site bevat één zin. Dat leest snel, maar het draagt geen autoriteit. De bezoeker krijgt nergens het gevoel dat hier iemand zit die dit vak echt beheerst.
- **Vaktermen zonder inhoud.** "Belastbaarheid", "evidence-first", "trainingsbelasting" en "progressie" worden gebruikt maar nergens uitgelegd of ingevuld. Daarmee functioneren ze als sfeerwoorden in plaats van als bewijs van deskundigheid.
- **De voedingssectie blijft aan de veilige kant.** Eiwit en energie-inname worden genoemd, maar zonder enige onderbouwing of praktische invulling. Het is beter dan gemiddeld internetadvies, maar het is nog geen zichtbare expertise.
- **Mentale coaching is te generiek.** "Focus, mindset en gedragsverandering" is precies de formulering die iedere concurrent ook gebruikt. Het onderscheid tussen motivatie, gewoontevorming en consistentie ontbreekt.
- **De Werkwijze-pagina is een duplicaat.** Zes identieke regels als op de homepage. Voor Google is dat dunne content, voor de bezoeker een anticlimax.
- **Herstel wordt als bijzin behandeld.** Het staat achteraan in "Prestatie & herstel" terwijl het inhoudelijk een van de sterkste onderscheidende thema's is.
- **CTA-monocultuur.** Zeven van de negen CTA's zijn dezelfde knop naar het contactformulier. Iemand die de site voor het eerst bezoekt krijgt op de homepage vijf keer dezelfde vraag.

### Wat ontbreekt

- **Roberto zelf.** De naam Roberto komt op de hele site precies twee keer voor, beide keren als letter in een naamverklaring. Er staat geen achtergrond, geen ervaring, geen jaartal, geen foto, geen enkele reden waarom deze persoon dit werk goed doet. Dit is het grootste contentgat.
- **Klikbare bronnen op de Onderzoeken-pagina.** Zonder link is "onderbouwd" een claim in plaats van bewijs.
- **Inhoudelijke diepte op training.** Biomechanica, bewegingskwaliteit, techniek, belasting en belastbaarheid, progressieve overload, volume, intensiteit en individuele verschillen worden geen van alle uitgelegd.
- **Praktische informatie.** Locatie, bereikbaarheid, reactietermijn, hoe een eerste afspraak verloopt, wat iemand meeneemt.
- **Wat meten concreet betekent.** "Meten" is een stap in de werkwijze, maar de bezoeker weet niet wat er gemeten wordt.
- **Substantie op Strength Log.** De pagina belooft een instrument en toont niets.
- **FAQ of bezwaarafhandeling.** De twijfels die iemand van 52 met een drukke baan werkelijk heeft, komen nergens aan bod.

### Wat volledig vervangen moet worden

| Onderdeel | Reden |
|---|---|
| Homepage-sectie "Vier pijlers" | Conflicteert met "Vijf pijlers" op Begeleiding. Structurele fout. |
| Begeleiding-lead "Vijf pijlers" met 1-op-1 en 1-op-2 als pijler | 1-op-1 en 1-op-2 zijn begeleidingsvormen, geen inhoudelijke pijlers. |
| Alle bodycopy van Werkwijze | Duplicaat van de homepage. |
| De vier studieblokken op Onderzoeken | Vervangen door een volledige, geverifieerde en aanklikbare bibliotheek. |
| Strength Log, volledige pagina | Te dun om te bestaan in de huidige vorm. |
| Over REZA, volledige pagina op de waardensectie na | Mist het enige dat deze pagina rechtvaardigt. |

---

## 10. Vastgestelde inconsistenties

1. **Vier versus vijf pijlers.** Homepage zegt vier, Begeleiding zegt vijf. Beide staan live. Dit is de belangrijkste structurele fout op de site.
2. **De naamverklaring staat er twee keer.** Homepage-sectie "Familie" en Over REZA "De naam die alles vertelt" vertellen hetzelfde verhaal in vrijwel dezelfde woorden.
3. **Vier waarden op de homepage, vijf op Over REZA.** "Prestatiegericht" ontbreekt op de homepage zonder aanwijsbare reden.
4. **Werkwijze is letterlijk gedupliceerd** tussen homepage en subpagina.
5. **Meta-titel van de homepage** is de merknaam in plaats van een beschrijvende titel. Voor zoekresultaten is dat een gemiste kans.
6. **De EN-vertaling spiegelt alles één op één.** Elke wijziging in `nl.ts` moet gelijktijdig in `en.ts`, anders breekt de TypeScript-build.
