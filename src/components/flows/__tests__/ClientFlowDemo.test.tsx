import React from "react";
import { describe, expect, it } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { ClientFlowExperience } from "../ClientFlowExperience";

describe("ClientFlowExperience", () => {
  it("toont het verplichte prototype-label en de initiële leadontvangst", () => {
    render(<ClientFlowExperience />);
    expect(screen.getByText(/Prototype \/ Demo/i)).toBeInTheDocument();
    expect(screen.getByText(/Synthetische testomgeving/i)).toBeInTheDocument();
    expect(screen.getByText(/1. Lead Ontvangst & Veilige Kwalificatie/i)).toBeInTheDocument();
    expect(screen.getByText(/2. Beschikbare Kennismakingsmomenten/i)).toBeInTheDocument();
  });

  it("blokkeert de flow als expliciete toestemming (consent) ontbreekt of wordt ingetrokken", async () => {
    render(<ClientFlowExperience />);
    const consentCheckbox = screen.getByLabelText(/Expliciete toestemming verleend/i);
    expect(consentCheckbox).toBeChecked();

    // Schakel toestemming uit
    fireEvent.click(consentCheckbox);
    expect(consentCheckbox).not.toBeChecked();

    // Toestemming Geblokkeerd badge en melding
    expect(screen.getAllByText(/Toestemming Geblokkeerd/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Er kunnen geen agenda-momenten worden aangeboden zolang er geen geldige toestemming is vastgelegd/i)).toBeInTheDocument();

    // Schakel toestemming weer in
    fireEvent.click(consentCheckbox);
    expect(screen.getAllByText(/Momenten Beschikbaar/i).length).toBeGreaterThan(0);
  });

  it("activeert de strikte non-medische veiligheidsgrens bij medische triggerwoorden", async () => {
    render(<ClientFlowExperience />);
    const notesInput = screen.getByLabelText(/Toelichting \/ Opmerkingen/i);

    fireEvent.change(notesInput, { target: { value: "Ik heb hevige kniepijn en gebruik medicijnen na een operatie." } });

    expect(screen.getByText(/Veiligheidsescalatie: Medische Termen Gedetecteerd/i)).toBeInTheDocument();
    expect(screen.getByText(/REZA AI Solutions geeft/i)).toBeInTheDocument();
  });

  it("ondersteunt het direct boeken van een beschikbaar kennismakingsmoment", async () => {
    render(<ClientFlowExperience />);
    const bookButton = screen.getByRole("button", { name: /Boek Kennismaking \(Direct\)/i });
    fireEvent.click(bookButton);

    await waitFor(() => {
      expect(screen.getByText(/Kennismaking Succesvol Gereserveerd/i)).toBeInTheDocument();
      expect(screen.getByText(/Boekings-ID:/i)).toBeInTheDocument();
    });
  });

  it("ondersteunt een directe menselijke handoff voor persoonlijke intake", async () => {
    render(<ClientFlowExperience />);
    const handoffButton = screen.getByRole("button", { name: /Vraag Menselijke Handoff Aan/i });
    fireEvent.click(handoffButton);

    await waitFor(() => {
      expect(screen.getByText(/Menselijke Handoff Actief/i)).toBeInTheDocument();
      expect(screen.getByText(/doorgezet naar de persoonlijke werklijst van coach Roberto/i)).toBeInTheDocument();
    });
  });

  it("ondersteunt het simuleren van loading, empty en error states met audit updates", async () => {
    render(<ClientFlowExperience />);
    
    // Simuleer Lege Agenda
    const emptyButton = screen.getByRole("button", { name: /Simuleer Lege Agenda/i });
    fireEvent.click(emptyButton);
    expect(screen.getByText(/Geen Beschikbare Momenten/i)).toBeInTheDocument();

    // Herstel Agenda
    const restoreButton = screen.getByRole("button", { name: /Herstel Agenda Slots/i });
    fireEvent.click(restoreButton);
    expect(screen.getByText(/3 momenten beschikbaar/i)).toBeInTheDocument();

    // Simuleer Fout
    const errorButton = screen.getByRole("button", { name: /Simuleer Fout/i });
    fireEvent.click(errorButton);
    expect(screen.getByText(/Verwerkingsfout/i)).toBeInTheDocument();
    expect(screen.getByText(/Synthetische connector-fout/i)).toBeInTheDocument();

    // Herstel via retry knop
    const retryButton = screen.getByRole("button", { name: /Probeer opnieuw/i });
    fireEvent.click(retryButton);
    expect(screen.queryByText(/Verwerkingsfout/i)).not.toBeInTheDocument();
  });
});
