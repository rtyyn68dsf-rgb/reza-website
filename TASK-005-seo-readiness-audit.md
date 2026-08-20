# TASK-005 — SEO Readiness Audit (voorstel, vóór indexatie)

**Datum:** 20 augustus 2026
**Status:** voorstel — geen implementatie uitgevoerd. Alleen bevindingen, prioritering en impact-inschatting, zoals gevraagd.
**Scope:** technische SEO-status van de huidige branch (`claude/seo-readiness-audit-task-005-cmhlav`, gelijk aan `main` op commit `56ed60d`, "Designsysteem-pivot: Concept 1 'The Private Atelier'").

---

## ⚠️ Vooraf: discrepantie met de TASK-004-samenvatting

Voordat de eigenlijke audit: de goedkeuring van TASK-004 beschrijft werk (OpenGraph per pagina, homepage-metadata, JSON-LD `@graph` met gescheiden Article + FAQPage, verwijderde geneste `@context`/publisher-vervuiling, `noindex, nofollow` bewust actief) dat ik **niet terugvind in deze codebase**. Concreet, na doorzoeken van `src/`:

- Geen enkele `application/ld+json` / JSON-LD-structuur aanwezig, nergens.
- Geen enkele pagina zet een eigen `openGraph`-object in `generateMetadata` — alleen een generiek sitebreed default in `src/app/[locale]/layout.tsx` (`type`, `locale`, `siteName`; geen titel/beschrijving/afbeelding).
- `src/app/robots.ts` geeft op dit moment `{ rules: { userAgent: "*", allow: "/" } }` — dat is index/follow, niet `noindex, nofollow`.
- Geen `robots`-veld (meta-noindex) waar dan ook in de metadata.
- De git-geschiedenis van `main` (waarvan deze branch is afgetakt) bevat geen commits die bij deze beschrijving passen; de laatste commit is de designsysteem-pivot.

Ik vermeld dit expliciet in plaats van de audit hierop te baseren alsof het al klopt — dat zou zelf een claim toevoegen die niet klopt met de code. Mogelijke verklaring: het TASK-004-werk staat op een branch/PR die niet in `main` is beland, of deze sessie is vanaf een andere basis gestart dan waar dat werk staat. **Graag eerst bevestigen welke branch het daadwerkelijke TASK-004-werk bevat**, vóórdat de onderstaande prioriteiten worden vastgesteld — dat verandert de nulmeting voor deze audit.

De audit hieronder beschrijft de code zoals die *nu, hier* aanwezig is, en behandelt "TASK-004 daadwerkelijk in de indexatie-branch krijgen" als het eerste, noodzakelijke punt.

---

## 1–3. Bevindingen, prioriteit en crawl/indexatie-impact

### a) sitemap.xml / next-sitemap

`src/app/sitemap.ts` gebruikt Next.js' eigen App Router-sitemapconventie (`MetadataRoute.Sitemap`) — er is **geen `next-sitemap`-package** in `package.json`, en die is ook niet nodig: de native oplossing is de huidige aanbevolen aanpak en dekt hreflang-alternates per URL, wat hier ook gebeurt.

Bevindingen:
- `lastModified: new Date()` geeft bij élke build, voor élke URL (334 stuks: 2 locales × (7 routes + 160 studies)), de builddatum mee — geen echte wijzigingsdatum. Google behandelt dit als hint, geen garantie, maar een structureel onjuiste waarde helpt niet. *Aanbevolen*, geen blocker.
- `BASE_URL` staat als losse stringliteral in drie bestanden (`sitemap.ts`, `robots.ts`, `src/lib/seo.ts`) — nu consistent, maar een gemist punt bij een toekomstige wijziging (bv. domeinwissel) laat canonical/sitemap/robots uit elkaar lopen, wat rechtstreeks indexatie-impact heeft. *Aanbevolen*, wel goedkoop om nu te fixen.
- Sitemap bevat alle 334 URL's zonder uitzondering, inclusief de volledige EN-set. Geen expliciete beslissing zichtbaar of `/en/...` al klaar is voor indexatie naast `/nl/...`. *Noodzakelijk om te beslissen*, niet per se om te bouwen.

