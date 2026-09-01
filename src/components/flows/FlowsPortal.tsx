"use client";

import React, { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { ClientFlowExperience } from "./ClientFlowExperience";
import { ServiceFlowExperience } from "./ServiceFlowExperience";
import { cn } from "@/lib/cn";

export function FlowsPortal() {
  const [activeTab, setActiveTab] = useState<"client" | "service">("client");

  return (
    <div className="w-full">
      {/* Header / Intro */}
      <Section rhythm="tight">
        <Container width="wide">
          <div className="max-w-3xl">
            <Eyebrow>REZA AI Solutions — Interactive Consumer Portal</Eyebrow>
            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-foreground">
              ClientFlow & ServiceFlow Experience
            </h1>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
              Interactieve implementatie van de kernstromen uit <code className="text-gold font-mono text-sm">@reza-ai/solutions</code>.
              Volledig navigeerbaar met synthetische fixtures, expliciet toestemmingsbeheer, strikte non-medische veiligheidsgrenzen, conceptwerkbonnen en realtime audit-registratie.
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="mt-8 border-b border-divider">
            <div className="flex gap-2 sm:gap-6" role="tablist" aria-label="Kies een AI Solution Flow">
              <button
                type="button"
                role="tab"
                id="tab-clientflow"
                aria-controls="tabpanel-clientflow"
                aria-selected={activeTab === "client"}
                onClick={() => setActiveTab("client")}
                className={cn(
                  "relative pb-4 text-xs sm:text-sm font-medium uppercase tracking-[0.1em] transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold rounded-t",
                  activeTab === "client"
                    ? "text-foreground after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-gold"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                1. ClientFlow (Intake & Kennismaking)
              </button>

              <button
                type="button"
                role="tab"
                id="tab-serviceflow"
                aria-controls="tabpanel-serviceflow"
                aria-selected={activeTab === "service"}
                onClick={() => setActiveTab("service")}
                className={cn(
                  "relative pb-4 text-xs sm:text-sm font-medium uppercase tracking-[0.1em] transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold rounded-t",
                  activeTab === "service"
                    ? "text-foreground after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-gold"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                2. ServiceFlow (Serviceaanvragen & Werkbonnen)
              </button>
            </div>
          </div>
        </Container>
      </Section>

      {/* Content Panels */}
      <Section rhythm="tight" className="!pt-2">
        <Container width="wide">
          <div
            id="tabpanel-clientflow"
            role="tabpanel"
            aria-labelledby="tab-clientflow"
            hidden={activeTab !== "client"}
          >
            {activeTab === "client" && <ClientFlowExperience />}
          </div>

          <div
            id="tabpanel-serviceflow"
            role="tabpanel"
            aria-labelledby="tab-serviceflow"
            hidden={activeTab !== "service"}
          >
            {activeTab === "service" && <ServiceFlowExperience />}
          </div>
        </Container>
      </Section>
    </div>
  );
}
