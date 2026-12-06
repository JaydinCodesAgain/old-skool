import type { Metadata } from "next";
import { ContactHubClient } from "@/components/sections/ContactHubClient";

export const metadata: Metadata = {
  title: "Contact & Enquiries Hub | Call or WhatsApp 082 595 8175",
  description:
    "Apply to the Old School Business Dev Academy (Std 8 / Grade 10+), request a quote from Old S Green, Hop & Drop, or GCWR, or schedule an IT & flexible funding partnership call with Charles Carstens.",
};

export default function ContactPage() {
  return <ContactHubClient />;
}
