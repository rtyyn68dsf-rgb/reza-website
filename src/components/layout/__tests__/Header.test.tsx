import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Header } from "@/components/layout/Header";
import { nl } from "@/i18n/dictionaries/nl";
import { en } from "@/i18n/dictionaries/en";

let pathname = "/nl";

vi.mock("next/navigation", () => ({
  usePathname: () => pathname,
}));

afterEach(cleanup);

function localeSwitches(container: HTMLElement) {
  return {
    desktop: container.querySelector<HTMLAnchorElement>('[data-locale-switch="desktop"]'),
    mobile: container.querySelector<HTMLAnchorElement>('[data-locale-switch="mobile"]'),
  };
}

describe("Header localewissel", () => {
  it("toont desktop en mobiel permanent op een Nederlandse pagina", () => {
    pathname = "/nl/begeleiding";
    const { container } = render(<Header locale="nl" dictionary={nl} />);
    const switches = localeSwitches(container);

    expect(switches.desktop?.textContent).toBe("EN");
    expect(switches.mobile?.textContent).toBe("EN");
    expect(switches.desktop?.getAttribute("href")).toBe("/en/begeleiding");
    expect(switches.mobile?.getAttribute("href")).toBe("/en/begeleiding");
  });

  it("toont desktop en mobiel permanent op een Engelse pagina", () => {
    pathname = "/en/onderzoeken/acuut-slaaptekort-fysieke-prestaties";
    const { container } = render(<Header locale="en" dictionary={en} />);
    const switches = localeSwitches(container);

    expect(switches.desktop?.textContent).toBe("NL");
    expect(switches.mobile?.textContent).toBe("NL");
    expect(switches.desktop?.getAttribute("href")).toBe(
      "/nl/onderzoeken/acuut-slaaptekort-fysieke-prestaties",
    );
    expect(switches.mobile?.getAttribute("href")).toBe(
      "/nl/onderzoeken/acuut-slaaptekort-fysieke-prestaties",
    );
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
