import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ResearchLibrary } from "@/components/research/ResearchLibrary";
import { nl } from "@/i18n/dictionaries/nl";
import { en } from "@/i18n/dictionaries/en";
import type { StudySummary } from "@/data/studies";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(),
}));

const mockStudies: StudySummary[] = [
  {
    slug: "studie-kracht-1",
    topic: "Hypertrofie en trainingsvolume",
    summary: "Meer wekelijkse sets leiden tot meer spiermassa.",
    plainTitle: "Meer trainingssets kunnen meer spiergroei geven",
    verdict: "Wie meer effectieve sets doet, bouwt gemiddeld meer spiermassa op.",
    practice: "Volume actief periodiseren.",
    firstAuthor: "Schoenfeld BJ",
    hasMultipleAuthors: true,
    journal: "J Sports Sci",
    year: 2017,
    pillar: "training",
    rating: "A",
    isNieuw: false,
  },
  {
    slug: "studie-voeding-1",
    topic: "Eiwitinname bij krachttraining",
    summary: "Een inname van 1.6 g/kg/dag optimaliseert spieropbouw.",
    plainTitle: null,
    verdict: null,
    practice: "Eiwitinname verdelen over de dag.",
    firstAuthor: "Morton RW",
    hasMultipleAuthors: true,
    journal: "Br J Sports Med",
    year: 2018,
    pillar: "voeding",
    rating: "A",
    isNieuw: false,
  },
  {
    slug: "studie-herstel-1",
    topic: "Slaapkwaliteit en herstelcapaciteit",
    summary: "Acuut slaaptekort vermindert maximale spierkracht.",
    plainTitle: null,
    verdict: null,
    practice: null,
    firstAuthor: "Knowles OE",
    hasMultipleAuthors: false,
    journal: "Sports Med",
    year: 2018,
    pillar: "herstel",
    rating: "B",
    isNieuw: false,
  },
];

