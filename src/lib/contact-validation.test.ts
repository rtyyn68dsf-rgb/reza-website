import { describe, expect, it } from "vitest";
import { validateContactForm } from "@/lib/contact-validation";

describe("contact form validation", () => {
  it("rejects invalid data before delivery", () => {
    expect(
      validateContactForm({
        name: "",
        email: "not-an-email",
        phone: "abc",
        interest: "",
        message: "kort",
        consent: false,
      }),
    ).toEqual({
      name: "required",
      email: "invalidEmail",
      phone: "invalidPhone",
      message: "tooShort",
      consent: "required",
    });
  });
});
