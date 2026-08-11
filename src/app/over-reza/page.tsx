import type { Metadata } from "next";
import { PageStub } from "@/components/PageStub";

export const metadata: Metadata = {
  title: "Over REZA",
  description: "Het verhaal, de visie en de kernwaarden achter REZA Health & Performance.",
};

export default function OverReza() {
  return <PageStub label="Over REZA" titel="Over REZA" />;
}
