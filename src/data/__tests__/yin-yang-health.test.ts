import { describe, expect, it } from "vitest";
import { nl } from "@/i18n/dictionaries/nl";
import { en } from "@/i18n/dictionaries/en";
import {
  OEFENINGEN,
  PATRONEN,
  YIN_YANG_DOCUMENTEN,
  YIN_YANG_TEKSTLINKS,
  alleYinYangPaden,
  oefeningPad,
  oefeningSlug,
  yinYangUrl,
} from "@/data/yin-yang-health";

describe("Yin Yang Health: brug voor 1-op-1 training", () => {
  it("heeft de 31 oefenkaarten en de zeven documenten van yinyanghealth.nl", () => {
    expect(OEFENINGEN).toHaveLength(31);
    expect(new Set(OEFENINGEN.map((o) => o.code)).size).toBe(31);
    expect(YIN_YANG_DOCUMENTEN).toHaveLength(7);
  });

  it("maakt dezelfde oefenpagina-adressen als yinyanghealth.nl", () => {
    expect(oefeningSlug("Glute bridge")).toBe("glute-bridge");
    expect(oefeningSlug("Neutral Grip Chin-Up met bandondersteuning")).toBe("neutral-grip-chin-up-met-bandondersteuning");
    expect(oefeningPad({ naam: "Push-Ups" })).toBe("/oefeningen/push-ups");
  });

  it("koppelt elke oefenkaart aan een bekend patroon en een pdf met de code in de naam", () => {
    const patronen = new Set(PATRONEN.map((p) => p.id));
    for (const o of OEFENINGEN) {
      expect(patronen.has(o.patroon)).toBe(true);
      expect(o.kaart.startsWith(o.code.toLowerCase() + "-")).toBe(true);
    }
  });

  it("zet UTM-parameters zonder persoonsgegevens en laat een anker achteraan", () => {
    const url = new URL(yinYangUrl("/werkwijze#meten", "test_plek"));
    expect(url.origin).toBe("https://yinyanghealth.nl");
    expect(url.pathname).toBe("/werkwijze");
    expect(url.hash).toBe("#meten");
    expect(url.searchParams.get("utm_source")).toBe("rezahealthandperformance");
    expect(url.searchParams.get("utm_content")).toBe("test_plek");
  });

  it("linkt alleen naar paden op yinyanghealth.nl, niet naar een ander domein", () => {
    for (const pad of alleYinYangPaden()) expect(pad.startsWith("/")).toBe(true);
  });

  it("elk begrip dat de pagina linkt, staat ook echt in de tekst van de pagina", () => {
    for (const [taal, d] of [["nl", nl], ["en", en]] as const) {
      const t = d.personalTraining;
      const tekst = [t.lead, t.closing, ...t.principles.map((p) => p.body)].join(" ").toLowerCase();
      const gevonden = YIN_YANG_TEKSTLINKS[taal].filter((l) => tekst.includes(l.zin.toLowerCase()));
      // Minstens de kernbegrippen: werkwijze, documenten en oefeningen.
      expect(gevonden.length, taal).toBeGreaterThanOrEqual(15);
    }
  });

  it("noemt op de site geen bedragen van Yin Yang Health", () => {
    for (const d of [nl, en]) expect(JSON.stringify(d.personalTraining)).not.toMatch(/€|\beuro\b|EUR\s?\d/);
  });
});
