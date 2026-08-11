import type { Metadata } from "next";
import { PageStub } from "@/components/PageStub";

export const metadata: Metadata = {
  title: "Onderzoeken",
  description: "Training en voeding, onderbouwd door wetenschappelijk onderzoek.",
};

export default function Onderzoeken() {
  return <PageStub label="Onderzoeken" titel="Onderzoeken" />;
}
