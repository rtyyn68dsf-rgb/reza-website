import type { Metadata } from "next";
import { PageStub } from "@/components/PageStub";

export const metadata: Metadata = {
  title: "REZA Strength Log",
  description: "De REZA-app voor het loggen van krachttraining, sets, herhalingen en voortgang.",
};

export default function StrengthLog() {
  return <PageStub label="REZA Strength Log" titel="REZA Strength Log" />;
}
