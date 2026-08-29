import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Regressietest bij de WCAG-fix van 21-08-2026: `<Reveal>` wikkelde op de
 * homepage, Werkwijze en Over REZA een `<li>` in een `<div>`, waardoor die
 * lijsten door schermlezers niet als lijst werden aangekondigd (axe-core
 * meldde `list` en `listitem` als "serious"). Sindsdien rendert Reveal
 * binnen een lijst zelf het `<li>`.
 */
describe("Reveal", () => {
  it("rendert standaard een div", () => {
    const { container } = render(<Reveal>inhoud</Reveal>);
    expect(container.firstElementChild?.tagName).toBe("DIV");
  });

  it("rendert een li wanneer daarom gevraagd wordt", () => {
    const { container } = render(
      <ul>
        <Reveal as="li">inhoud</Reveal>
      </ul>,
    );
    const list = container.querySelector("ul");
    expect(list?.children).toHaveLength(1);
    expect(list?.firstElementChild?.tagName).toBe("LI");
  });

  it("laat geen ander element dan het lijstitem tussen lijst en inhoud staan", () => {
    const { container } = render(
      <ol>
        {["a", "b"].map((item) => (
          <Reveal as="li" key={item}>
            {item}
          </Reveal>
        ))}
      </ol>,
    );
    const children = Array.from(container.querySelector("ol")?.children ?? []);
    expect(children.map((child) => child.tagName)).toEqual(["LI", "LI"]);
  });
});
