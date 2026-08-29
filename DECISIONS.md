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

### DEC-005: Form Submission met Inbox-Fallback & Delivery Receipts
- **Status:** Aanvaard & Geïmplementeerd
- **Context:** Bij uitval of ontbrekende configuratie van externe mailproviders (Zoho/Postmark) mogen contactaanvragen nooit verloren gaan.
- **Besluit:** `deliverContactSubmission` probeert verzending via SMTP en slaat bij uitval de aanvraag op in een gestructureerd lokaal inbox-bestand met een unieke `receiptId`.