describe("ResearchLibrary (Nederlands & Engels)", () => {
  beforeEach(() => {
    window.history.replaceState = vi.fn();
  });

  it("rendert het zoekveld met label en placeholder in het Nederlands", () => {
    render(<ResearchLibrary studies={mockStudies} locale="nl" onderzoeken={nl.onderzoeken} />);
    const searchInput = screen.getByRole("searchbox");
    expect(searchInput).toBeDefined();
    expect(searchInput.getAttribute("placeholder")).toBe(nl.onderzoeken.controls.searchPlaceholder);
  });

  it("gebruikt plainTitle en verdict, met topic en summary als terugval", () => {
    render(<ResearchLibrary studies={mockStudies} locale="nl" onderzoeken={nl.onderzoeken} />);

    expect(
      screen.getByRole("heading", { name: "Meer trainingssets kunnen meer spiergroei geven" }),
    ).toBeDefined();
    expect(screen.getByText("Hypertrofie en trainingsvolume")).toBeDefined();
    expect(
      screen.getByText("Wie meer effectieve sets doet, bouwt gemiddeld meer spiermassa op."),
    ).toBeDefined();

    expect(screen.getByRole("heading", { name: "Eiwitinname bij krachttraining" })).toBeDefined();
    expect(screen.getByText("Een inname van 1.6 g/kg/dag optimaliseert spieropbouw.")).toBeDefined();
  });

  it("toont de betekenis van het bewijsniveau uit de dictionary", () => {
    render(<ResearchLibrary studies={mockStudies} locale="nl" onderzoeken={nl.onderzoeken} />);

    expect(
      screen.getAllByLabelText(`${nl.onderzoeken.studyLabels.viewDetail}: A — Hoog vertrouwen`),
    ).toHaveLength(2);
    expect(
      screen.getByLabelText(`${nl.onderzoeken.studyLabels.viewDetail}: B — Redelijk vertrouwen`),
    ).toBeDefined();
  });

  it("filtert op onderzoeken met een leesbare samenvatting", () => {
    render(<ResearchLibrary studies={mockStudies} locale="nl" onderzoeken={nl.onderzoeken} />);

    fireEvent.click(screen.getByRole("button", { name: "Alleen met leesbare samenvatting" }));

    expect(screen.getByText("Meer trainingssets kunnen meer spiergroei geven")).toBeDefined();
    expect(screen.queryByText("Eiwitinname bij krachttraining")).toBeNull();
    expect(screen.queryByText("Slaapkwaliteit en herstelcapaciteit")).toBeNull();
  });

  it("toont de NIEUW-markering en filtert op de laatste ronde", () => {
    const metNieuw = mockStudies.map((study, i) =>
      i === 1 ? { ...study, isNieuw: true } : study,
    );
    render(<ResearchLibrary studies={metNieuw} locale="nl" onderzoeken={nl.onderzoeken} />);

    expect(screen.getAllByText("Nieuw")).toHaveLength(1);

    fireEvent.click(screen.getByRole("button", { name: "Nieuw deze ronde (1)" }));

    expect(screen.getByText("Eiwitinname bij krachttraining")).toBeDefined();
    expect(screen.queryByText("Meer trainingssets kunnen meer spiergroei geven")).toBeNull();
    expect(screen.queryByText("Slaapkwaliteit en herstelcapaciteit")).toBeNull();
  });

  it("toont geen filter wanneer er in de laatste ronde niets bij kwam", () => {
    render(<ResearchLibrary studies={mockStudies} locale="nl" onderzoeken={nl.onderzoeken} />);
    expect(screen.queryByText("Nieuw")).toBeNull();
    expect(screen.queryByRole("button", { name: /Nieuw deze ronde/ })).toBeNull();
  });

  it("rendert het zoekveld en knoppen correct in het Engels", () => {
    render(<ResearchLibrary studies={mockStudies} locale="en" onderzoeken={en.onderzoeken} />);
    const searchInput = screen.getByRole("searchbox");
    expect(searchInput).toBeDefined();
    expect(searchInput.getAttribute("placeholder")).toBe(en.onderzoeken.controls.searchPlaceholder);

    fireEvent.change(searchInput, { target: { value: "protein" } });

    // Controleer Engelse vertaalsleutels
    expect(screen.getByText(new RegExp(en.onderzoeken.controls.activeFiltersLabel, "i"))).toBeDefined();
    expect(screen.getByRole("button", { name: en.onderzoeken.controls.clearAll })).toBeDefined();
  });

  it("filtert resultaten op basis van zoektekst", () => {
    render(<ResearchLibrary studies={mockStudies} locale="nl" onderzoeken={nl.onderzoeken} />);
    const searchInput = screen.getByRole("searchbox");

    fireEvent.change(searchInput, { target: { value: "eiwit" } });

    expect(screen.getByText("Eiwitinname bij krachttraining")).toBeDefined();
    expect(screen.queryByText("Hypertrofie en trainingsvolume")).toBeNull();
    expect(screen.queryByText("Slaapkwaliteit en herstelcapaciteit")).toBeNull();
  });

  it("toont active filter chip en wist deze bij klikken op de verwijderknop", () => {
    render(<ResearchLibrary studies={mockStudies} locale="nl" onderzoeken={nl.onderzoeken} />);
    const searchInput = screen.getByRole("searchbox");

    fireEvent.change(searchInput, { target: { value: "eiwit" } });

    // Active filter chip is zichtbaar
    expect(screen.getByText('"eiwit"')).toBeDefined();

    // Verwijder chip via button
    const removeBtn = screen.getByRole("button", { name: `${nl.onderzoeken.controls.clearFilter}: eiwit` });
    fireEvent.click(removeBtn);

    // Zoekterm is gewist en alle studies zijn weer zichtbaar
    expect((searchInput as HTMLInputElement).value).toBe("");
    expect(screen.getByText("Hypertrofie en trainingsvolume")).toBeDefined();
    expect(screen.getByText("Eiwitinname bij krachttraining")).toBeDefined();
  });

  it("filtert resultaten op geselecteerde pijler en toont actieve pijlerchip", () => {
    render(<ResearchLibrary studies={mockStudies} locale="nl" onderzoeken={nl.onderzoeken} />);
    const voedingTab = screen.getByRole("button", { name: /Voeding/i });

    fireEvent.click(voedingTab);

    expect(screen.getByText("Eiwitinname bij krachttraining")).toBeDefined();
    expect(screen.queryByText("Hypertrofie en trainingsvolume")).toBeNull();

    // Verwijder pijlerfilter via de chip
    const removePillarBtn = screen.getByRole("button", {
      name: `${nl.onderzoeken.controls.clearFilter}: ${nl.onderzoeken.pillarLabels.voeding}`,
    });
    fireEvent.click(removePillarBtn);

    // Alle studies weer zichtbaar
    expect(screen.getByText("Hypertrofie en trainingsvolume")).toBeDefined();
  });

  it("filtert resultaten op bewijskracht en toont actieve ratingchip", () => {
    render(<ResearchLibrary studies={mockStudies} locale="nl" onderzoeken={nl.onderzoeken} />);
    const ratingSelect = screen.getByLabelText(nl.onderzoeken.controls.ratingLabel);

    fireEvent.change(ratingSelect, { target: { value: "A" } });

    expect(screen.getByText("Hypertrofie en trainingsvolume")).toBeDefined();
    expect(screen.getByText("Eiwitinname bij krachttraining")).toBeDefined();
    expect(screen.queryByText("Slaapkwaliteit en herstelcapaciteit")).toBeNull();

    // Verwijder ratingfilter via de chip
    const removeRatingBtn = screen.getByRole("button", {
      name: `${nl.onderzoeken.controls.clearFilter}: ${nl.onderzoeken.controls.ratingLabel} A`,
    });
    fireEvent.click(removeRatingBtn);

    // Alle studies weer zichtbaar
    expect(screen.getByText("Slaapkwaliteit en herstelcapaciteit")).toBeDefined();
  });

  it("wist alle gecombineerde filters met de 'Alles wissen'-knop", () => {
    render(<ResearchLibrary studies={mockStudies} locale="nl" onderzoeken={nl.onderzoeken} />);
    const searchInput = screen.getByRole("searchbox");
    fireEvent.change(searchInput, { target: { value: "volume" } });

    const trainingTab = screen.getByRole("button", { name: new RegExp(nl.onderzoeken.pillarLabels.training, "i") });
    fireEvent.click(trainingTab);

    // Beide chips zichtbaar
    expect(screen.getByText('"volume"')).toBeDefined();
    expect(screen.getByRole("button", { name: `${nl.onderzoeken.controls.clearFilter}: ${nl.onderzoeken.pillarLabels.training}` })).toBeDefined();

    // Klik op 'Alles wissen'
    const clearAllBtn = screen.getByRole("button", { name: nl.onderzoeken.controls.clearAll });
    fireEvent.click(clearAllBtn);

    // Alles gewist
    expect((searchInput as HTMLInputElement).value).toBe("");
    expect(screen.queryByText(nl.onderzoeken.controls.activeFiltersLabel)).toBeNull();
    expect(screen.getByText("Hypertrofie en trainingsvolume")).toBeDefined();
    expect(screen.getByText("Slaapkwaliteit en herstelcapaciteit")).toBeDefined();
  });

  it("toont de lege toestand met zoekterm en resetknop bij 0 resultaten", () => {
    render(<ResearchLibrary studies={mockStudies} locale="nl" onderzoeken={nl.onderzoeken} />);
    const searchInput = screen.getByRole("searchbox");

    fireEvent.change(searchInput, { target: { value: "onbekendebegrip123" } });

    expect(screen.getByText(nl.onderzoeken.controls.emptyTitle)).toBeDefined();
    expect(screen.getAllByText(/onbekendebegrip123/).length).toBeGreaterThanOrEqual(1);

    const resetButtons = screen.getAllByRole("button", { name: nl.onderzoeken.controls.reset });
    expect(resetButtons.length).toBeGreaterThan(0);

    fireEvent.click(resetButtons[0]);
    expect((searchInput as HTMLInputElement).value).toBe("");
    expect(screen.getByText("Hypertrofie en trainingsvolume")).toBeDefined();
  });

  it("wist het zoekveld met de Escape toets", () => {
    render(<ResearchLibrary studies={mockStudies} locale="nl" onderzoeken={nl.onderzoeken} />);
    const searchInput = screen.getByRole("searchbox");

    fireEvent.change(searchInput, { target: { value: "creatine" } });
    expect((searchInput as HTMLInputElement).value).toBe("creatine");

    fireEvent.keyDown(searchInput, { key: "Escape" });
    expect((searchInput as HTMLInputElement).value).toBe("");
  });
});
