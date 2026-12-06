import type { Metadata } from "next";
import { AcademyLandingClient } from "@/components/sections/AcademyLandingClient";

export const metadata: Metadata = {
  title: "Business Dev Academy (Std 8 / Grade 10+ Training)",
  description:
    "Hands-on business, agriculture, logistics, cleaning operations & IT training for Cape Town learners from Std 8 / Grade 10 upwards with paid on-the-job placement via R.E.A.C.H.",
};

export default function AcademyPage() {
  return <AcademyLandingClient />;
}
