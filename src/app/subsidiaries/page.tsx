import React, { Suspense } from "react";
import type { Metadata } from "next";
import { SubsidiariesLandingClient } from "@/components/sections/SubsidiariesLandingClient";

export const metadata: Metadata = {
  title: "Subsidiaries & Operational Services | Old S Green, Hop & Drop & GCWR",
  description:
    "Dependable Cape Town teams for garden & home maintenance (Old S Green), commercial & residential moving (Hop & Drop), and garage cleaning & waste recycling (GCWR) — funding R.E.A.C.H. youth training on every job.",
};

export default function SubsidiariesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F8F5F0]" />}>
      <SubsidiariesLandingClient />
    </Suspense>
  );
}
