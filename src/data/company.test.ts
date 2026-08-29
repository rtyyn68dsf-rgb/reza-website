import { describe, expect, it } from "vitest";
import { company, companyAddressLine } from "./company";

describe("company — centrale ondernemingsidentiteit", () => {
  it("bevat de door Roberto bevestigde KvK en vestiging zonder verzonnen postcode", () => {
    expect(company.kvk).toBe("42121379");
    expect(company.street).toBe("Databankenweg 26");
    expect(company.city).toBe("Amersfoort");
    expect("postcode" in company).toBe(false);
  });

  it("bouwt een leesbare adresregel", () => {
    expect(companyAddressLine).toBe("Databankenweg 26, Amersfoort");
  });
});