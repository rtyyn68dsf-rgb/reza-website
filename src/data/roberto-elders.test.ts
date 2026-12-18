import { cleanup, render, screen } from "@testing-library/react";
import { createElement } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { Footer } from "@/components/layout/Footer";
import { nl } from "@/i18n/dictionaries/nl";
import { en } from "@/i18n/dictionaries/en";
import { robertoElders, robertoEldersUrl } from "./roberto-elders";

afterEach(() => cleanup());

describe("REZA Legal en REZA AI Solutions op de Health-site (18-12-2026)", () => {
  it("linkt naar rezalegal.nl met alleen bron, medium, campagne en plaatsing", () => {
    expect(robertoElders.legal.url).toBe("https://rezalegal.nl/");
    expect(robertoElders.solutions.url).toBe("https://rezalegal.nl/ai-solutions");
    const url = new URL(robertoEldersUrl("solutions", "footer"));
    expect(url.origin + url.pathname).toBe("https://rezalegal.nl/ai-solutions");
    expect([...url.searchParams.keys()].sort()).toEqual(["utm_campaign", "utm_content", "utm_medium", "utm_source"]);
  });

  it("noemt beide in de footer, in beide talen, als rustige tekstlinks", () => {
    for (const [locale, dictionary] of [["nl", nl], ["en", en]] as const) {
      const { container } = render(createElement(Footer, { locale, dictionary }));
      for (const key of ["legal", "solutions"] as const) {
        const link = screen.getByRole("link", { name: new RegExp(robertoElders[key].name) }) as HTMLAnchorElement;
        expect(new URL(link.href).searchParams.get("utm_content")).toBe(`footer_${key}`);
      }
      expect(container.textContent).toContain(dictionary.footer.elders.label);
      cleanup();
    }
  });

  it("legt op Over REZA de brug in de eigen tekst, zonder klantcijfers", () => {
    for (const dictionary of [nl, en]) {
      const text = [...dictionary.overReza.nu.body, dictionary.overReza.waar.lead, ...dictionary.overReza.waar.items.map((i) => i.body)].join(" ");
      expect(text).toContain("REZA Legal");
      expect(text).toContain("REZA AI Solutions");
      expect(text).not.toMatch(/\d+\+?\s*(klanten|clients)/i);
    }
  });
});
