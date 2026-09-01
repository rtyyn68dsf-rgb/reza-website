"use client";

import React, { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { ClientFlowExperience } from "./ClientFlowExperience";
import { ServiceFlowExperience } from "./ServiceFlowExperience";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/config";

const solutions = [
  { name: "ClientFlow", status: "Prototype", nl: "Intake, toestemming en kennismaking", en: "Intake, consent and introductions" },
  { name: "ServiceFlow", status: "Prototype", nl: "Serviceaanvragen en conceptwerkbonnen", en: "Service requests and draft work orders" },
  { name: "DossierFlow", status: "Concept", nl: "Ontbrekende stukken en dossiercontrole", en: "Missing documents and file checks" },
  { name: "PropertyFlow", status: "Concept", nl: "Aanvragen, bezichtigingen en veilige dossieropbouw", en: "Enquiries, viewings and secure file collection" },
  { name: "SchedulerFlow", status: "Concept", nl: "Planning, wachtlijsten en herinneringen", en: "Scheduling, waiting lists and reminders" },
  { name: "SupportFlow", status: "Concept", nl: "Eerstelijnsvragen en complete overdracht", en: "First-line questions and complete handoff" },
  { name: "CommerceFlow", status: "Concept", nl: "Ordervragen, retouren en gecontroleerde uitzonderingen", en: "Order questions, returns and controlled exceptions" },
] as const;

export function FlowsPortal({ locale }: { locale: Locale }) {
  const [activeTab, setActiveTab] = useState<"client" | "service">("client");
  const isEnglish = locale === "en";

  function selectAdjacentTab(direction: 1 | -1) {
    const next = activeTab === "client" ? (direction === 1 ? "service" : "service") : "client";
    setActiveTab(next);
    requestAnimationFrame(() => document.getElementById(`tab-${next}flow`)?.focus());
  }

  return (
    <div className="w-full">
      {/* Header / Intro */}
      <Section rhythm="tight">
        <Container width="wide">
          <div className="max-w-3xl">
            <Eyebrow>REZA AI Solutions — {isEnglish ? "Interactive prototype portal" : "Interactief prototypeportaal"}</Eyebrow>
            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-foreground">
              {isEnglish ? "Explore all seven solutions" : "Ontdek alle zeven oplossingen"}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
              {isEnglish
                ? "The portfolio below distinguishes working prototypes from concepts. ClientFlow and ServiceFlow can be explored with synthetic data; no real booking, message or external action is performed."
                : "Onderstaand portfolio maakt onderscheid tussen werkende prototypes en concepten. ClientFlow en ServiceFlow zijn te verkennen met synthetische data; er vindt geen echte boeking, berichtverzending of externe actie plaats."}
            </p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-label={isEnglish ? "Seven REZA AI Solutions" : "Zeven REZA AI Solutions"}>
            {solutions.map((solution) => (
              <article key={solution.name} className="min-w-0 rounded-[var(--radius-surface)] border border-divider bg-surface p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-base font-medium text-foreground">{solution.name}</h2>
                  <span className={cn(
                    "rounded-full border px-2 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-wider",
                    solution.status === "Prototype" ? "border-gold/50 text-gold" : "border-divider text-muted-foreground"
                  )}>
                    {solution.status}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{isEnglish ? solution.en : solution.nl}</p>
              </article>
            ))}
          </div>

          {isEnglish && (
            <p className="mt-5 rounded-[var(--radius-surface)] border border-divider bg-surface p-4 text-sm text-muted-foreground">
              The interactive test controls below are currently available in Dutch. Product status and safety boundaries remain the same in both languages.
            </p>
          )}

          {/* Tab Navigation */}
          <div className="mt-8 border-b border-divider">
            <div className="flex flex-wrap gap-2 sm:gap-6" role="tablist" aria-label={isEnglish ? "Choose a prototype flow" : "Kies een prototypeflow"}>
              <button
                type="button"
                role="tab"
                id="tab-clientflow"
                aria-controls="tabpanel-clientflow"
                aria-selected={activeTab === "client"}
                tabIndex={activeTab === "client" ? 0 : -1}
                onClick={() => setActiveTab("client")}
                onKeyDown={(event) => {
                  if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                    event.preventDefault();
                    selectAdjacentTab(event.key === "ArrowRight" ? 1 : -1);
                  }
                }}
                className={cn(
                  "relative pb-4 text-xs sm:text-sm font-medium uppercase tracking-[0.1em] transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold rounded-t",
                  activeTab === "client"
                    ? "text-foreground after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-gold"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                1. ClientFlow ({isEnglish ? "Intake & introduction" : "Intake & kennismaking"})
              </button>

              <button
                type="button"
                role="tab"
                id="tab-serviceflow"
                aria-controls="tabpanel-serviceflow"
                aria-selected={activeTab === "service"}
                tabIndex={activeTab === "service" ? 0 : -1}
                onClick={() => setActiveTab("service")}
                onKeyDown={(event) => {
                  if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                    event.preventDefault();
                    selectAdjacentTab(event.key === "ArrowRight" ? 1 : -1);
                  }
                }}
                className={cn(
                  "relative pb-4 text-xs sm:text-sm font-medium uppercase tracking-[0.1em] transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold rounded-t",
                  activeTab === "service"
                    ? "text-foreground after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-gold"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                2. ServiceFlow ({isEnglish ? "Requests & work orders" : "Serviceaanvragen & werkbonnen"})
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
