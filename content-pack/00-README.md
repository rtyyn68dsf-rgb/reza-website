# REZA Health & Performance — Website Content Pack

**Datum:** 12 augustus 2026
**Scope:** uitsluitend content. Er is geen code, styling, component of functionaliteit gewijzigd.
**Bron:** de volledige codebase `reza-website`, gelezen op 12 augustus 2026.

---

## Inhoud

| Bestand | Wat erin staat |
|---|---|
| `01-nulmeting.md` | Alle zeven pagina's zoals ze nu zijn. Secties, koppen, bodycopy, CTA's, formulieren. Plus de beoordeling: wat sterk is, wat beter kan, wat ontbreekt, wat vervangen moet. |
| `02-contentstrategie.md` | Positionering, de definitieve vijf pijlers, doelgroep, tone of voice, kernboodschap, CTA-strategie per pagina, SEO-uitgangspunten. |
| `03-copy-home-en-over-reza.md` | Volledige nieuwe copy, sectie voor sectie. |
| `04-copy-begeleiding-en-werkwijze.md` | Volledige nieuwe copy. De inhoudelijk zwaarste teksten van het pakket. |
| `05-copy-onderzoek-strengthlog-contact.md` | Volledige nieuwe copy, inclusief formulier-microcopy. |
| `06-onderzoeksbibliotheek.md` | 60 geverifieerde publicaties met auteurs, jaar, tijdschrift, DOI, PMID, rating en praktijkvertaling. |
| `07-gaps-aanbevelingen-en-controle.md` | Wat u nog moet aanleveren, wat er ontbreekt, volgorde van uitvoeren, technische aandachtspunten en de eindcontrole. |

---

## Drie dingen die u eerst moet weten

**1. Er stond een echte fout op de site.** De homepage zegt "vier pijlers", de Begeleiding-pagina zegt "vijf pijlers" en telt daarbij 1-op-1 en 1-op-2 mee als pijler. Dat is opgelost volgens uw keuze: vijf inhoudelijke pijlers (Training & beweging, Voeding, Mentale coaching, Prestatie, Herstel), met de begeleidingsvorm apart.

**2. De onderzoeksbibliotheek is geverifieerd, de samenvattingen nog niet.** Alle 60 publicaties zijn op titel, auteurs, jaar, tijdschrift, DOI en PMID rechtstreeks opgehaald bij PubMed. Wat er in dit pakket staat, bestaat en klopt bibliografisch. De inhoudelijke samenvatting per studie moet iemand nog naast het abstract leggen voordat het live gaat. Vijf studies zijn gemarkeerd met ⚠ waar ik zelf twijfel.

**3. Zeven feiten ontbreken.** Ze staan als `[[dubbele haken]]` in de copy: vestigingsplaats, contactgegevens, duur van de kennismaking, reactietermijn, jaren ondernemerschap, opleidingen en de status van Strength Log. Die zijn bewust niet ingevuld. Vijf ervan kost u vijf minuten en ze maken de teksten aanzienlijk sterker. Zie bestand 07, sectie E1.

---

## Voor de coach die dit verwerkt

Alle zichtbare tekst staat in `src/i18n/dictionaries/nl.ts`. De pagina's bevatten geen losse copy. **Elke wijziging in `nl.ts` moet gelijktijdig in `en.ts`**, anders faalt de TypeScript-build op het gedeelde `Dictionary`-type. De Engelse vertaling zit niet in dit pakket.

Twee structurele wijzigingen zijn nodig:

- een nieuwe sleutel `werkwijze.steps`, zodat de Werkwijze-pagina niet langer dezelfde zes regels toont als de homepage;
- een eigen datamodel voor de evidence library, bijvoorbeeld `src/data/studies.ts`. Zestig studies met tien velden passen niet meer in een platte array in het woordenboek.

Volledige technische notities in bestand 07, sectie F3.
