"""Tests voor haal-bronnen.py zonder netwerk. Draaien met: python3 -m unittest discover -s scripts/actualiteit -p 'test_*.py'"""
import importlib.util
import io
import json
import os
import tempfile
import unittest

spec = importlib.util.spec_from_file_location("haal_bronnen", os.path.join(os.path.dirname(__file__), "haal-bronnen.py"))
hb = importlib.util.module_from_spec(spec)
spec.loader.exec_module(hb)

GOED = ("<open-rechtspraak><uitspraak id='ECLI:NL:RVS:2026:1'>" + "<para>tekst</para>" * 400 + "</uitspraak></open-rechtspraak>").encode()


class Antwoord(io.BytesIO):
    status = 200


def opener_met(antwoorden):
    def opener(req, timeout=0):
        url = req.full_url
        for deel, inhoud in antwoorden.items():
            if deel in url:
                if isinstance(inhoud, Exception):
                    raise inhoud
                return Antwoord(inhoud)
        raise RuntimeError("onverwachte url " + url)
    return opener


class HaalBronnen(unittest.TestCase):
    def test_host_buiten_de_lijst_wordt_geweigerd(self):
        with self.assertRaises(hb.BronFout):
            hb.haal("https://example.com/x")
        with self.assertRaises(hb.BronFout):
            hb.haal("http://data.rechtspraak.nl/x")

    def test_uitspraak_wordt_bewaard_met_hash(self):
        with tempfile.TemporaryDirectory() as d:
            r = hb.uitspraak("ECLI:NL:RVS:2026:1", d, opener_met({"data.rechtspraak.nl": GOED}))
            self.assertEqual(r["status"], "gelezen")
            self.assertEqual(len(r["sha256"]), 64)
            self.assertTrue(os.path.exists(os.path.join(d, "ECLI_NL_RVS_2026_1.xml")))
            self.assertIn("tekst", open(os.path.join(d, "ECLI_NL_RVS_2026_1.txt")).read())

    def test_te_kleine_of_verkeerde_bron_is_mislukt(self):
        with tempfile.TemporaryDirectory() as d:
            klein = hb.uitspraak("ECLI:NL:RVS:2026:1", d, opener_met({"data.rechtspraak.nl": b"<a>ECLI:NL:RVS:2026:1</a>"}))
            self.assertEqual(klein["status"], "mislukt")
            andere = hb.uitspraak("ECLI:NL:RVS:2026:2", d, opener_met({"data.rechtspraak.nl": GOED}))
            self.assertEqual(andere["status"], "mislukt")
            self.assertIn("noemt de gevraagde ECLI niet", andere["reden"])

    def test_ongeldige_ecli_wordt_niet_opgehaald(self):
        with tempfile.TemporaryDirectory() as d:
            r = hb.uitspraak("ECLI:NL:RVS:2026:1/../../etc", d, opener_met({}))
            self.assertEqual(r["status"], "mislukt")
            self.assertEqual(r["reden"], "ongeldige ECLI")

    def test_publicatie_zonder_abstract_is_mislukt(self):
        with tempfile.TemporaryDirectory() as d:
            xml = b"<PubmedArticleSet><PMID Version=\"1\">123456</PMID></PubmedArticleSet>"
            r = hb.publicatie("123456", d, opener_met({"eutils": xml}))
            self.assertEqual(r["status"], "mislukt")

    def test_publicatie_met_abstract_en_open_volledige_tekst(self):
        abstract = b"<PubmedArticleSet><PMID Version=\"1\">123456</PMID><AbstractText>Tekst</AbstractText><ArticleId IdType=\"pmc\">PMC99</ArticleId></PubmedArticleSet>"
        vol = b"<article><body>" + b"<p>x</p>" * 2000 + b"</body></article>"
        with tempfile.TemporaryDirectory() as d:
            r = hb.publicatie("123456", d, opener_met({"eutils": abstract, "europepmc": vol}))
            self.assertEqual(r["status"], "gelezen")
            self.assertTrue(r["volledige_tekst"])

    def test_main_schrijft_index_en_telt_mislukte_bronnen(self):
        with tempfile.TemporaryDirectory() as d:
            json.dump({"treffers": [{"ecli": "ECLI:NL:RVS:2026:1", "al_bekend": False}, {"ecli": "ECLI:NL:RVS:2026:3", "al_bekend": False}, {"ecli": "ECLI:NL:RVS:2026:4", "al_bekend": True}]}, open(os.path.join(d, "rechtspraak.json"), "w"))
            def opener(req, timeout=0):
                if req.full_url.endswith("2026:1"):
                    return Antwoord(GOED)
                raise hb.BronFout("HTTP 404")
            hb.main(["--bank", "legal", "--scan", d], opener=opener)
            index = json.load(open(os.path.join(d, "bronnen", "index.json")))
            self.assertEqual((index["totaal"], index["gelezen"], index["mislukt"]), (2, 1, 1))


if __name__ == "__main__":
    unittest.main()
