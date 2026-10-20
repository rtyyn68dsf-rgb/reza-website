#!/usr/bin/env python3
"""Haalt de officiële bronteksten van nieuwe signalen lokaal op, vóór de AI-beoordeling.

Waarom: de beoordelingsstap mag geen shell-commando's naar het internet uitvoeren
(afgeschermd, zodat sleutels en tokens veilig blijven). Vroeg de beoordeling een
uitspraak via een webtool op, dan kreeg zij een samenvatting van een tweede model
en geen volledige brontekst (ronde 14 en 19 oktober 2026). Deze stap haalt de
bronnen daarom vooraf op met een vaste lijst van hosts, bewaart de ruwe bron met
SHA-256 en een leesbare tekstversie, en schrijft per bron op of dat gelukt is. De
beoordeling leest dan alleen lokale bestanden (Read).

Geen sleutels, geen tokens, geen schrijfrechten buiten --scan. Alleen standaardbibliotheek.

  --bank legal   volledige XML van data.rechtspraak.nl voor elke nieuwe ECLI uit rechtspraak.json
  --bank health  PubMed-abstract (XML) voor elke nieuwe PMID uit pubmed.json, en de volledige
                 tekst via Europe PMC als de publicatie vrij toegankelijk is

Uitvoer in <scan>/bronnen/: per bron <id>.xml en <id>.txt, en index.json met per bron
status (gelezen | mislukt), grootte, sha256, reden en of de volledige tekst beschikbaar is.
Bij GITHUB_OUTPUT: bronnen_totaal, bronnen_gelezen, bronnen_mislukt.

De stap faalt nooit hard: een bron die niet te halen is, wordt 'mislukt' met reden. De workflow
maakt daar 'broncontrole onvolledig' van, zodat een groene run geen volledige ronde suggereert.
"""
import argparse
import hashlib
import html
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET

UA = {"User-Agent": "REZA-actualiteit/3.1 (bronnen ophalen; info@rezalegal.nl)"}
TOEGESTANE_HOSTS = {"data.rechtspraak.nl", "eutils.ncbi.nlm.nih.gov", "www.ebi.ac.uk"}
ECLI_RE = re.compile(r"^ECLI:NL:[A-Z0-9]{1,12}:\d{4}:[A-Z0-9]{1,12}$")
PMID_RE = re.compile(r"^\d{1,9}$")
MAX_BRONNEN = 80
MIN_BYTES_UITSPRAAK = 1500
MAX_BYTES = 5_000_000


class BronFout(Exception):
    pass


def haal(url, tries=4, timeout=60, opener=None):
    """GET met controle op https en op de lijst van toegestane hosts."""
    delen = urllib.parse.urlsplit(url)
    if delen.scheme != "https" or delen.hostname not in TOEGESTANE_HOSTS:
        raise BronFout(f"host niet toegestaan: {delen.hostname}")
    fout = None
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers=UA)
            open_ = opener or urllib.request.urlopen
            with open_(req, timeout=timeout) as r:
                status = getattr(r, "status", 200)
                inhoud = r.read(MAX_BYTES + 1)
            if status != 200:
                raise BronFout(f"HTTP {status}")
            if len(inhoud) > MAX_BYTES:
                raise BronFout("bron groter dan de toegestane grens")
            return inhoud
        except BronFout:
            raise
        except urllib.error.HTTPError as e:
            if 400 <= e.code < 500 and e.code != 429:
                raise BronFout(f"HTTP {e.code}")  # de bron bestaat niet of is niet openbaar: opnieuw proberen helpt niet
            fout = e
            time.sleep(0 if opener else 3 * (i + 1))
        except Exception as e:  # netwerk is onbetrouwbaar; opnieuw proberen
            fout = e
            time.sleep(0 if opener else 3 * (i + 1))
    raise BronFout(f"niet bereikbaar na {tries} pogingen: {type(fout).__name__}: {str(fout)[:120]}")


def xml_naar_tekst(inhoud):
    """Leesbare tekstversie van een XML-bron, met alinea-einden. Alleen voor het lezen, niet als bewijs."""
    s = inhoud.decode("utf-8", errors="replace")
    s = re.sub(r"<ref-list.*?</ref-list>", "", s, flags=re.S)
    s = re.sub(r"</(para|title|nr|p|section|sec|parablock|caption|AbstractText|ArticleTitle)>", "\n", s)
    t = html.unescape(re.sub(r"<[^>]+>", "", s))
    return re.sub(r"\n\s*\n+", "\n", t).strip() + "\n"


def veilige_naam(identificatie):
    return re.sub(r"[^A-Za-z0-9._-]", "_", identificatie)


def schrijf(map_, identificatie, inhoud, tekst):
    os.makedirs(map_, exist_ok=True)
    naam = veilige_naam(identificatie)
    with open(os.path.join(map_, naam + ".xml"), "wb") as f:
        f.write(inhoud)
    with open(os.path.join(map_, naam + ".txt"), "w", encoding="utf-8") as f:
        f.write(tekst)
    return naam


