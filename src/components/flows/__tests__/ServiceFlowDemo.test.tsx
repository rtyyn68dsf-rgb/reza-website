import React from "react";
import { describe, expect, it } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { ServiceFlowExperience } from "../ServiceFlowExperience";

describe("ServiceFlowExperience", () => {
  it("toont het prototype-label, de serviceaanvraag en de conceptwerkbon", () => {
    render(<ServiceFlowExperience />);
    expect(screen.getByText(/Prototype \/ Demo/i)).toBeInTheDocument();
    expect(screen.getByText(/1. Serviceaanvraag & Urgentiemarkering/i)).toBeInTheDocument();
    expect(screen.getByText(/Conceptwerkbon \(Draft Work Order\)/i)).toBeInTheDocument();
    expect(screen.getByText(/VALD ForceDecks Biomechanische Audit & Analyse/i)).toBeInTheDocument();
  });

  it("beoordeelt en past de urgentiemarkering aan", async () => {
    render(<ServiceFlowExperience />);
    const urgencySelect = screen.getByLabelText(/Urgentiemarkering/i);
    fireEvent.change(urgencySelect, { target: { value: "high" } });

    expect(screen.getAllByText(/Hoog \/ Urgent \(24u\)/i).length).toBeGreaterThan(0);
  });

  it("ondersteunt het signaleren en aanvullen van ontbrekende informatie", async () => {
    render(<ServiceFlowExperience />);
    const missingSimButton = screen.getByRole("button", { name: /Simuleer Info Vereist/i });
    fireEvent.click(missingSimButton);

    expect(screen.getByText(/Ontbrekende Informatie Gedetecteerd/i)).toBeInTheDocument();
    expect(screen.getByText(/Voorkeurstijdvak van klant/i)).toBeInTheDocument();

    const infoInput = screen.getByPlaceholderText(/Voer ontbrekende specificatie in/i);
    fireEvent.change(infoInput, { target: { value: "Woensdagmiddag 14:00, ForceDecks FD4 serienummer 8839" } });

    const aanvullenButton = screen.getByRole("button", { name: /Aanvullen/i });
    fireEvent.click(aanvullenButton);

    expect(screen.queryByText(/Ontbrekende Informatie Gedetecteerd/i)).not.toBeInTheDocument();
    expect(screen.getByText(/Afspraakvoorstel voor Service-uitvoering/i)).toBeInTheDocument();
  });

  it("vereist menselijke bevestiging (Human Approval Gate) voor het accorderen van de werkbon", async () => {
    render(<ServiceFlowExperience />);
    expect(screen.getByText(/Menselijke Goedkeuring \(Approval Gate\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Wacht op akkoord/i)).toBeInTheDocument();

    const confirmButton = screen.getByRole("button", { name: /Bevestig & Accordeer Werkbon/i });
    fireEvent.click(confirmButton);

    await waitFor(() => {
      expect(screen.getByText(/✓ Geaccordeerd/i)).toBeInTheDocument();
      expect(screen.getByText(/Bevestigd & Akkoord/i)).toBeInTheDocument();
    });
  });

  it("ondersteunt het annuleren van een conceptwerkbon", async () => {
    render(<ServiceFlowExperience />);
    const cancelButton = screen.getByRole("button", { name: /Annuleer Aanvraag/i });
    fireEvent.click(cancelButton);

    await waitFor(() => {
      expect(screen.getByText(/✕ Geannuleerd/i)).toBeInTheDocument();
      expect(screen.getAllByText(/Geannuleerd/i).length).toBeGreaterThan(0);
    });
  });

  it("escaleert automatisch bij gevoelige medische beschrijvingen", async () => {
    render(<ServiceFlowExperience />);
    const descriptionInput = screen.getByLabelText(/Omschrijving van Servicebehoefte/i);
    fireEvent.change(descriptionInput, { target: { value: "Cliënt klaagt over acute pijn en wil een medische beoordeling." } });

    expect(screen.getByText(/Goedkeuring Nodig/i)).toBeInTheDocument();
  });
});
