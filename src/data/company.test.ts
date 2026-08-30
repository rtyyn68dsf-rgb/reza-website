import { describe, expect, it } from "vitest";
import { company, companyAddressLine, companyIdentityLine } from "./company";

describe("company — centrale ondernemingsidentiteit", () => {
  it("bevat de door Roberto bevestigde KvK, vestiging en postcode", () => {
    expect(company.name).toBe("REZA Health & Performance");
    expect(company.kvk).toBe("42121379");
    expect(company.street).toBe("Databankenweg 26");
    expect(company.postcode).toBe("3821 AL");
    expect(company.city).toBe("Amersfoort");
  });

  it("bouwt een leesbare adres- en identiteitsregel", () => {
    expect(companyAddressLine).toBe("Databankenweg 26, 3821 AL Amersfoort");
    expect(companyIdentityLine).toBe("REZA Health & Performance · KvK 42121379 · Databankenweg 26, 3821 AL Amersfoort");
  });
});
