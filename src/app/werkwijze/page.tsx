import type { Metadata } from "next";
import { PageStub } from "@/components/PageStub";

export const metadata: Metadata = {
  title: "Werkwijze",
  description: "Hoe REZA persoonlijke, gestructureerde en doelgerichte begeleiding vormgeeft.",
};

export default function Werkwijze() {
  return <PageStub label="Werkwijze" titel="Werkwijze" />;
}
