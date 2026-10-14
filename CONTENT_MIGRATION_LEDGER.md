# CONTENT MIGRATION LEDGER — REZA Health & Performance redesign

Datum: 14 oktober 2026. Opgesteld vóór de implementatie; de kolom **Status na redesign** is na de implementatie
ingevuld en gecontroleerd (zie §9 en `REDESIGN_QA_REPORT.md`).

**Prioriteit:** **P0** exact vergrendeld · **P1** betekenis behouden, herschrijven toegestaan · **P2** aantoonbare doublure,
mag worden samengevoegd.
**Bron:** tenzij anders vermeld `src/i18n/dictionaries/nl.ts` (NL) en `en.ts` (EN). Alle aantallen komen uit de data
(`src/data/studies.ts`, `src/data/blog.ts`) en worden nergens hardgecodeerd.

## 0. Route-inventaris (berekend uit de databron)

| Paginatype | Routes per taal | NL + EN |
| --- | --- | --- |
| Marketing | `/`, `/over-reza`, `/begeleiding`, `/werkwijze` | 8 |
| Product | `/strength-log`, `/maaltijdbriefing` | 4 |
| Onderzoek | `/onderzoeken` + **169** `/onderzoeken/[slug]` | 340 |
| Blog | `/blog` + **6** `/blog/[slug]` (1 concept niet gepubliceerd) | 14 |
| Formulier | `/contact` | 2 |
| Juridisch | `/privacy`, `/cookies`, `/disclaimer` | 6 |
| Systeem | 404 (`[locale]/not-found`, root `not-found`, catch-all), `error`, `global-error`, `/api/evidence`, `sitemap.xml`, `robots.txt` | — |

Redirects in `next.config.ts` (studieslugs, `/flows`, `/ai-solutions`) blijven ongewijzigd. Er verandert geen URL.

## 1. Sitebreed

| Element | Huidige inhoud | Prio | Nieuwe locatie | Status na redesign |
| --- | --- | --- | --- | --- |
| Merknaam, logo | "REZA Health & Performance", schildlogo (`public/brand`) | P0 | Header (schild + woordmerk), footer (volledig logo), OG-beelden ongewijzigd | ✔ |
| Bedrijfsgegevens | KvK 42121379 · Stadsring 201, 3817 BA Amersfoort (`src/data/company.ts`) | P0 | Footer-identiteitsregel, proefles-folio's | ✔ ongewijzigd uit `company.ts` |
| Primaire CTA | "Plan uw gratis proefles" | P0 | Header, mobiel menu, alle pagina's → `/{locale}/contact` | ✔ |
| Taalwissel NL/EN met hreflang/lang | header desktop + mobiel | P0 | Header desktop + mobiel, ≥44×44px | ✔ (Header-test) |
| Skiplink | "Ga direct naar de inhoud" | P0 | Ongewijzigd, nieuw focusontwerp | ✔ |
| Cookie-instellingen | footerlink | P0 | Footer | ✔ |
| Analytics-toestemmingsbalk | NL/EN tekst, toestaan/weigeren, privacylink | P0 (tekst) | Zelfde tekst, nieuw ontwerp; conversie-event pas na geslaagde verzending | ✔ |
| Footer-tagline | "Persoonlijke, wetenschappelijk onderbouwde begeleiding…" | P1 | Footer | ✔ |
| Organization JSON-LD, canonical, hreflang | `buildOrganizationJsonLd`, `buildAlternates` | P0 | Ongewijzigd; pagina's gebruiken nu hun eigen `meta.title` | ✔ |

## 2. Homepage `/`

