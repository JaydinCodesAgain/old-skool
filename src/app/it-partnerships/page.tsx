import type { Metadata } from "next";
import Link from "next/link";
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
  return (
    <>
      <div className="border-b border-[#653819]/15 bg-[#F7F3EC] px-5 py-3 text-center text-sm text-[#653819]">
        Looking for sales, strategy or business growth support?{" "}
        <Link href="/business-development" className="inline-block py-1 font-bold text-[#006747] underline underline-offset-4">Explore Business Development</Link>.
      </div>
      <ItPartnershipsLandingClient />
    </>
  );
}
