import React from "react";
import type { Metadata } from "next";
import { SubsidiariesLandingClient } from "@/components/sections/SubsidiariesLandingClient";
import { resolveSubsidiaryPillar } from "@/lib/validation";

export const metadata: Metadata = {
  title: "Local Services | Old School Greenery, Hop & Drop & GCWR",
  description:
    "Explore three Old School service brands in Cape Town: Greenery & Maintenance, Hop & Drop moving services, and GCWR garage cleaning and waste recycling.",
  alternates: {
    canonical: "/subsidiaries",
  },
};

export default async function SubsidiariesPage({
  searchParams,
}: {
  searchParams: Promise<{ pillar?: string | string[]; division?: string | string[] }>;
}) {
  const params = await searchParams;
  const initialPillar = resolveSubsidiaryPillar(params.pillar ?? params.division);

  return <SubsidiariesLandingClient initialPillar={initialPillar} />;
}
