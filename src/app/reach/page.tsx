import type { Metadata } from "next";
import { ReachJourneyClient } from "@/components/sections/ReachJourneyClient";

export const metadata: Metadata = {
  title: "R.E.A.C.H. Programme — Recruit, Equip, Activate, Create, Hand Back",
  description:
    "Explore Old School’s R.E.A.C.H. community development model: recruit locally, equip with skills, activate through real work, create sustainable earning and hand value back.",
  alternates: {
    canonical: "/reach",
  },
};

export default function ReachPage() {
  return <ReachJourneyClient />;
}
