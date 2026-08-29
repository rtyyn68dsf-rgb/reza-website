import { describe, expect, it } from "vitest";
import { company, companyAddressLine } from "./company";

describe("company — centrale ondernemingsidentiteit", () => {
  it("bevat de door Roberto bevestigde KvK en volledige vestiging", () => {
    expect(company.kvk).toBe("42121379");
    expect(company.street).toBe("Databankenweg 26");
    expect(company.postcode).toBe("3821 AL");
    expect(company.city).toBe("Amersfoort");
  });

  it("bouwt een leesbare adresregel", () => {
    expect(companyAddressLine).toBe("Databankenweg 26, 3821 AL Amersfoort");
  });
});
