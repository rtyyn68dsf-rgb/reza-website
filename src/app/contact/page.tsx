import type { Metadata } from "next";
import { PageStub } from "@/components/PageStub";

export const metadata: Metadata = {
  title: "Contact",
  description: "Plan een persoonlijke kennismaking met REZA Health & Performance.",
};

export default function Contact() {
  return <PageStub label="Contact" titel="Contact / kennismaking" />;
}
