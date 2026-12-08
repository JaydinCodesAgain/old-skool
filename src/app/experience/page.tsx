import type { Metadata } from "next";
import { ExperienceClient } from "@/components/sections/ExperienceClient";

export const metadata: Metadata = {
  title: "Our Work in Cape Town | Client Proof & Community Collaborations",
  description:
    "Named South African SME clients advised by Charles Carstens—including Essence Hair & Beauty, Jonathan Baartman Engineering, and GEARMAXBFN—plus community training collaborations with RLabs, SOAR / SOAK, and R.E.A.C.H.",
  alternates: {
    canonical: "/experience",
  },
};

export default function ExperiencePage() {
  return <ExperienceClient />;
}
