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
- **Status:** Aanvaard & Geïmplementeerd (hersteld 29-08-2026: claim sloot niet aan op de code)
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

