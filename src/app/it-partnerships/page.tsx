import type { Metadata } from "next";
import { ItPartnershipsLandingClient } from "@/components/sections/ItPartnershipsLandingClient";

export const metadata: Metadata = {
  title: "IT Solutions, Flexible SME Funding & Corporate Partnerships",
  description:
    "Smart SME IT solutions, Business Funding with Breathing Room (5-day repayment cycles & flexible terms), and structured R.E.A.C.H. CSI / B-BBEE empowerment partnerships.",
};

export default function ItPartnershipsPage() {
  return <ItPartnershipsLandingClient />;
}
