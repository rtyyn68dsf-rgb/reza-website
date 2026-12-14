import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { EntryRoutes } from "@/components/home/EntryRoutes";
import { Evidence } from "@/components/home/Evidence";
import { nl } from "@/i18n/dictionaries/nl";
import { en } from "@/i18n/dictionaries/en";

afterEach(cleanup);

describe("De onderzoeksbibliotheek is de ene gouden route (besluit Roberto 14-12-2026)", () => {
  it("alleen de bibliotheek krijgt goud: de pijl in de ingangen en de knop in het bibliotheekhoofdstuk, in beide talen", () => {
    for (const [locale, dictionary] of [["nl", nl], ["en", en]] as const) {
      const { container } = render(<EntryRoutes locale={locale} dictionary={dictionary} surface="hero" />);
      const primary = [...container.querySelectorAll('[data-cta="primary"]')];
      expect(primary.map((a) => a.getAttribute("href"))).toEqual([`/${locale}/onderzoeken`]);
      expect(container.querySelectorAll(".knop-metaal")).toHaveLength(1);
      expect(primary[0]!.querySelector(".knop-metaal")).not.toBeNull();
      cleanup();

      const evidence = render(<Evidence locale={locale} dictionary={dictionary} />);
      const knop = evidence.container.querySelector('[data-cta-surface="home_evidence"]');
      expect(knop?.getAttribute("href")).toBe(`/${locale}/onderzoeken`);
      expect(knop?.className).toContain("knop-metaal");
      cleanup();
    }
  });
});