def uitspraak(ecli, map_, opener=None):
    if not ECLI_RE.match(ecli):
        return {"id": ecli, "bron": "rechtspraak.nl", "status": "mislukt", "reden": "ongeldige ECLI"}
    url = "https://data.rechtspraak.nl/uitspraken/content?id=" + urllib.parse.quote(ecli, safe=":")
    try:
        inhoud = haal(url, opener=opener)
        if len(inhoud) < MIN_BYTES_UITSPRAAK:
            raise BronFout(f"bron te klein ({len(inhoud)} bytes), waarschijnlijk geen volledige uitspraak")
        tekst_bron = inhoud.decode("utf-8", errors="replace")
        if ecli not in tekst_bron:
            raise BronFout("de opgehaalde bron noemt de gevraagde ECLI niet")
        try:
            ET.fromstring(inhoud)
        except ET.ParseError as e:
            raise BronFout(f"bron is geen geldige XML: {e}")
        tekst = xml_naar_tekst(inhoud)
        naam = schrijf(map_, ecli, inhoud, tekst)
        return {
            "id": ecli, "bron": "rechtspraak.nl", "status": "gelezen", "bestand": naam + ".txt",
            "bytes": len(inhoud), "sha256": hashlib.sha256(inhoud).hexdigest(), "volledige_tekst": True,
            "url": url,
        }
    except BronFout as e:
        return {"id": ecli, "bron": "rechtspraak.nl", "status": "mislukt", "reden": str(e), "url": url}


def publicatie(pmid, map_, opener=None):
    if not PMID_RE.match(str(pmid)):
        return {"id": str(pmid), "bron": "pubmed", "status": "mislukt", "reden": "ongeldige PMID"}
    url = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&retmode=xml&id=" + str(pmid)
    try:
        inhoud = haal(url, opener=opener)
        tekst_bron = inhoud.decode("utf-8", errors="replace")
        if f"<PMID Version=\"1\">{pmid}</PMID>" not in tekst_bron and f">{pmid}</PMID>" not in tekst_bron:
            raise BronFout("de opgehaalde bron noemt de gevraagde PMID niet")
        if "<AbstractText" not in tekst_bron:
            raise BronFout("PubMed-record zonder abstract")
        tekst = xml_naar_tekst(inhoud)
        naam = schrijf(map_, f"PMID{pmid}", inhoud, tekst)
        item = {
            "id": f"PMID {pmid}", "bron": "pubmed", "status": "gelezen", "bestand": naam + ".txt",
            "bytes": len(inhoud), "sha256": hashlib.sha256(inhoud).hexdigest(), "volledige_tekst": False,
            "url": url,
        }
        pmc = re.search(r'<ArticleId IdType="pmc">(PMC\d+)</ArticleId>', tekst_bron)
        if pmc:
            try:
                vol = haal(f"https://www.ebi.ac.uk/europepmc/webservices/rest/{pmc.group(1)}/fullTextXML", tries=2, opener=opener)
                if len(vol) > 5000 and b"<body" in vol:
                    naam_vol = schrijf(map_, f"PMID{pmid}_volledig", vol, xml_naar_tekst(vol))
                    item.update({"volledige_tekst": True, "volledige_tekst_bestand": naam_vol + ".txt",
                                 "volledige_tekst_sha256": hashlib.sha256(vol).hexdigest(), "pmcid": pmc.group(1)})
            except BronFout:
                pass  # niet vrij toegankelijk: abstract blijft de bron, volledige_tekst blijft False
        return item
    except BronFout as e:
        return {"id": f"PMID {pmid}", "bron": "pubmed", "status": "mislukt", "reden": str(e), "url": url}


def ids_uit_scan(bank, scan):
    if bank == "legal":
        pad, sleutel, veld = "rechtspraak.json", "treffers", "ecli"
    else:
        pad, sleutel, veld = "pubmed.json", "records", "pmid"
    volledig = os.path.join(scan, pad)
    if not os.path.exists(volledig):
        return []
    with open(volledig, encoding="utf-8") as f:
        data = json.load(f)
    uit, gezien = [], set()
    for item in data.get(sleutel, []):
        if item.get("al_bekend"):
            continue
        waarde = str(item.get(veld, "")).strip()
        if waarde and waarde not in gezien:
            gezien.add(waarde)
            uit.append(waarde)
    return uit


def main(argv=None, opener=None):
    p = argparse.ArgumentParser()
    p.add_argument("--bank", choices=["legal", "health"], required=True)
    p.add_argument("--scan", default=".scan-actualiteit")
    a = p.parse_args(argv)
    ids = ids_uit_scan(a.bank, a.scan)
    overgeslagen_ids = ids[MAX_BRONNEN:]
    overgeslagen = len(overgeslagen_ids)
    ids = ids[:MAX_BRONNEN]
    map_ = os.path.join(a.scan, "bronnen")
    items = []
    for i in ids:
        items.append(uitspraak(i, map_, opener) if a.bank == "legal" else publicatie(i, map_, opener))
        if not opener:
            time.sleep(0.4)  # beleefd tegenover de bronnen
    gelezen = sum(1 for x in items if x["status"] == "gelezen")
    mislukt = len(items) - gelezen
    index = {"bank": a.bank, "totaal": len(items), "gelezen": gelezen, "mislukt": mislukt,
             "overgeslagen_wegens_limiet": overgeslagen,
             "overgeslagen_ids": overgeslagen_ids, "bronnen": items}
    os.makedirs(map_, exist_ok=True)
    with open(os.path.join(map_, "index.json"), "w", encoding="utf-8") as f:
        json.dump(index, f, ensure_ascii=False, indent=1)
    print(json.dumps({k: index[k] for k in ("totaal", "gelezen", "mislukt", "overgeslagen_wegens_limiet")}))
    for x in items:
        if x["status"] != "gelezen":
            print(f"::warning::Bron niet opgehaald: {x['id']}: {x.get('reden')}")
    uitvoer = os.environ.get("GITHUB_OUTPUT")
    if uitvoer:
        with open(uitvoer, "a", encoding="utf-8") as f:
            f.write(f"bronnen_totaal={len(items)}\nbronnen_gelezen={gelezen}\nbronnen_mislukt={mislukt + overgeslagen}\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