| Element | Huidige inhoud | Prio | Nieuwe locatie (hoofdstuk) | Status |
| --- | --- | --- | --- | --- |
| H1 | "Sterker worden op een manier die in uw leven past." | P1 | 1 Hero, zonder cursief accent | ✔ ongewijzigde tekst |
| Lead | kracht, voeding, herstel; programma volgt lichaam, agenda, dagelijks leven | P1 | 1 Hero, aangevuld met "alleen één-op-één of met z'n tweeën" | ✔ |
| Plaats + vorm | stond niet in de hero | P1 (nieuw zichtbaar) | 1 Hero: kantlijnregel "Amersfoort · 1-op-1 en 1-op-2" + feitenregel onder de knop | ✔ |
| Vijf pijlers als regel in hero | 5 namen | P2 | Verhuisd naar het Performance Folio en hoofdstuk 5 | ✔ |
| Performance Profile-link in hero | "Nog niet zeker? Doe de 4-minutencheck" | P1 | Hoofdstuk 7 (na de dienst) | ✔ |
| Radar "Prestatieprofiel · Voorbeeld" | illustratie, geen data | P2 | **Vervangen** door het Performance Folio (codeert echte structuur) | ✔ |
| Voor wie (titel, lead, 3 punten) | "Voor mensen die al iets geprobeerd hebben"; Werk dat voorgaat / **Een lichaam met een geschiedenis** / Een reden die verder gaat dan uzelf | P1 (titel "Een lichaam met een geschiedenis" P0 op verzoek) | 2 Herkenning | ✔ |
| 1-op-1 / 1-op-2 | "Alleen 1-op-1 en 1-op-2"; definities | P0 (definities) / P1 (lead) | 4 Vorm, met 1:1 en 1:2 als feitelijke beeldankers; lead versmald (zie §8) | ✔ |
| Achter REZA | jurist; vragen mag altijd; ondernemer in de sport | P1 | 3 Wie u begeleidt (eerder: van positie 7 naar 3) | ✔ |
| "Waar het bewijs dun is, hoort u dat ook" | stond alleen op Over REZA | P0 (zin) | 3 Wie u begeleidt + Over REZA | ✔ |
| Gratis proefles: 3 stappen + 4 feiten | Aanmelden / Kort intakegesprek / Samen trainen; 60 min incl. intake; Stadsring 201; iemand mee; gratis | **P0** | 8 Proefles (stappen) + 1 Hero (feitenregel) + Contact | ✔ |
| Kennisbank-teaser (Evidence library, Blog, Performance Profile) | 3 kaarten + "Nieuw: n publicaties" | P1 | 6 Bewijs (bibliotheek, live data) en 7 Verder (artikelen, profiel, tools) | ✔ |
| App-balk Strength Log | "Lancering 1 januari 2027 · Strength Log komt op uw telefoon" | P0 (datum/status) | 7 Verder, met status "In ontwikkeling" | ✔ |
| Slot | "Plan uw gratis proefles" + lead ("…Als dat niet zo is, zeggen we dat.") | P0 (eerlijkheidszin) | 8 Proefles | ✔ |
| Formulier op de homepage (`#proefles`) | volledig formulier | P2 | Eén plek: `/contact` (canonieke bestemming) | ✔ |
| Meta title/description | "Persoonlijke kracht- en gezondheidsbegeleiding in Amersfoort | REZA" | P0 | Ongewijzigd | ✔ |
| Breadcrumb JSON-LD | Home | P0 | Ongewijzigd | ✔ |

## 3. Over REZA `/over-reza`

| Element | Inhoud | Prio | Nieuwe locatie | Status |
| --- | --- | --- | --- | --- |
| H1 + intro | "Waarom REZA bestaat"; bewust minder mensen begeleiden | P1 | Paginakop | ✔ |
| Achtergrond Roberto | jurist; "standpunt zonder onderbouwing houdt geen stand"; ondernemer in de sport; mensen op de vloer | P1 (feiten jurist/ondernemer: **vereist bevestiging** van duur "jarenlang") | Verhaal met kantlijn (naam, rol, achtergrond) | ✔ |
| Wat u hiervan merkt | vragen worden beantwoord; **Waar het bewijs dun is, hoort u dat ook**; voortgang vastgelegd | P0 (zin) / P1 | Verhaal + uitgelichte zin | ✔ |
| De naam | familienaam; mensen die op u rekenen | P1 | Eigen sectie | ✔ |
| Vijf waarden | Krachtig, Prestatiegericht, Familie, Gezondheid, Wetenschap + beschrijving | P1 | Typografische lijst (geen kaarten) | ✔ |
| Slot | werkwijze + proefles | P1 | CTA-blok: proefles primair, werkwijze secundair | ✔ |
| Meta | `overReza.meta` (nu ongebruikt) | P1 | Wordt nu gebruikt als title/description | ✔ |

## 4. Begeleiding `/begeleiding`

