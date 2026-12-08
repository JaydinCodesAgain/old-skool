import type { Metadata } from "next";
import { ContactHubClient } from "@/components/sections/ContactHubClient";

export const metadata: Metadata = {
  title: "Contact & Enquiries Hub | Call or WhatsApp 082 595 8175",
  description:
    "Apply to the Old School Business Dev Academy (Grade 10+), request a quote from Old S Green, HOP n Drop, or GCWR, or schedule a business support, IT & funding call with Charles Carstens.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return <ContactHubClient />;
}
