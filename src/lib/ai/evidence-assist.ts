/**
 * AI-laag-scheidingscontract — architectuurbesluit 15-08-2026, punt 1:
 * "AI blijft een afzonderlijke, verwisselbare intelligentielaag. We
 * willen later van AI-provider of model kunnen wisselen zonder onze
 * kern-datalaag opnieuw te moeten ontwerpen."
 *
 * Regels die deze module (en elke toekomstige uitbreiding erop) nooit
 * mag breken:
 *
 * 1. Geen enkel bestand hier importeert uit `src/lib/db/*` of
 *    `src/lib/actuality/adapters/*`. Een AI-provider raakt nooit
 *    rechtstreeks de database of de auditlog aan.
 * 2. Een provider levert uitsluitend een `EvidenceAssistSuggestion` —
 *    nooit een geldige transitie-aanroep, nooit een `HealthUpdateRecord`
 *    dat al klaarstaat om opgeslagen te worden. Een suggestie is altijd
 *    *input voor een mens*, nooit *output richting PUBLISHED*. Het hard
 *    contract uit state-machine.ts (geen transitie zonder de juiste
 *    permissie) geldt onverkort — een AI-suggestie heeft zelf geen
 *    enkele permissie, ongeacht hoe zeker hij overkomt.
 * 3. Meerdere providers implementeren dezelfde `EvidenceAssistProvider`-
 *    interface. Van provider/model wisselen is een kwestie van een
 *    andere klasse instantiëren op de plek waar een provider wordt
 *    gebruikt (nog niet gebeurd — deze module heeft momenteel geen
 *    enkele aanroeper, zie ACTUALITY-INFRASTRUCTURE-ARCHITECTUUR.md
 *    §13a), nooit een wijziging aan `types.ts`, `state-machine.ts` of
 *    het databaseschema.
 */
import type { EvidenceGrade, EvidenceSubcriteria } from "../actuality/types";

/** Alleen de velden die een AI-provider redelijkerwijs nodig heeft om te suggereren — nooit het volledige record (voorkomt dat een provider-implementatie per ongeluk op interne/nog-niet-gepubliceerde velden gaat vertrouwen die niet voor dit doel bedoeld zijn). */
export interface EvidenceAssistInput {
  sourceName: string;
  sourceUrl: string;
  sourcePublicationDate: string;
  topic: string;
  /** Ruwe brontekst/abstract, indien beschikbaar — de provider haalt zelf niets extra van internet op binnen deze aanroep. */
  rawExcerpt?: string;
}

/**
 * Alles hier is een voorstel, nooit een feit. Een reviewer beoordeelt,
 * wijzigt of verwerpt dit volledig via de normale UNDER_REVIEW ->
 * APPROVED-transitie (state-machine.ts) — dezelfde velden, dezelfde
 * validatie, dezelfde auditlog-verplichting als een volledig
 * handmatige beoordeling. Er is bewust geen "AI heeft dit al
 * goedgekeurd"-status in `RecordStatus`.
 */
export interface EvidenceAssistSuggestion {
  suggestedEvidenceClass?: EvidenceGrade;
  suggestedSubcriteria?: EvidenceSubcriteria;
  suggestedSummary?: string;
  /** 0-1, provider-eigen inschatting — nooit gebruikt om een reviewstap over te slaan, alleen om te sorteren/prioriteren in een toekomstige beheer-UI. */
  confidence?: number;
  providerName: string;
  modelName?: string;
  generatedAt: string;
}

export interface EvidenceAssistProvider {
  readonly providerName: string;
  suggest(input: EvidenceAssistInput): Promise<EvidenceAssistSuggestion>;
}

/**
 * Referentie-/testimplementatie: geen enkele externe aanroep, altijd
 * een lege suggestie. Bewijst dat de interface zonder een specifieke
 * AI-provider werkt (geen verborgen afhankelijkheid), en is de default
 * zolang er geen echte provider is aangesloten.
 */
export class NullEvidenceAssistProvider implements EvidenceAssistProvider {
  readonly providerName = "null";

  async suggest(input: EvidenceAssistInput): Promise<EvidenceAssistSuggestion> {
    void input; // referentie-implementatie: doet bewust niets met de input, zie class-comment.
    return { providerName: this.providerName, generatedAt: new Date().toISOString() };
  }
}

/**
 * Vaste tekstconventie voor wanneer een reviewer een AI-suggestie
 * (deels) overneemt: de `reason` op de statustransitie (state-
 * machine.ts, `TransitionContext.reason`) benoemt dat expliciet, zodat
 * het zichtbaar blijft in de auditlog zonder dat daar een aparte kolom
 * voor nodig is (pragmatische keuze — een eigen `aiAssisted`-kolom op
 * `audit_event` is een kleine, niet-brekende vervolgstap als dat ooit
 * apart doorzoekbaar moet zijn).
 */
export function describeAiAssistUsage(suggestion: Pick<EvidenceAssistSuggestion, "providerName" | "modelName">): string {
  const model = suggestion.modelName ? `${suggestion.providerName}/${suggestion.modelName}` : suggestion.providerName;
  return `AI-suggestie (${model}) door reviewer gecontroleerd en overgenomen.`;
}
