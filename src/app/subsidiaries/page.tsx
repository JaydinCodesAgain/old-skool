import React from "react";
import type { Metadata } from "next";
import { SubsidiariesLandingClient } from "@/components/sections/SubsidiariesLandingClient";
import { resolveSubsidiaryPillar } from "@/lib/validation";

export const metadata: Metadata = {
  title: "Services & Operating Divisions | Old S Green, HOP n Drop & GCWR",
  description:
    "Dependable Cape Town teams for garden & home maintenance (Old S Green), commercial & residential moving (HOP n Drop), and garage cleaning & waste recycling (GCWR) — supporting R.E.A.C.H. youth training on every job.",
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
