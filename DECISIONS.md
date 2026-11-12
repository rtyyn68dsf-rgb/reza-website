# REZA Health & Performance Website — Architectural & Design Decisions

Dit bestand documenteert alle formele ontwerp- en architectuurbesluiten voor de REZA Health & Performance Website.

---

### DEC-001: Data-driven Research Library boven Hardcoded Dictionaries
- **Status:** Aanvaard & Geïmplementeerd
- **Context:** Onderzoekstudies kunnen groeien tot 160+ items. Hardcoded lijsten in vertaalbestanden veroorzaken schaalbaarheidsproblemen en duplicatie.
- **Besluit:** Alle wetenschappelijke publicaties worden beheerd in `src/data/studies.ts` met getypeerde meta-velden (DOI, PMID, samenvatting, praktijktoepassing, bewijskracht). Server-side transformatie via `toStudySummaries` stuurt alleen noodzakelijke velden naar de client.

---

### DEC-002: Gecombineerde Filter- & Query-State in URL
- **Status:** Aanvaard & Geïmplementeerd
- **Context:** Bezoekers moeten specifieke zoekopdrachten en filters kunnen delen en bewaren via browserhistorie (bookmarkable / shareable).
- **Besluit:** `ResearchLibrary` synchroniseert zoekterm, pijler, rating en sortering via `history.replaceState` naar de zoekparameters (`?q=&pijler=&niveau=&sortering=`) zonder hydration mismatch (binnen `<Suspense>`).

---

### DEC-003: Actieve Filter-Chips & Toetsenbord-Affordance
- **Status:** Aanvaard & Geïmplementeerd
- **Context:** Gebruikers die meerdere filters activeren (bv. zoekterm + pijler + sortering) moeten direct zien wat actief is en afzonderlijke filters met 1 klik kunnen verwijderen.
- **Besluit:** Weergave van interactieve gouden badges met `×` knop en sneltoetsen (`/` voor focus, `Escape` voor wissen).

---

### DEC-004: Dedicated Suspense Skeleton tegen Layout Shift
- **Status:** Aanvaard & Geïmplementeerd
- **Context:** Een statische placeholder veroorzaakte visuele flikkering (CLS) tijdens het laden van de bibliotheekcomponent.
- **Besluit:** Introductie van `ResearchLibrarySkeleton` dat de exacte rasterafmetingen spiegelt met subtiele pulse-animaties conform Atelier-ontwerprichtlijnen.

---

### DEC-005: Form Submission — Fail-Closed Bezorging met Delivery Receipts
- **Status:** Vervallen op 11-11-2026 (DEC-008): het contactformulier en de mailketen zijn verwijderd. Eerder: Aanvaard & Geïmplementeerd (hersteld 29-08-2026: claim sloot niet aan op de code)
- **Context:** Zonder geconfigureerde mailprovider (Zoho/Postmark) mogen contactaanvragen nooit "ontvangen" of "bewaard" lijken terwijl ze nergens heen kunnen.
- **Besluit:** `deliverContactSubmission` probeert verzending via SMTP; zónder credentials gooit `sendContactEmail` `MailerNotConfiguredError` en toont het formulier eerlijk een fout (fail-closed, `src/lib/mailer.ts`). Een geslaagde bezorging levert pas dan een `DeliveryReceipt` (`messageId`) op. Er is géén lokaal inbox-bestand en géén `receiptId` bij uitval — de flow bewaart NIETS tot de provider een receipt bevestigt.

---

### DEC-006: Visual & Token Excellence Polish ("The Private Atelier")
- **Status:** Aanvaard & Geïmplementeerd (30-08-2026)
- **Context:** Ad-hoc Tailwind-classes, ongedefinieerde CSS-variabelen (`--card`, `--accent`), en generieke placeholders (uit het Legal-domein) verstoorden de merkuitstraling en consistentie.
- **Besluit:** Volledige sanering van alle resterende UI-componenten (ChatWidget, ConfidenceBadge, ErrorState, EmptyState, PrivacyNotice, BriefingDemo) naar authentieke design tokens (`--surface`, `--gold`, `--border`, `--radius-surface`, `--radius-control`). Correctie van zoekplaceholders en FAQ-typfouten naar accurate Health & Performance-terminologie. Alle pagina's direct geverifieerd via Vercel-productiedeployment op `https://rezahealthandperformance.nl`.

---

### DEC-007: Gedeelde Publicatie-Endpoint voor Evidence Library (Website & App)
- **Status:** Aanvaard & Geïmplementeerd (30-08-2026)
- **Context:** De website en mobiele applicatie moeten dezelfde publicatieversie van de Evidence Library (164 studies) gebruiken zonder dat data uiteenloopt.
- **Besluit:** Creatie van `/api/evidence` (`src/app/api/evidence/route.ts`) met vaste `EVIDENCE_PUBLICATION_VERSION = "2026.08.28"`, `LIBRARY_LAST_UPDATED`, counts per pijler, veilige fallback en HTTP cache-headers (`public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800`).

