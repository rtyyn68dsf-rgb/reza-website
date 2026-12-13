import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Folio, FolioRows } from "@/components/ui/Folio";
import { AppLoginScreen } from "./AppLoginScreen";

/*
 * Aankondiging van de REZA-app (4 september 2026, verzoek van Roberto),
 * redesign 14-10-2026: een statusfolio met alleen wat vaststaat (lanceerdatum,
 * platformen, status) en een geannoteerde vooruitblik op het inlogscherm. Er
 * staan geen storelinks in en geen appfuncties die nog niet vaststaan.
 */

/** Telefoonbehuizing, vlak getekend; geen schaduw of gloed. */
function PhoneShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[18rem]">
      <div className="rounded-[2.25rem] border border-rule-strong bg-raised p-2">
        <div className="flex min-h-[32rem] flex-col overflow-hidden rounded-[1.75rem] border border-rule bg-background px-4">
          <div aria-hidden="true" className="flex justify-center pt-3">
            <span className="h-1.5 w-16 rounded-full bg-raised" />
          </div>
          <div className="flex-1">{children}</div>
        </div>
      </div>
    </div>
  );
}

/*
 * In de kantlijn (vanaf 1024px, ruim 200px breed) staat het label boven de
 * waarde: naast elkaar brak de waarde per woord en stak een lang woord uit
 * (13-12-2026). Daaronder is het vel paginabreed en blijft het label links.
 */
const stacked = "lg:grid-cols-1 lg:gap-y-1";

export function AppStatusFolio({ t }: { t: Dictionary["appLaunch"] }) {
  return (
    <Folio title={t.folioTitle} status="pending" statusLabel={t.folioStatus} labelledBy="app-status">
      <FolioRows
        rows={[
          { label: t.dateLabel, value: t.dateValue, className: stacked },
          { label: t.platformLabel, value: t.platformValue, className: stacked },
          { label: t.statusLabel, value: t.statusValue, className: stacked },
        ]}
      />
      <p className="mt-4 text-small text-fg-muted">{t.disclaimer}</p>
    </Folio>
  );
}

export function AppPreview({ t }: { t: Dictionary["appLaunch"] }) {
  return (
    <figure>
      <div role="img" aria-label={t.previewCaption}>
        <PhoneShell>
          <AppLoginScreen t={t} />
        </PhoneShell>
      </div>
      <figcaption className="mx-auto mt-4 max-w-[18rem] text-center text-small text-fg-subtle">{t.previewCaption}</figcaption>
    </figure>
  );
}
