import type { Metadata } from "next";
import { HomeShowcaseClient } from "@/components/sections/HomeShowcaseClient";

export const metadata: Metadata = {
  title: {
    absolute:
      "Old School Business Development | Building Businesses. Developing People.",
  },
  description:
    "Old School Business Development connects SME advisory, practical youth skills training through the Academy and R.E.A.C.H., active local subsidiaries (Old S Green, HOP n Drop, GCWR), IT solutions, and business funding introductions in Cape Town.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return <HomeShowcaseClient />;
}
