import type { Metadata } from "next";
import { ItPartnershipsLandingClient } from "@/components/sections/ItPartnershipsLandingClient";

export const metadata: Metadata = {
  title: "Business Support, IT Solutions & Funding Introductions",
  description:
    "Practical SME IT systems, cloud & CRM workflows, business advisory, transparent South African lending partner introductions, and structured R.E.A.C.H. CSI partnerships.",
  alternates: {
    canonical: "/it-partnerships",
  },
};

export default function ItPartnershipsPage() {
  return <ItPartnershipsLandingClient />;
}
