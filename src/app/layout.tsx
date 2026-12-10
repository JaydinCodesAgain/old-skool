import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { canIndexSite } from "@/lib/indexing";
import { SITE_CONFIG } from "@/data/site-config";
import { MotionProvider } from "@/components/motion/MotionPrimitives";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  robots: canIndexSite() ? { index: true, follow: true } : { index: false, follow: false },
  icons: { icon: "/logos/main-logo.png" },
  title: {
    default:
      "Old School Business Development | Building Businesses. Developing People.",
    template: "%s | Old School Business Development",
  },
  description:
    "Old School business values. Modern execution. Real opportunities. Business development & consulting, the Old School Academy & R.E.A.C.H. programme, active operating subsidiaries (Old School Greenery, Hop & Drop, GCWR), IT solutions, and flexible SME funding in Cape Town.",
  keywords: [
    "Old School Business Development",
    "Business Dev Academy Cape Town",
    "R.E.A.C.H. empowerment programme",
    "Grade 10 skills training South Africa",
    "Old School Greenery and Maintenance",
    "Hop and Drop logistics Cape Town",
    "Old School GCWR garage cleaning",
    "SME business funding Cape Town",
  ],
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.brandName,
    title:
      "Old School Business Development | Building Businesses. Developing People.",
    description:
      "An interconnected Cape Town business-development ecosystem spanning SME consulting, practical skills training, operating subsidiaries, IT solutions, and funding introductions.",
    images: [
      {
        url: "/logos/main-logo.png",
        alt: "Old School — A business development company",
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": `${SITE_CONFIG.url}/#academy`,
      name: "Old School Business Development & Academy",
      alternateName: "Old Business Dev Academy & R.E.A.C.H. Programme",
      url: SITE_CONFIG.url,
      description:
        "Practical skills development and learning pathways through the Old School Academy and R.E.A.C.H. programme.",
      telephone: "+27825958175",
      email: SITE_CONFIG.contact.email,
      founder: {
        "@type": "Person",
        name: SITE_CONFIG.contact.founderName,
      },
      areaServed: {
        "@type": "Place",
        name: "Cape Town, Western Cape, South Africa",
      },
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_CONFIG.url}/#business`,
      name: "Old School Business Development",
      url: SITE_CONFIG.url,
      telephone: "+27825958175",
      email: SITE_CONFIG.contact.email,
      slogan: SITE_CONFIG.tagline,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Cape Town",
        addressRegion: "Western Cape",
        addressCountry: "ZA",
      },
      department: [
        { "@type": "LocalBusiness", name: "Old School Greenery & Maintenance (Old S Green)" },
        { "@type": "LocalBusiness", name: "Hop & Drop Logistics & Movers" },
        { "@type": "LocalBusiness", name: "Old School GCWR (Garage Cleaning & Waste Recycling)" },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-ZA"
      suppressHydrationWarning
      className={`${fraunces.variable} ${plusJakarta.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className="min-h-screen bg-[#F8F5F0] text-ink antialiased selection:bg-brand-orange-cta selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-brand-brown-dark focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:outline-2 focus:outline-brand-orange"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <Header />
          <main id="main-content" tabIndex={-1} className="min-h-[calc(100svh-5rem)]">
            {children}
          </main>
          <Footer />
          <FloatingWhatsApp />
        </MotionProvider>
      </body>
    </html>
  );
}
