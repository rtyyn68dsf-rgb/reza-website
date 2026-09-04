import { describe, expect, it } from "vitest";
import { company, companyAddressLine, companyIdentityLine } from "./company";

describe("company — centrale ondernemingsidentiteit", () => {
  it("bevat de door Roberto bevestigde KvK, vestiging en postcode", () => {
    expect(company.name).toBe("REZA Health & Performance");
    expect(company.kvk).toBe("42121379");
    expect(company.street).toBe("Stadsring 201");
    expect(company.postcode).toBe("3817 BA");
    expect(company.city).toBe("Amersfoort");
  });

  it("bouwt een leesbare adres- en identiteitsregel", () => {
    expect(companyAddressLine).toBe("Stadsring 201, 3817 BA Amersfoort");
    expect(companyIdentityLine).toBe("REZA Health & Performance · KvK 42121379 · Stadsring 201, 3817 BA Amersfoort");
  });
});
