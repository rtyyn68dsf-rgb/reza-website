import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Header } from "@/components/layout/Header";
import { nl } from "@/i18n/dictionaries/nl";
import { en } from "@/i18n/dictionaries/en";

let pathname = "/nl";

vi.mock("next/navigation", () => ({
  usePathname: () => pathname,
}));

afterEach(() => {
  cleanup();
  document.body.style.overflow = "";
});

function localeSwitches(container: HTMLElement) {
  return {
    desktop: container.querySelector<HTMLAnchorElement>('[data-locale-switch="desktop"]'),
    mobile: container.querySelector<HTMLAnchorElement>('[data-locale-switch="mobile"]'),
  };
}

describe("Header localewissel", () => {
  it("toont desktop en mobiel permanent op een Nederlandse pagina", () => {
    pathname = "/nl/groepslessen";
    const { container } = render(<Header locale="nl" dictionary={nl} />);
    const switches = localeSwitches(container);

    expect(switches.desktop?.textContent).toBe("EN");
    expect(switches.mobile?.textContent).toBe("EN");
    expect(switches.desktop?.getAttribute("href")).toBe("/en/groepslessen");
    expect(switches.mobile?.getAttribute("href")).toBe("/en/groepslessen");
  });

  it("toont desktop en mobiel permanent op een Engelse pagina", () => {
    pathname = "/en/onderzoeken/acuut-slaaptekort-fysieke-prestaties";
    const { container } = render(<Header locale="en" dictionary={en} />);
    const switches = localeSwitches(container);

    expect(switches.desktop?.textContent).toBe("NL");
    expect(switches.mobile?.textContent).toBe("NL");
    expect(switches.desktop?.getAttribute("href")).toBe("/nl/onderzoeken/acuut-slaaptekort-fysieke-prestaties");
    expect(switches.mobile?.getAttribute("href")).toBe("/nl/onderzoeken/acuut-slaaptekort-fysieke-prestaties");
  });

  it("behoudt een queryloos equivalent pad en de juiste hreflang", () => {
    pathname = "/nl/contact";
    const { container } = render(<Header locale="nl" dictionary={nl} />);
    const switches = localeSwitches(container);

    expect(switches.desktop?.getAttribute("hreflang")).toBe("en");
    expect(switches.mobile?.getAttribute("hreflang")).toBe("en");
    expect(switches.mobile?.getAttribute("lang")).toBe("en");
  });

  it("valt buiten een locale-route veilig terug op de andere homepage", () => {
    pathname = "/onbekend";
    const { container } = render(<Header locale="nl" dictionary={nl} />);
    const switches = localeSwitches(container);

    expect(switches.desktop?.getAttribute("href")).toBe("/en");
    expect(switches.mobile?.getAttribute("href")).toBe("/en");
  });
});

describe("Header hoofdmenu", () => {
  it("toont de kennis en de nieuwe koers, zonder dienst- of proeflespagina's (11-11-2026)", () => {
    pathname = "/nl/onderzoeken";
    const { container } = render(<Header locale="nl" dictionary={nl} />);
    expect(container.querySelectorAll("[data-nav-group]")).toHaveLength(0);

    const desktopNav = container.querySelector('nav[aria-label="Hoofdnavigatie"]');
    const hrefs = [...(desktopNav?.querySelectorAll("a") ?? [])].map((a) => a.getAttribute("href"));
    expect(hrefs).toEqual(["/nl/onderzoeken", "/nl/strength-tracker", "/nl/personal-training", "/nl/groepslessen", "/nl/over-reza"]);
    expect(desktopNav?.querySelector('a[aria-current="page"]')?.getAttribute("href")).toBe("/nl/onderzoeken");
    for (const path of ["begeleiding", "werkwijze", "maaltijdbriefing", "strength-log", "contact"]) {
      expect(hrefs).not.toContain(`/nl/${path}`);
    }

    const cta = container.querySelector('[data-cta-surface="header"]');
    expect(cta?.textContent).toBe("Lees de blogs");
    expect(cta?.getAttribute("href")).toBe("/nl/blog");
    expect(cta?.className).toContain("knop-metaal");
  });

  it("maakt de blogknop omlijnd op pagina's met een eigen gouden hoofdactie (13-12-2026)", () => {
    for (const [locale, dictionary] of [["nl", nl], ["en", en]] as const) {
      for (const page of ["personal-training", "groepslessen", "", "blog"]) {
        pathname = page ? `/${locale}/${page}` : `/${locale}`;
        const { container } = render(<Header locale={locale} dictionary={dictionary} />);
        const cta = container.querySelector('[data-cta-surface="header"]');
        expect(cta?.getAttribute("href")).toBe(`/${locale}/blog`);
        expect(cta?.className).toContain("knop-lijn");
        expect(cta?.className).not.toContain("knop-metaal");

        act(() => {
          fireEvent.click(container.querySelector("button[aria-controls]")!);
        });
        const mobileCta = container.querySelector('[data-cta-surface="mobile_menu"]');
        expect(mobileCta?.className).toContain("knop-lijn");
        expect(mobileCta?.className).not.toContain("knop-metaal");
        cleanup();
        document.body.style.overflow = "";
      }
    }
  });
});

describe("Header mobiel menu", () => {
  it("opent met zichtbare tekst, vergrendelt het scrollen en zet de focus in het menu", () => {
    pathname = "/nl";
    render(<Header locale="nl" dictionary={nl} />);
    const button = screen.getByRole("button", { name: "Menu openen" });
    expect(button.textContent).toContain("Menu");

    act(() => {
      fireEvent.click(button);
    });

    expect(button.getAttribute("aria-expanded")).toBe("true");
    expect(document.body.style.overflow).toBe("hidden");
    const mobileNav = screen.getByRole("navigation", { name: "Mobiele navigatie" });
    expect(mobileNav.contains(document.activeElement)).toBe(true);
    expect(mobileNav.querySelector('[data-cta-surface="mobile_menu"]')?.getAttribute("href")).toBe("/nl/blog");
    expect(mobileNav.querySelector('a[href="/nl/contact"]')).not.toBeNull();
  });

  it("sluit met Escape en geeft de focus terug aan de menuknop", async () => {
    pathname = "/nl";
    render(<Header locale="nl" dictionary={nl} />);
    const button = screen.getByRole("button", { name: "Menu openen" });
    act(() => {
      fireEvent.click(button);
    });

    await act(async () => {
      fireEvent.keyDown(document, { key: "Escape" });
      await new Promise((resolve) => requestAnimationFrame(() => resolve(null)));
    });

    expect(screen.queryByRole("navigation", { name: "Mobiele navigatie" })).toBeNull();
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(document.body.style.overflow).toBe("");
    expect(document.activeElement).toBe(button);
  });
});