---

### DEC-008: Koerswijziging — kennisplatform in plaats van 1-op-1-training
- **Status:** Aanvaard & Geïmplementeerd (11-11-2026, besluit Roberto Djaló; wacht op review en merge)
- **Context:** REZA Health & Performance blijft de eenmanszaak van Roberto, maar biedt geen 1-op-1- of 1-op-2-training meer. Persoonlijke begeleiding gaat naar REZA Fit (nieuwe onderneming met twee compagnons). Roberto geeft groepslessen bij Open Air Baarn en Open Air Amersfoort. De site moet informeren, inspireren en doorverwijzen, niet een dienst verkopen. Funnel: Instagram → artikelen → onderzoeksbibliotheek → groepslessen of REZA Fit.
- **Besluit:**
  - Vervallen (permanente redirect): `/begeleiding` en `/werkwijze` → `/groepslessen`, `/maaltijdbriefing` → `/`, `/strength-log` → `/strength-tracker`.
  - Nieuw: `/groepslessen` (Open Air Baarn, Open Air Amersfoort, community, REZA Fit). Adressen alleen in `src/data/partners.ts`, met UTM-parameters; klikken tellen in GA4 als `group_class_referral` en `personal_coaching_referral`.
  - De app heet REZA Strength Tracker, ontwikkeld met REZA Legal en REZA AI Solutions, verwacht in de zomer van 2027 (geen exacte datum).
  - In het verschiet: indoor high performance training, alleen het jaar 2028 publiek; geen naam, datum of details.
  - Het proeflesformulier, de server action en de contact-mailketen (`mailer.ts`, `contact-inbox.ts`, `contact-validation.ts`, `rate-limit.ts`) zijn verwijderd. `/contact` toont e-mail en de twee routes; `?bron=performance-profile` blijft werken.
  - Het Performance Profile blijft. De bevestigingsmail verwijst nu naar de groepslessen en REZA Fit.
  - De merkgrens-test verbiedt niet langer "Open Air" en "REZA AI Solutions" (bewust genoemd); ClientFlow en ServiceFlow blijven verboden.
  - De gouden knop (primaire actie) gaat naar de artikelen; op `/groepslessen` naar de twee locaties.
  - Wachtlijsten (zelfde dag, verzoek Roberto): "app" (updates over het bouwproces van de Strength Tracker: features, ontwikkelingen, sneak peeks) en "2028" (de verrassing van 2028). Op de homepage (ankers `#wachtlijst-app`, `#wachtlijst-2028`) en op `/strength-tracker#wachtlijst`. Toestemming via een los, niet vooraf aangevinkt vakje; alleen e-mail verplicht, voornaam optioneel. Aflevering: interne melding via Zoho (fail-closed), Lead Desk (`health_contact`, route-hint `wachtlijst_strength_tracker` of `wachtlijst_2028`, `marketingOptIn: true`, fail-soft), bevestigingsmail met afmelden per antwoord en `List-Unsubscribe`. GA4-event `waitlist_signup` met alleen de lijstnaam. Een test bewaakt dat de exacte datum in 2028 nergens in de broncode staat.
- **Bewust zo gelaten (besluit Roberto 11-11-2026):** de privacyverklaring blijft ongewijzigd; het Performance Profile behoudt zijn eigen knoptekst; het novemberartikel blijft zoals het is.

### DEC-009: Blogs, zilveren bibliotheekknop en de Strength Tracker als gezondheidscentrum
- **Status:** Aanvaard & Geïmplementeerd (12-11-2026, besluit Roberto Djaló; wacht op review en merge)
- **Besluit:**
  - "Artikelen" heet op de site "Blogs" (NL) / "Blog" (EN). De URL `/blog` blijft.
  - De onderzoeksbibliotheek krijgt een eigen, massief zilveren knop (`variant="silver"`, token `--silver`) naast de gouden blogknop in de hero en in het bibliotheekhoofdstuk op de homepage. Zilver is alleen voor de bibliotheek.
  - "Indoor High Performance Training" met hoofdletters in de titel.
  - De Strength Tracker wordt gepresenteerd als "het gezondheidscentrum in uw broekzak": Training, Voeding, Wandelen, Gezondheid en een coach die meekijkt. Bron: de vastgestelde productscope in de Notion-notulen ("Notulen — REZA | Besluiten & Voortgang"). Niet genoemd zolang het niet gebouwd is: fotoherkenning van maaltijden, wearable-koppelingen, een health score. Op de pagina staat dat er tot de lancering iets kan veranderen.