### b) Routes met generieke OG-metadata

Op dit moment hebben **alle** routes generieke OG-metadata — niet "een aantal resterende", maar de volledige set: home, de 6 subpagina's, en alle 160 `/onderzoeken/[slug]`-pagina's. Reden: Next.js kopieert een pagina's `title`/`description` niet automatisch naar `openGraph.title`/`openGraph.description` — dat moet apart gezet worden, en gebeurt nergens. Gevolg: elke gedeelde link (WhatsApp, LinkedIn, Slack, Facebook) toont voor elke pagina dezelfde generieke sitenaam/omschrijving, nooit de paginaspecifieke titel of studie-samenvatting.

Aanvullend ontbreekt:
- Elke `openGraph.images` — geen enkele OG-afbeelding, sitebreed of per pagina. `public/brand/` bevat alleen kleine merklogo's (64px nav-logo, hero-logo), niets op 1200×630 gesneden voor OG-gebruik. Geen `opengraph-image.tsx`/`.png`-conventiebestand aanwezig.
- Geen Twitter Card-metadata (`twitter: {...}`) — de meeste clients vallen terug op OG, maar niet gegarandeerd overal.

Impact: dit raakt vooral social-CTR en previews, niet de kale crawlbaarheid — zie sectie 3.

### c) Article-schema: image/author-afweging

Omdat er nu nergens JSON-LD staat, is dit een vooruitblikkende beslissing, geen review van iets dat al (fout) draait. Twee punten die bewust gemaakt moeten worden vóórdat dit gebouwd wordt:

- **image** — de 160 studiepagina's zijn samenvattingen van extern PubMed-onderzoek, geen eigen REZA-content met foto/illustratie. Er is geen per-studie afbeelding. Opties: (1) één herbruikte generieke REZA-afbeelding voor alle 160 `Article`-items — afgeraden: Google's eigen richtlijnen ontmoedigen één hergebruikte afbeelding over veel Article-items, dat kan rich-result-geschiktheid juist ondermijnen; (2) `Dataset`/`ScholarlyArticle`-achtig schema.org-type gebruiken in plaats van `Article` voor deze samenvattingspagina's — geen afbeeldingsvereiste, en inhoudelijk een betere match ("samenvatting van andermans onderzoek" is geen REZA-artikel); (3) `Article`/`FAQPage`-schema bewaren voor echt eigen, langere REZA-content zodra die bestaat, en de studiepagina's er (nog) buiten laten. Mijn voorkeur: (2) of (3), niet (1) — dit is een contentmodel-keuze, dus expliciet voorleggen in plaats van stilzwijgend kiezen.
- **author** — REZA heeft geen gepubliceerde auteursidentiteit/bio op de site; "Over REZA" laat het persoonlijke achtergrondverhaal bewust weg (bestaande content-pack-notitie: "bewust weggelaten in plaats van verzonnen"). Een `Article.author` zonder een echte, controleerbare persoon zou precies het soort verzonnen claim zijn dat vermeden moet worden. Enige nu waarheidsgetrouwe optie: `author` als `Organization` (REZA Health & Performance + site-URL), geen `Person`-auteur, totdat er echte auteursbio-content is.

### d) robots.txt-strategie richting productie

