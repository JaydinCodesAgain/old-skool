import type { Metadata } from "next";
import { AcademyLandingClient } from "@/components/sections/AcademyLandingClient";

export const metadata: Metadata = {
  title: "Business Dev Academy (Grade 10+ Training)",
  description:
    "Hands-on business, agriculture, logistics, cleaning operations & IT training for Cape Town learners from Grade 10 upwards with supervised practical experience via R.E.A.C.H.",
  alternates: {
    canonical: "/academy",
  },
};

export default async function AcademyPage({
  searchParams,
}: {
  searchParams: Promise<{ track?: string }>;
}) {
  const params = await searchParams;
  return <AcademyLandingClient initialTrackParam={params.track} />;
}
