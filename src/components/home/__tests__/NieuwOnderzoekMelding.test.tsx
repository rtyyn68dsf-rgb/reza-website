import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { NieuwOnderzoekMelding, nieuwOnderzoek } from "@/components/home/NieuwOnderzoekMelding";
import { LAATSTE_RONDE, studies } from "@/data/studies";
import { nl } from "@/i18n/dictionaries/nl";
import { en } from "@/i18n/dictionaries/en";

afterEach(cleanup);

describe("Nieuw onderzoek op de homepage", () => {
  it("toont alleen studies uit de laatste ronde en verdwijnt als er niets nieuw is", () => {
    for (const study of nieuwOnderzoek()) expect(study.lastUpdated, study.slug).toBe(LAATSTE_RONDE);
    const oud = studies.filter((s) => s.lastUpdated !== LAATSTE_RONDE);
    expect(nieuwOnderzoek(oud)).toEqual([]);
  });

  it("linkt naar de nieuwe studie, met datum van de ronde, in beide talen", () => {
    const eerste = nieuwOnderzoek()[0];
    expect(eerste).toBeDefined();
    render(<NieuwOnderzoekMelding locale="nl" dictionary={nl} />);
    const nlLink = screen.getByTestId("nieuw-onderzoek");
    expect(nlLink.getAttribute("href")).toBe(`/nl/onderzoeken/${eerste!.slug}`);
    expect(nlLink.textContent).toContain("Nieuw");
    expect(nlLink.textContent).toContain(eerste!.plainTitle?.nl ?? eerste!.topic.nl);
    expect(nlLink.querySelector("time")?.getAttribute("dateTime")).toBe(LAATSTE_RONDE);
    cleanup();
    render(<NieuwOnderzoekMelding locale="en" dictionary={en} />);
    const enLink = screen.getByTestId("nieuw-onderzoek");
    expect(enLink.getAttribute("href")).toBe(`/en/onderzoeken/${eerste!.slug}`);
    expect(enLink.textContent).toContain("New");
  });
});
