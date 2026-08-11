import type { Metadata } from "next";
import { PageStub } from "@/components/PageStub";

export const metadata: Metadata = {
  title: "Begeleiding & Diensten",
  description:
    "Personal Training 1-op-1 en 1-op-2, voedingsbegeleiding, mentale coaching en prestatie & herstel.",
};

export default function Begeleiding() {
  return <PageStub label="Begeleiding & Diensten" titel="Begeleiding & Diensten" />;
}
