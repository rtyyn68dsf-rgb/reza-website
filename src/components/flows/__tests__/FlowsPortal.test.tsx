import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FlowsPortal } from "../FlowsPortal";

vi.mock("../ClientFlowExperience", () => ({
  ClientFlowExperience: () => <div>ClientFlow prototype</div>,
}));

vi.mock("../ServiceFlowExperience", () => ({
  ServiceFlowExperience: () => <div>ServiceFlow prototype</div>,
}));

describe("FlowsPortal", () => {
  it("shows all seven solutions with honest statuses", () => {
    render(<FlowsPortal locale="nl" />);

    for (const name of [
      "ClientFlow",
      "ServiceFlow",
      "DossierFlow",
      "PropertyFlow",
      "SchedulerFlow",
      "SupportFlow",
      "CommerceFlow",
    ]) {
      expect(screen.getAllByText(name).length).toBeGreaterThan(0);
    }

    expect(screen.getAllByText("Prototype")).toHaveLength(2);
    expect(screen.getAllByText("Concept")).toHaveLength(5);
  });

  it("labels English copy and discloses that controls are Dutch", () => {
    render(<FlowsPortal locale="en" />);

    expect(screen.getByRole("heading", { level: 1, name: "Explore all seven solutions" })).toBeInTheDocument();
    expect(screen.getByText(/currently available in Dutch/i)).toBeInTheDocument();
    expect(screen.getByText(/Order questions, returns and controlled exceptions/i)).toBeInTheDocument();
  });

  it("supports arrow-key navigation between prototype tabs", () => {
    render(<FlowsPortal locale="nl" />);

    const clientTab = screen.getByRole("tab", { name: /ClientFlow/i });
    fireEvent.keyDown(clientTab, { key: "ArrowRight" });

    expect(screen.getByRole("tab", { name: /ServiceFlow/i })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("ServiceFlow prototype")).toBeInTheDocument();
  });
});
