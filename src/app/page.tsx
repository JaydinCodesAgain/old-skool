import type { Metadata } from "next";
import { HomeShowcaseClient } from "@/components/sections/HomeShowcaseClient";

export const metadata: Metadata = {
  title: {
    absolute:
      "Old School Business Development | Building Businesses. Developing People.",
  },
  description:
    "Old School Business Development helps Cape Town entrepreneurs grow through practical business support, local services and the R.E.A.C.H. community development programme.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return <HomeShowcaseClient />;
}
