import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ContactFormState } from "@/lib/contact-form-state";

const submitContactForm = vi.fn<(locale: string, state: ContactFormState, formData: FormData) => Promise<ContactFormState>>();

vi.mock("@/app/[locale]/contact/actions", () => ({
  submitContactForm: (...args: [string, ContactFormState, FormData]) => submitContactForm(...args),
}));

const { ContactForm } = await import("@/components/contact/ContactForm");
const { FORM_SUCCESS_EVENT } = await import("@/components/analytics/AnalyticsConsent");
const { nl } = await import("@/i18n/dictionaries/nl");

afterEach(() => {
  cleanup();
  submitContactForm.mockReset();
});

async function submit() {
  await act(async () => {
    fireEvent.click(screen.getByRole("button", { name: nl.contact.form.trial.submit }));
  });
}

describe("ContactForm (proefles)", () => {
  it("toont zichtbare labels, optionele velden en de keuze 1-op-1/1-op-2 als keuzerondjes", () => {
    render(<ContactForm locale="nl" dictionary={nl} variant="trial" />);
    expect(screen.getByLabelText(nl.contact.form.name)).toHaveAttribute("autocomplete", "name");
    expect(screen.getByLabelText(nl.contact.form.email)).toHaveAttribute("type", "email");
    expect(screen.getByRole("radio", { name: nl.contact.form.trial.interestOptions.pt1op1 })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: nl.contact.form.trial.interestOptions.pt1op2 })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: /Met wie komt u trainen/ })).toBeInTheDocument();
  });

  it("markeert fouten per veld, behoudt waarden en zet de focus op de samenvatting", async () => {
    submitContactForm.mockResolvedValue({
      status: "error",
      errors: { email: "invalidEmail", message: "tooShort" },
      values: { name: "Anna", email: "anna@", phone: "", interest: "pt1op2", message: "kort", consent: true },
    });
    render(<ContactForm locale="nl" dictionary={nl} variant="trial" />);
    await submit();

    const email = screen.getByLabelText(nl.contact.form.email);
    expect(email).toHaveAttribute("aria-invalid", "true");
    expect(email.getAttribute("aria-describedby")).toContain("email-error");
    expect(screen.getByLabelText(nl.contact.form.name)).not.toHaveAttribute("aria-invalid");
    expect((screen.getByLabelText(nl.contact.form.name) as HTMLInputElement).value).toBe("Anna");
    expect((screen.getByRole("radio", { name: nl.contact.form.trial.interestOptions.pt1op2 }) as HTMLInputElement).checked).toBe(true);

    const summary = screen.getByText(nl.contact.form.errorSummaryTitle).parentElement!;
    expect(document.activeElement).toBe(summary);
    expect(summary.querySelectorAll("a")).toHaveLength(2);
  });

  it("meldt een conversie pas na een geslaagde verzending en noemt de echte vervolgstap", async () => {
    const onSuccess = vi.fn();
    window.addEventListener(FORM_SUCCESS_EVENT, onSuccess);

    submitContactForm.mockResolvedValueOnce({ status: "error", errors: { name: "required" } });
    render(<ContactForm locale="nl" dictionary={nl} variant="trial" />);
    await submit();
    expect(onSuccess).not.toHaveBeenCalled();

    submitContactForm.mockResolvedValueOnce({ status: "success", errors: {}, confirmed: true });
    await submit();
    expect(onSuccess).toHaveBeenCalledTimes(1);
    expect(screen.getByText(nl.contact.form.trial.successBody)).toBeInTheDocument();

    window.removeEventListener(FORM_SUCCESS_EVENT, onSuccess);
  });
});
