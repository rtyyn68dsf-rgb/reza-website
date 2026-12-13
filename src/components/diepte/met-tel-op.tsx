import { TelOp } from "@/components/diepte/TelOp";

/** Vult `{count}` in een woordenboekzin met een oplopend getal; de rest van de zin blijft tekst. */
export function metTelOp(template: string, count: number, rest: Record<string, string | number> = {}) {
  const [voor, na = ""] = template.split("{count}");
  const vul = (deel: string) => Object.entries(rest).reduce((tekst, [sleutel, waarde]) => tekst.replaceAll(`{${sleutel}}`, String(waarde)), deel);
  return (
    <>
      {vul(voor)}
      <TelOp value={count} />
      {vul(na)}
    </>
  );
}
