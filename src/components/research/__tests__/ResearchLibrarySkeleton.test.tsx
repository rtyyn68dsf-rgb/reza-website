import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ResearchLibrarySkeleton } from "@/components/research/ResearchLibrarySkeleton";

describe("ResearchLibrarySkeleton", () => {
  it("heeft toegankelijke status- en busy-attributen", () => {
    render(<ResearchLibrarySkeleton loadingLabel="Onderzoeken worden geladen..." />);
    const status = screen.getByRole("status");
    expect(status).toBeDefined();
    expect(status.getAttribute("aria-busy")).toBe("true");
    expect(status.getAttribute("aria-label")).toBe("Onderzoeken worden geladen...");
  });

  it("bevat de visueel verborgen statusmelding voor schermlezers", () => {
    render(<ResearchLibrarySkeleton loadingLabel="Laden van de bibliotheek..." />);
    expect(screen.getByText("Laden van de bibliotheek...")).toBeDefined();
  });
});