- `robots.ts` staat nu onvoorwaardelijk alles toe, ongeacht omgeving — geen onderscheid tussen een preview-deploy en de uiteindelijk voor indexatie goedgekeurde productie-deploy.
- Belangrijker: er is nu **geen werkende noindex-mechaniek**, ondanks dat de instructie is om `noindex, nofollow` bewust actief te houden. Dit moet als eerste, op zichzelf staande stap hersteld worden, los van al het andere in deze audit.
- Voorgestelde aanpak (voorstel, niet geïmplementeerd):
  - Indexeerbaarheid laten hangen aan één expliciete, bewust om te zetten vlag (bv. een gedeelde config-waarde), niet aan impliciete env-detectie (`VERCEL_ENV === "production"` alleen) — want zodra dit naar het echte productiedomein gepromoot wordt, zou een zuiver env-gebaseerde check vanzelf omslaan naar indexeerbaar, zonder aparte go/no-go-stap. Dat botst met "niet wijzigen zonder expliciete opdracht".
  - Zolang die vlag uit staat: `robots.ts` → `disallow: "/"`, én elke pagina's metadata → `robots: { index: false, follow: false }`. Beide nodig: robots.txt voorkomt alleen crawlen, niet indexeren van URL's die via externe links al bekend zijn bij Google — de meta/header-noindex is wat indexatie daadwerkelijk tegenhoudt.
  - De `sitemap`-regel in robots.txt is nu ook onvoorwaardelijk; tijdens de noindex-fase maakt dat weinig uit (sitemap-vermelding op zich is niet schadelijk), maar wordt pas relevant zodra indexatie wordt toegestaan.

---

## Prioritering

**Noodzakelijk (vóór een verantwoorde indexatie-beslissing):**
1. Discrepantie met TASK-004 oplossen — bevestigen welke branch het daadwerkelijke OG/JSON-LD/robots-werk bevat, en dat samenvoegen met de branch die naar productie gaat. Niets anders in deze lijst is zinvol zonder deze nulmeting.
2. Werkende `noindex, nofollow` herstellen (robots.ts disallow + meta `robots` per pagina) — wat nu gedacht wordt actief te zijn, staat niet in deze code.
3. Indexeerbaarheid achter één expliciete, bewuste vlag zetten (geen impliciete env-inferentie).
4. Author/image-aanpak voor Article/FAQPage-schema vastleggen (Organization-auteur, geen verzonnen afbeelding) — vóór JSON-LD gebouwd wordt, niet erna.

**Aanbevolen (rond indexatie, niet blokkerend):**
5. Per-pagina OpenGraph (titel/beschrijving/afbeelding) — minimaal de 7 hoofdroutes; studiepagina's eventueel met een bewust gekozen gedeelde fallback-afbeelding.
6. Eén echte OG-afbeelding (1200×630) — bestaat nu niet.
7. Bewust beslissen of `/en/...` al mee-indexeert bij launch, of pas als de EN-content compleet is.
8. `BASE_URL` centraliseren naar één plek (`seo.ts`) i.p.v. drie keer gedupliceerd.
9. Twitter Card-metadata als bodem, ook vóórdat er per-pagina-afbeeldingen zijn.

**Later (na indexatie, niet blokkerend):**
10. Echte `lastModified`-waarden in `sitemap.ts` i.p.v. builddatum.
11. `manifest.json`/apple-touch-icon.
12. Thin-content-risico op de kortste studiepagina's herbekijken zodra er echte Search Console-data is.
13. Rich Results Test + Search Console-verificatie/indienen als operationele stap bij livegang (geen code).

## Impact op crawling/indexatie

**Hoog** (fouten hier zijn direct schadelijk): robots.txt-status, meta-`robots` per pagina, canonical/hreflang (nu al consistent geïmplementeerd via `buildAlternates`, zag er bij steekproef solide uit), sitemap-accuraatheid t.o.v. wat werkelijk indexeerbaar is, uiteenlopende `BASE_URL`-definities.

**Middel** (rich results/CTR, niet basis-crawlbaarheid): JSON-LD-geldigheid, OG-titel/beschrijving/afbeelding.

**Laag/geen** (cosmetisch, wel de moeite waard): manifest/apple-touch-icon, exacte `lastModified`-waarde.

---

**Geen van bovenstaande punten is geïmplementeerd.** Wacht op akkoord — per item of per prioriteitsgroep — voordat er gebouwd wordt.
