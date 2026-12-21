import { describe, expect, it } from "vitest";
import {
  studies,
  toStudySummary,
  isNieuwInLaatsteRonde,
  LAATSTE_RONDE,
  LIBRARY_LAST_UPDATED,
} from "@/data/studies";

/*
 * De NIEUW-markering (14-09-2026). Bezoekers komen voor de wekelijkse
 * update; het label dat dat aankondigt mag daarom nooit iets beweren wat
 * niet klopt. Deze test bewaakt twee dingen: het label hangt aan de ronde
 * (niet aan een tijdvenster dat bij een statische build verloopt), en het
 * aantal op de pagina komt uit de data.
 */
describe("NIEUW-markering", () => {
  it("LAATSTE_RONDE volgt LIBRARY_LAST_UPDATED", () => {
    expect(LAATSTE_RONDE).toBe(LIBRARY_LAST_UPDATED.slice(0, 10));
    expect(LAATSTE_RONDE).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it("markeert uitsluitend studies uit de laatste ronde", () => {
    const nieuw = studies.filter(isNieuwInLaatsteRonde);
    expect(nieuw.length).toBeGreaterThan(0);
    for (const study of nieuw) {
      expect(study.lastUpdated, study.slug).toBe(LAATSTE_RONDE);
    }
  });

  it("de ronde van 21 december markeert alleen haar drie nieuwe en één herziene record; eerdere records zijn niet meer nieuw", () => {
    const slugs = studies.filter(isNieuwInLaatsteRonde).map((s) => s.slug).sort();
    expect(slugs).toEqual([
      "isometrisch-versus-dynamisch-trainen-bloeddruk-umbrella-2026",
      "rusttijd-tussen-sets-maximale-kracht-2026",
      "training-naast-caloriebeperking-45-plus-beenkracht-2026",
      "training-rustbloeddruk-netwerk-meta-analyse-2023",
    ]);
    // Het op 19 december gecorrigeerde record blijft opgenomen, maar is niet meer nieuw.
    const deller = studies.find((s) => s.slug === "caloriebeperking-training-vetvrije-skeletspiermassa");
    expect(deller?.lastUpdated).toBe("2026-12-19");
    expect(deller && isNieuwInLaatsteRonde(deller)).toBe(false);
    // De acht records van de ronde van 17 december blijven opgenomen, maar zijn niet meer nieuw.
    for (const slug of [
      "creatine-krachttraining-sit-to-stand-middelbaar-oud-2026",
      "creatine-umbrella-review-gezondheid-prestatie-2026",
      "geavanceerde-krachttrainingsmethoden-netwerk-meta-analyse-2026",
      "hiit-cardiometabole-gezondheid-inactieve-volwassenen-cochrane-2026",
      "krachttraining-niet-tot-falen-versus-falen-2026",
      "krachttraining-vrouwen-levensloop-kracht-lichaamssamenstelling-2026",
      "laagintensief-duurtraining-conditie-cardiometabool-werkende-volwassenen-2026",
      "slaapkwaliteit-niet-medicamenteuze-interventies-50-plus-netwerk-2026",
    ]) {
      const record = studies.find((s) => s.slug === slug);
      expect(record?.lastUpdated, slug).toBe("2026-12-17");
      expect(record && isNieuwInLaatsteRonde(record), slug).toBe(false);
    }
    // De vier records van de ronde van 14 december blijven opgenomen, maar zijn niet meer nieuw.
    for (const slug of [
      "buiten-bewegen-depressieve-klachten-2026",
      "setvolume-per-training-kracht-spiergroei-2026",
      "tijdstip-van-trainen-overgewicht-2026",
      "vitamine-d-spiermassa-kracht-functie-2026",
    ]) {
      const record = studies.find((s) => s.slug === slug);
      expect(record?.lastUpdated, slug).toBe("2026-12-14");
      expect(record && isNieuwInLaatsteRonde(record), slug).toBe(false);
    }
    // Het eiwitrecord van de ronde van 2 december blijft opgenomen, maar is niet meer nieuw.
    const eiwit = studies.find((s) => s.slug === "hogere-eiwitinname-vetvrije-massa-bij-afvallen-2026");
    expect(eiwit?.lastUpdated).toBe("2026-12-02");
    expect(eiwit && isNieuwInLaatsteRonde(eiwit)).toBe(false);
    // Het record van de ronde van 15 november blijft opgenomen, maar is niet meer nieuw.
    const werk = studies.find((s) => s.slug === "fysieke-activiteit-paradox-werk-vrije-tijd-umbrella-2026");
    expect(werk && isNieuwInLaatsteRonde(werk)).toBe(false);
    // Het cafeïne-placeborecord van de inhaalronde van 12 november is niet meer nieuw.
    const cafeine = studies.find((s) => s.slug === "placebo-effect-cafeine-sportprestatie-2026");
    expect(cafeine?.lastUpdated).toBe("2026-11-12");
    expect(cafeine && isNieuwInLaatsteRonde(cafeine)).toBe(false);
    for (const slug of [
      "koudwaterdompeling-herstel-adaptatie-umbrella-2026",
      "koudwaterdompeling-versus-passief-herstel-prestatie",
    ]) {
      const record = studies.find((s) => s.slug === slug);
      expect(record?.lastUpdated, slug).toBe("2026-10-20");
      expect(record && isNieuwInLaatsteRonde(record), slug).toBe(false);
    }
    // Het record van 19 oktober blijft opgenomen, maar is niet meer nieuw.
    const chai = studies.find((s) => s.slug === "training-ontstekingsmarkers-ouderen-umbrella-2026");
    expect(chai?.lastUpdated).toBe("2026-10-19");
    expect(chai && isNieuwInLaatsteRonde(chai)).toBe(false);
    expect(slugs).not.toContain("koudwaterdompeling-herstel-fysieke-prestatie-herzien");
    expect(slugs).not.toContain("koolhydraat-mondspoelen-prestatie-2026");
  });

  it("een studie zonder lastUpdated is nooit nieuw", () => {
    const zonderDatum = studies.filter((s) => !s.lastUpdated);
    expect(zonderDatum.length).toBeGreaterThan(0);
    for (const study of zonderDatum) {
      expect(isNieuwInLaatsteRonde(study), study.slug).toBe(false);
    }
  });

  it("toStudySummary geeft het label door aan de lijstweergave", () => {
    const nieuw = studies.find(isNieuwInLaatsteRonde);
    const oud = studies.find((s) => !isNieuwInLaatsteRonde(s));
    expect(nieuw && toStudySummary(nieuw, "nl").isNieuw).toBe(true);
    expect(oud && toStudySummary(oud, "nl").isNieuw).toBe(false);
  });
});
