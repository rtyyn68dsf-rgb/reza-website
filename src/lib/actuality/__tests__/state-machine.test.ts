import { describe, expect, it } from "vitest";
import { canTransition, transition } from "../state-machine";
import { makeRecord } from "./test-helpers";

const system = (jobName = "daily-scan") => ({ kind: "system" as const, jobName });
const user = (userId: string, roles: Array<"admin" | "reviewer" | "publisher">) => ({ kind: "user" as const, userId, roles });

describe("state-machine — hard contract: geen PUBLISHED zonder reviewer-approval", () => {
  it("blokkeert PUBLISH_QUEUED -> PUBLISHED voor een system-actor", () => {
    const record = makeRecord({ status: "PUBLISH_QUEUED" });
    const result = transition(record, "PUBLISHED", { actor: system() });
    expect(result.record).toBeNull();
    expect(result.errors[0]).toMatch(/mist de permissie 'publish:execute'/);
  });

  it("blokkeert PUBLISH_QUEUED -> PUBLISHED voor een reviewer (review ≠ publish, besluit 15-08-2026 punt 3)", () => {
    const record = makeRecord({ status: "PUBLISH_QUEUED" });
    const result = transition(record, "PUBLISHED", { actor: user("u_reviewer", ["reviewer"]) });
    expect(result.record).toBeNull();
  });

  it("staat PUBLISH_QUEUED -> PUBLISHED toe voor een publisher en zet publishedAt/reviewerId", () => {
    const record = makeRecord({ status: "PUBLISH_QUEUED" });
    const result = transition(record, "PUBLISHED", {
      actor: user("u_roberto", ["publisher"]),
      now: "2026-08-15T12:00:00.000Z",
    });
    expect(result.errors).toEqual([]);
    expect(result.record?.status).toBe("PUBLISHED");
    expect(result.record?.publishedAt).toBe("2026-08-15T12:00:00.000Z");
    expect(result.record?.reviewerId).toBe("user:u_roberto");
  });

  it("weigert een niet-bestaande transitie (bv. FOUND -> PUBLISHED)", () => {
    const record = makeRecord({ status: "FOUND" });
    const result = canTransition(record, "PUBLISHED", { actor: user("u_roberto", ["publisher"]) });
    expect(result.ok).toBe(false);
    expect(result.errors[0]).toMatch(/bestaat niet in de statusmachine/);
  });
});

describe("state-machine — UNDER_REVIEW -> APPROVED vereist volledige onderbouwing", () => {
  it("weigert approval zonder evidenceClass/subcriteria/summary/limitations", () => {
    const record = makeRecord({ status: "UNDER_REVIEW" });
    const result = canTransition(record, "APPROVED", { actor: user("u_roberto", ["reviewer"]) });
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
    const result = canTransition(record, "APPROVED", { actor: user("u_roberto", ["reviewer"]) });
    expect(result).toEqual({ ok: true, errors: [] });
  });
});

describe("state-machine — VERIFICATION_REQUIRED -> UNDER_REVIEW", () => {
  it("weigert zolang de bron niet geverifieerd is", () => {
    const record = makeRecord({ status: "VERIFICATION_REQUIRED", sourceVerificationStatus: "unverified" });
    const result = canTransition(record, "UNDER_REVIEW", { actor: user("u_roberto", ["reviewer"]) });
    expect(result.ok).toBe(false);
  });

  it("staat toe zodra de bron geverifieerd is", () => {
    const record = makeRecord({ status: "VERIFICATION_REQUIRED", sourceVerificationStatus: "verified" });
    const result = canTransition(record, "UNDER_REVIEW", { actor: user("u_roberto", ["reviewer"]) });
    expect(result.ok).toBe(true);
  });

  it("een system-actor mag dit niet (alleen een mens start een review)", () => {
    const record = makeRecord({ status: "VERIFICATION_REQUIRED", sourceVerificationStatus: "verified" });
    const result = canTransition(record, "UNDER_REVIEW", { actor: system() });
    expect(result.ok).toBe(false);
  });
});

describe("state-machine — reden verplicht bij REJECTED/CORRECTED/SUPERSEDED", () => {
  it("weigert REJECTED zonder reason", () => {
    const record = makeRecord({ status: "UNDER_REVIEW" });
    const result = canTransition(record, "REJECTED", { actor: user("u_roberto", ["reviewer"]) });
    expect(result.ok).toBe(false);
    expect(result.errors[0]).toMatch(/reden is verplicht/i);
  });

  it("staat REJECTED toe met reason", () => {
    const record = makeRecord({ status: "UNDER_REVIEW" });
    const result = canTransition(record, "REJECTED", { actor: user("u_roberto", ["reviewer"]), reason: "Onvoldoende steekproef." });
    expect(result.ok).toBe(true);
  });

  it("verhoogt version en vult correctionHistory bij CORRECTED", () => {
    const record = makeRecord({ status: "RECHECK_REQUIRED", version: 1 });
    const result = transition(record, "CORRECTED", {
      actor: user("u_roberto", ["reviewer"]),
      reason: "Cijfer in samenvatting geklopt.",
      correction: { diffSummary: "Effectgrootte 12% -> 9%." },
      now: "2026-09-01T10:00:00.000Z",
    });
    expect(result.record?.version).toBe(2);
    expect(result.record?.correctionHistory).toHaveLength(1);
    expect(result.record?.correctionHistory[0]).toMatchObject({
      atVersion: 2,
      correctedBy: "user:u_roberto",
      reason: "Cijfer in samenvatting geklopt.",
      diffSummary: "Effectgrootte 12% -> 9%.",
    });
  });
});

describe("state-machine — terminale statussen", () => {
  it("REJECTED heeft geen uitgaande transities", () => {
    const record = makeRecord({ status: "REJECTED" });
    const result = canTransition(record, "UNDER_REVIEW", { actor: user("u_roberto", ["reviewer"]) });
    expect(result.ok).toBe(false);
  });

  it("SUPERSEDED heeft geen uitgaande transities", () => {
    const record = makeRecord({ status: "SUPERSEDED" });
    const result = canTransition(record, "MONITORING", { actor: system() });
    expect(result.ok).toBe(false);
  });
});

describe("state-machine — monitoringcyclus (system-only)", () => {
  it("PUBLISHED -> MONITORING mag door system of publisher", () => {
    const record = makeRecord({ status: "PUBLISHED" });
    expect(canTransition(record, "MONITORING", { actor: system() }).ok).toBe(true);
    expect(canTransition(record, "MONITORING", { actor: user("u_roberto", ["publisher"]) }).ok).toBe(true);
    expect(canTransition(record, "MONITORING", { actor: user("u_roberto", ["reviewer"]) }).ok).toBe(false);
  });

  it("MONITORING -> RECHECK_REQUIRED mag alleen door system (geen enkele menselijke rol)", () => {
    const record = makeRecord({ status: "MONITORING" });
    expect(canTransition(record, "RECHECK_REQUIRED", { actor: system() }).ok).toBe(true);
    expect(canTransition(record, "RECHECK_REQUIRED", { actor: user("u_roberto", ["publisher"]) }).ok).toBe(false);
    expect(canTransition(record, "RECHECK_REQUIRED", { actor: user("u_roberto", ["reviewer"]) }).ok).toBe(false);
  });
});