| Element | Inhoud | Prio | Nieuwe locatie | Status |
| --- | --- | --- | --- | --- |
| H1 + lead | "Vijf pijlers, één plan"; één vraag wordt uitgangspunt | P1 (lead versmald, §8) | Paginakop + systeemschema | ✔ |
| Vijf pijlers (titel + alinea's) | Training & beweging, Voeding, Gedrag en gewoontes, Prestatie, Herstel | P0 (namen) / P1 (tekst) | Samenhangend systeem met index in de kantlijn en ankerlinks | ✔ |
| Doorverwijzing per pijler | voeding → arts/diëtist; gedrag → geen psychologische behandeling | **P0** | Ongewijzigd binnen de pijler | ✔ |
| Bronnen per pijler | Momma 2022, Lee 2020 (Prestatie), Craven 2022 (Herstel) | **P0** | Kantlijn "Bronnen" bij de pijler, link naar studiepagina | ✔ |
| Gezondheidsgrens | "REZA biedt begeleiding binnen sport…" | **P0** | Eigen blok "Grenzen van de begeleiding" | ✔ |
| 1-op-1 / 1-op-2 | titel, lead, 2 definities | P0 (definities) | Vormblok | ✔ |
| Performance Profile (NL) | kaart met grens "geen medische diagnose", antwoorden niet bewaard | **P0** (grenzen) | Na de dienst, vóór het slot | ✔ |
| Slot + microcopy | "Tarieven bespreken we in het gesprek…" | **P0** (geen prijzen) | CTA-blok | ✔ |
| Meta | `begeleiding.meta` (nu ongebruikt) | P1 | Wordt nu gebruikt | ✔ |

## 5. Werkwijze `/werkwijze`

| Element | Inhoud | Prio | Nieuwe locatie | Status |
| --- | --- | --- | --- | --- |
| H1 + lead | zes stappen; eerste vier eenmalig, laatste twee doorlopend | P0 (structuur) | Paginakop + cyclus­schema | ✔ |
| Zes stappen (2 alinea's elk) | Intake, Analyse, Plan, Begeleiding, Meten, Bijsturen | P0 (volgorde/namen) / P1 (tekst) | Maatlat-tijdlijn; stap 5–6 als lus | ✔ |
| "Van onderzoek naar uw dinsdagavond" (4 stappen) | onderzoek → toepasbaar → uitvoerbaar → wat gebeurt | **P0** (titel) / P1 | Eigen hoofdstuk | ✔ |
| Wat u kunt verwachten | proefles 60 min; eerlijk als het niet past; groep-gedijers verkeerde plek | P0 | Eigen blok | ✔ |
| Performance Profile (NL) | "Weten waar u nu staat?" | P1 | Na verwachtingen | ✔ |
| CTA's | proefles + onderzoeken | P1 | CTA-blok (proefles primair) | ✔ |
| Meta | `werkwijze.meta` (nu ongebruikt) | P1 | Wordt nu gebruikt | ✔ |

## 6. Onderzoeksbibliotheek `/onderzoeken` en 169 details

| Element | Inhoud | Prio | Nieuwe locatie | Status |
| --- | --- | --- | --- | --- |
| H1 + intro | "Waar onze keuzes op gebaseerd zijn"; ook tegenvallende studies | P1 (eerste zin versmald, §8) | Paginakop + bibliotheekfolio | ✔ |
| Live stand | aantal (169), laatst bijgewerkt (12 okt 2026), nieuw (2) | **P0** (uit data) | Bibliotheekfolio + bewijsverdeling A–D (uit data) | ✔ |
| Twee manieren | praktisch / diep | P1 | Onder de kop | ✔ |
| Hoe wij onderzoek beoordelen | 4 alinea's | P1 | Eigen sectie met kantlijn | ✔ |
| Ratingschaal A–D | labels + definities | **P0** | Schaal met verdeling | ✔ |
| Zoeken, pijlerfilter, niveau, leeslaag, nieuw, sortering, chips, URL-state, `/`-sneltoets, Escape | — | P0 (functie) | Behouden; lijst staat nu in de statische HTML (geen `Suspense`-bailout) | ✔ |
| Index-rij | nr, jaar, pijler, NIEUW, titel/plainTitle, onderwerp, verdict/summary, auteur, tijdschrift, rating | P0 | Nieuwe rij-opmaak, dezelfde velden | ✔ |
| Slot + medische disclaimer | "Deze bibliotheek is geen bijlage…"; disclaimer | **P0** (disclaimer) | Onder de lijst | ✔ |
| Detail: titel, plainTitle, origineel onderwerp, pijler, rating + uitleg, NIEUW | — | P0 | Kop + kantlijn | ✔ |
| Detail: verdict/practice, bevindingen, voor wie, omvang, waar op letten, praktijk | — | **P0** | Leeskolom, zelfde volgorde | ✔ |
| Detail: methode, populatie, interventie, uitkomsten, beperkingen, belangenverstrengeling | ingeklapt | **P0** | Ingeklapt `details`, zelfde velden | ✔ |
| Detail: auteurs, jaar, tijdschrift, DOI, PMID, bronlink | — | **P0** | Kantlijn "Bron" + bronblok | ✔ |
| Detail: vorige/volgende in pijler, breadcrumb, JSON-LD | — | P0 | Behouden; breadcrumb-JSON-LD gebruikt nu `?pijler=` | ✔ |
| Meta | title "{topic} | Evidence library"; description afgekapt | P0 | Label wordt "Onderzoeksbibliotheek"/"Research library" | ✔ |
| Meta bibliotheek | "167 geselecteerde publicaties" (onjuist) | P0-fout | `{count}` uit de data | ✔ |

## 7. Overige pagina's

| Route | Element | Prio | Nieuwe locatie | Status |
| --- | --- | --- | --- | --- |
| `/blog` | hero, "Structuur laatst bijgewerkt", zoeken, categorie, teller, lege staat | P1 | Redactionele index (datum · categorie · titel · samenvatting) | ✔ |
| `/blog/[slug]` | titel, auteur + rol, publicatie- en bijwerkdatum, inhoud met tussenkoppen/links, bronnen (bibliotheek + aanvullend met DOI/PMID), beperkingen, medische disclaimers, gerelateerd, profiel (NL), terug | **P0** (bronnen, disclaimers, datums) | Lange-leespatroon met kantlijn | ✔ |
| `/strength-log` | uitleg, onderdeel van begeleiding, app: lancering 1 januari 2027, iOS/Android in voorbereiding, "nog niets te downloaden", vooruitblik inlogscherm | **P0** (status/disclaimer) / P1 (uitleg, versmald §8) | Status-folio + geannoteerde vooruitblik | ✔ |
| `/maaltijdbriefing` | hoe het werkt, wat dit niet is, demo met watermerk en onzekerheid, alleen voor klanten, CTA | **P0** (grenzen, demostatus) | Geannoteerde demo met statusregel | ✔ |
| `/contact` | H1, lead, 3 geruststellingen, formulier (naam, e-mail, telefoon optioneel, 1-op-1/1-op-2 optioneel, doel, privacybevestiging), profielmelding `?bron=performance-profile`, `?voorkeur=one|two` | **P0** (velden, bevestiging, grondslag) | Compacte conversiepagina; keuze als twee radioknoppen; privacybevestiging ongewijzigd | ✔ |
| `/privacy`, `/cookies`, `/disclaimer` | volledige teksten in `src/data/juridisch/*.ts` | **P0** | Alleen nieuwe leesweergave; databestanden ongewijzigd (checksum in QA-rapport) | ✔ |
| 404 / error | titel, lead, terug/opnieuw | P1 | Nieuw ontwerp, zelfde tekst | ✔ |

## 8. Herschreven of versmalde claims (NL; EN gelijk meegetrokken)

| Plaats | Was | Wordt | Reden |
| --- | --- | --- | --- |
| `home.vorm.lead` | "Bij meer dan twee mensen kan een trainer niet meer per herhaling zien wat er gebeurt, en dan wordt corrigeren gokken." | "REZA begeleidt bewust nooit meer dan twee mensen tegelijk. Zo wordt bij iedere herhaling meegekeken en kan er direct worden bijgestuurd, in plaats van achteraf." | Universele claim over trainers → REZA-werkwijze |
| `begeleiding.vorm.lead` | "bij meer mensen kunt u niet meer iedere herhaling zien" | "met één of twee mensen kan iedere herhaling worden gezien en direct worden bijgestuurd" | idem |
| `begeleiding.lead`, formulier-placeholder | "van een terugkerende klacht af" | "beter omgaan met een terugkerende klacht" | Geen behandelbelofte |
| `begeleiding.services[2]` | "Bijna niemand haakt af omdat het programma verkeerd was." / "Motivatie is … het minst bruikbare aangrijpingspunt" | "Wat we in de praktijk het vaakst zien: mensen haken niet af omdat het programma verkeerd was, maar …" / "een onbetrouwbaar aangrijpingspunt" | Universeel → eigen praktijkwaarneming |
| `begeleiding.services[3]` | "Kracht is daarbij de meest bruikbare graadmeter." | "Kracht is daarbij voor ons een van de bruikbaarste graadmeters." | Absolute claim |
| `begeleiding.services[4]` | "Slaap weegt daarin het zwaarst en wordt het meest onderschat" | "Slaap is daarin een van de belangrijkste factoren en wordt vaak onderschat" | Absolute claim over slaap |
| `werkwijze.steps[1]` | "…is de snelste manier om er weer mee te stoppen" | "…is een bekende manier om er weer mee te stoppen" | Absolute claim |
| `werkwijze.steps[2]` | "…heeft geen trainingsprobleem" | "…heeft waarschijnlijk geen trainingsprobleem" | Absolute claim |
| `werkwijze.steps[5]` / `home.method` | "Een programma dat drie maanden ongewijzigd blijft, is een programma waar niemand naar heeft gekeken." | "Blijft een programma drie maanden ongewijzigd, dan is dat voor ons een teken dat er niet goed genoeg is gekeken." | Universeel → REZA-maatstaf |
| `onderzoeken.heroIntro[0]` | "Iedere aanbieder in deze branche noemt zichzelf onderbouwd." | "‘Onderbouwd’ is snel gezegd." | Universele claim over concurrenten |
| `strengthLog.lead` | "Vrijwel iedereen overschat de eigen consistentie…" / "niemand meer precies" | "Veel mensen overschatten hun eigen consistentie…" / "weet u zelden nog precies" | Universele claim |
| `strengthLog.sections[0]` | "het enige middel om vast te stellen of de aanpak werkt" / "een plateau … bijna altijd samenvalt met iets buiten de gym" | "een van de belangrijkste middelen…" / "of een plateau … samenvalt met iets buiten de gym" | Absolute claims |
| EN `begeleiding.services` | oudere, langere tekst met onbebronde claims ("a set left with four reps in reserve does demonstrably less", "the optimum sits lower than they think") | inhoudelijk gelijk aan de Nederlandse versie | NL/EN-pariteit; onbebronde claims weg |

## 9. Feiten die bevestiging van Roberto vereisen

1. Duur van "jarenlang jurist" en "al jaren ondernemer in de sport" (nu vaag geformuleerd, niet gekwantificeerd).
2. "De meeste mensen die bij REZA komen zijn geen beginners" (praktijkuitspraak, niet controleerbaar).
3. Wie de proefles en de sessies geeft (de site zegt nu "Roberto neemt persoonlijk contact op" en "uw trainer";
   er wordt nergens geclaimd dat Roberto elke sessie zelf geeft).
4. Of `info@rezahealthandperformance.nl` (staat in de disclaimer) als alternatief contactkanaal op de contactpagina mag.
5. Status Maaltijdbriefing: in de app beschikbaar voor klanten of nog in ontwikkeling? De site zegt "demo, onderdeel
   van de begeleiding" en claimt geen beschikbaarheid buiten de demo.
6. Navigatiekeuze: Strength Log stond sinds 6 oktober als los hoofdmenu-item; nu onder "Kennis & tools" (zie
   `REDESIGN_AUDIT.md`). Akkoord?
7. Eén studiesamenvatting bevat een je-vorm (`studies100.ts`, rustintervallen: "rust kun je dus afstemmen"). Niet
   aangepast: volgens de actualiteitstoets wordt een record niet gewijzigd zonder nieuwe verificatiedatum.

## 10. Juridische teksten — exact gelijk gebleven

`src/data/juridisch/privacy.ts`, `cookies.ts`, `disclaimer.ts`, `types.ts`: geen wijziging (SHA-256 vóór en na in
`REDESIGN_QA_REPORT.md`). Het ongebruikte, oudere `privacy`-blok in de woordenboeken is evenmin aangepast.
