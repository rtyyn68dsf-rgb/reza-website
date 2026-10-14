import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Button } from "@/components/ui/Button";
import { Chapter } from "@/components/ui/Chapter";
import { FormatPair } from "@/components/home/Format";
import { PillarSystem } from "@/components/system/PillarSystem";
import { MethodSteps } from "@/components/system/MethodSteps";

/**
 * Hoofdstuk 4 — de vorm (1:1 en 1:2) — en hoofdstuk 5 — hoe het werkt:
 * vijf pijlers die samenkomen in één plan, en zes stappen waarvan de
 * laatste twee blijven doorlopen. Elk met één link naar de verdieping.
 */
export function FormatChapter({ dictionary }: { dictionary: Dictionary }) {
  const { vorm } = dictionary.home;
  return (
    <Chapter aria-labelledby="vorm">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <div>
          <p className="label">{vorm.eyebrow}</p>
          <h2 id="vorm" className="mt-3 max-w-[14ch]">
            {vorm.title}
          </h2>
          <p className="mt-5 measure text-fg-muted">{vorm.lead}</p>
        </div>
        <FormatPair items={vorm.items} />
      </div>
    </Chapter>
  );
}

export function HowItWorks({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { pillars, method } = dictionary.home;
  const { werkwijze } = dictionary;
  return (
    <Chapter ruled aria-labelledby="pijlers">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <p className="label">{pillars.eyebrow}</p>
          <h2 id="pijlers" className="mt-3 max-w-[16ch]">
            {dictionary.begeleiding.title}
          </h2>
          <p className="mt-5 measure text-fg-muted">{pillars.lead}</p>
          <Button href={`/${locale}/begeleiding`} variant="text" arrow className="mt-5">
            {pillars.linkLabel}
          </Button>
        </div>
        <div className="self-center">
          <PillarSystem
            size="lg"
            label={pillars.eyebrow}
            pillars={pillars.items.map((item) => item.title)}
            planLabel={dictionary.home.folio.planLabel}
          />
          <dl className="mt-8 grid gap-4 border-t border-rule pt-6 text-small sm:grid-cols-2">
            {pillars.items.map((item) => (
              <div key={item.title}>
                <dt className="font-semibold text-fg">{item.title}</dt>
                <dd className="mt-1 text-fg-muted">{item.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mt-[calc(var(--chapter-y)*0.8)] grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-20">
        <div>
          <p className="label">{method.eyebrow}</p>
          <h2 id="werkwijze-kort" className="mt-3 max-w-[14ch]">
            {method.title}
          </h2>
          <p className="mt-5 measure text-fg-muted">{method.lead}</p>
          <Button href={`/${locale}/werkwijze`} variant="text" arrow className="mt-5">
            {method.ctaLabel}
          </Button>
        </div>
        <MethodSteps steps={method.steps} onceLabel={werkwijze.onceLabel} loopLabel={werkwijze.loopLabel} />
      </div>
    </Chapter>
  );
}
