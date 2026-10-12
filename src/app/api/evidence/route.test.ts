import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { GET } from "./route";
import { LIBRARY_LAST_UPDATED, EVIDENCE_PUBLICATION_VERSION, studyCountByPillar } from "@/data/studies";

describe("GET /api/evidence", () => {
  it("returns full evidence catalog with 169 studies and publication metadata", async () => {
    const req = new NextRequest("https://rezahealthandperformance.nl/api/evidence");
    const res = await GET(req);

    expect(res.status).toBe(200);
    expect(res.headers.get("x-reza-evidence-version")).toBe(EVIDENCE_PUBLICATION_VERSION);
    expect(res.headers.get("Cache-Control")).toContain("public");

    const data = await res.json();
    expect(data.publicationVersion).toBe("2026.10.12");
    expect(data.lastUpdated).toBe(LIBRARY_LAST_UPDATED);
    expect(data.totalCount).toBe(169);
    expect(data.filteredCount).toBe(169);
    expect(data.studies).toHaveLength(169);
    expect(data.countsByPillar).toEqual(studyCountByPillar);
  });

  it("filters studies by pillar", async () => {
    const req = new NextRequest("https://rezahealthandperformance.nl/api/evidence?pillar=training");
    const res = await GET(req);
    const data = await res.json();

    expect(res.status).toBe(200);
    expect(data.filteredCount).toBe(studyCountByPillar.training);
    expect(data.studies.every((s: { pillar: string }) => s.pillar === "training")).toBe(true);
  });

  it("filters studies by rating", async () => {
    const req = new NextRequest("https://rezahealthandperformance.nl/api/evidence?rating=A");
    const res = await GET(req);
    const data = await res.json();

    expect(res.status).toBe(200);
    expect(data.studies.every((s: { rating: string }) => s.rating === "A")).toBe(true);
  });

  it("fetches single study by slug", async () => {
    const req = new NextRequest(
      "https://rezahealthandperformance.nl/api/evidence?slug=acsm-position-stand-krachttraining"
    );
    const res = await GET(req);
    const data = await res.json();

    expect(res.status).toBe(200);
    expect(data.study).toBeDefined();
    expect(data.study.slug).toBe("acsm-position-stand-krachttraining");
    expect(data.study.doi).toBe("10.1249/MSS.0000000000003897");
  });

  it("returns 404 for unknown study slug", async () => {
    const req = new NextRequest("https://rezahealthandperformance.nl/api/evidence?slug=non-existent-study");
    const res = await GET(req);
    expect(res.status).toBe(404);
  });

  it("formats study summaries when locale is specified", async () => {
    const req = new NextRequest("https://rezahealthandperformance.nl/api/evidence?locale=nl");
    const res = await GET(req);
    const data = await res.json();

    expect(res.status).toBe(200);
    expect(data.studies).toHaveLength(169);
    expect(typeof data.studies[0].topic).toBe("string");
  });
});
