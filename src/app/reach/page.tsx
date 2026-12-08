import type { Metadata } from "next";
import { ReachJourneyClient } from "@/components/sections/ReachJourneyClient";

export const metadata: Metadata = {
  title: "R.E.A.C.H. Programme — Recruit, Equip, Activate, Create, Hand Back",
  description:
    "Explore the R.E.A.C.H. journey by Old School Business Development: recruiting local Cape Town talent from Grade 10+, equipping them with practical skills, activating them in real subsidiaries, creating sustainable earning, and handing value back.",
  alternates: {
    canonical: "/reach",
  },
};

export default function ReachPage() {
  return <ReachJourneyClient />;
}
