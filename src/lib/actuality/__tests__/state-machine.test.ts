import { describe, expect, it } from "vitest";
import { canTransition, transition } from "../state-machine";
import { makeRecord } from "./test-helpers";

describe("state-machine — hard contract: geen PUBLISHED zonder reviewer-approval", () => {
  it("blokkeert PUBLISH_QUEUED -> PUBLISHED voor een system-actor", () => {
    const record = makeRecord({ status: "PUBLISH_QUEUED" });
    const result = transition(record, "PUBLISHED", { actorId: "system:daily-scan", actorRole: "system" });
    expect(result.record).toBeNull();
    expect(result.errors[0]).toMatch(/Rol 'system' mag deze transitie niet uitvoeren/);
  });

  it("staat PUBLISH_QUEUED -> PUBLISHED toe voor een publisher en zet publishedAt/reviewerId", () => {
    const record = makeRecord({ status: "PUBLISH_QUEUED" });
    const result = transition(record, "PUBLISHED", {
      actorId: "roberto",
      actorRole: "publisher",
      now: "2026-08-15T12:00:00.000Z",
    });
    expect(result.errors).toEqual([]);
    expect(result.record?.status).toBe("PUBLISHED");
    expect(result.record?.publishedAt).toBe("2026-08-15T12:00:00.000Z");
    expect(result.record?.reviewerId).toBe("roberto");
  });

  it("weigert een niet-bestaande transitie (bv. FOUND -> PUBLISHED)", () => {
    const record = makeRecord({ status: "FOUND" });
    const result = canTransition(record, "PUBLISHED", { actorId: "roberto", actorRole: "publisher" });
    expect(result.ok).toBe(false);
    expect(result.errors[0]).toMatch(/bestaat niet in de statusmachine/);
  });
});

describe("state-machine — UNDER_REVIEW -> APPROVED vereist volledige onderbouwing", () => {
  it("weigert approval zonder evidenceClass/subcriteria/summary/limitations", () => {
    const record = makeRecord({ status: "UNDER_REVIEW" });
    const result = canTransition(record, "APPROVED", { actorId: "roberto", actorRole: "reviewer" });
    expect(result.ok).toBe(false);
    expect(result.errors).toEqual(
      expect.arrayContaining([
        expect.stringContaining("evidenceClass"),
        expect.stringContaining("evidenceSubcriteria"),
        expect.stringContaining("summary"),
        expect.stringContaining("limitations"),
      ]),
    );
  });

  it("staat approval toe wanneer alle verplichte velden gevuld zijn", () => {
    const record = makeRecord({
      status: "UNDER_REVIEW",
      evidenceClass: "A",
      evidenceSubcriteria: { studyDesign: { value: "meta-analysis" } },
      summary: "Samenvatting.",
      limitations: "Geen relevante beperkingen gevonden.",
    });
    const result = canTransition(record, "APPROVED", { actorId: "roberto", actorRole: "reviewer" });
    expect(result).toEqual({ ok: true, errors: [] });
  });
});

describe("state-machine — VERIFICATION_REQUIRED -> UNDER_REVIEW", () => {
  it("weigert zolang de bron niet geverifieerd is", () => {
    const record = makeRecord({ status: "VERIFICATION_REQUIRED", sourceVerificationStatus: "unverified" });
    const result = canTransition(record, "UNDER_REVIEW", { actorId: "roberto", actorRole: "reviewer" });
    expect(result.ok).toBe(false);
  });

  it("staat toe zodra de bron geverifieerd is", () => {
    const record = makeRecord({ status: "VERIFICATION_REQUIRED", sourceVerificationStatus: "verified" });
    const result = canTransition(record, "UNDER_REVIEW", { actorId: "roberto", actorRole: "reviewer" });
    expect(result.ok).toBe(true);
  });
});

describe("state-machine — reden verplicht bij REJECTED/CORRECTED/SUPERSEDED", () => {
  it("weigert REJECTED zonder reason", () => {
    const record = makeRecord({ status: "UNDER_REVIEW" });
    const result = canTransition(record, "REJECTED", { actorId: "roberto", actorRole: "reviewer" });
    expect(result.ok).toBe(false);
    expect(result.errors[0]).toMatch(/reden is verplicht/i);
  });

  it("staat REJECTED toe met reason", () => {
    const record = makeRecord({ status: "UNDER_REVIEW" });
    const result = canTransition(record, "REJECTED", { actorId: "roberto", actorRole: "reviewer", reason: "Onvoldoende steekproef." });
    expect(result.ok).toBe(true);
  });

  it("verhoogt version en vult correctionHistory bij CORRECTED", () => {
    const record = makeRecord({ status: "RECHECK_REQUIRED", version: 1 });
    const result = transition(record, "CORRECTED", {
      actorId: "roberto",
      actorRole: "reviewer",
      reason: "Cijfer in samenvatting geklopt.",
      correction: { diffSummary: "Effectgrootte 12% -> 9%." },
      now: "2026-09-01T10:00:00.000Z",
    });
    expect(result.record?.version).toBe(2);
    expect(result.record?.correctionHistory).toHaveLength(1);
    expect(result.record?.correctionHistory[0]).toMatchObject({
      atVersion: 2,
      reason: "Cijfer in samenvatting geklopt.",
      diffSummary: "Effectgrootte 12% -> 9%.",
    });
  });
});

describe("state-machine — terminale statussen", () => {
  it("REJECTED heeft geen uitgaande transities", () => {
    const record = makeRecord({ status: "REJECTED" });
    const result = canTransition(record, "UNDER_REVIEW", { actorId: "roberto", actorRole: "reviewer" });
    expect(result.ok).toBe(false);
  });

  it("SUPERSEDED heeft geen uitgaande transities", () => {
    const record = makeRecord({ status: "SUPERSEDED" });
    const result = canTransition(record, "MONITORING", { actorId: "system", actorRole: "system" });
    expect(result.ok).toBe(false);
  });
});
