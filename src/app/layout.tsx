import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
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
  icons: { icon: "/logos/main-logo.png" },
  title: {
    default:
      "Old School Business Development | Building Businesses. Developing People.",
    template: "%s | Old School Business Development",
  },
  description:
    "Old School business values. Modern execution. Real opportunities. Business development & consulting, the Old School Academy & R.E.A.C.H. programme, active operating subsidiaries (Old S Green, HOP n Drop, GCWR), IT solutions, and flexible SME funding in Cape Town.",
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
        url: "/images/greenery-team.jpg",
        alt: "Old School Business Development — Building businesses. Developing people.",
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
        "Practical business, trade, agriculture, logistics, cleaning operations, and IT training for local youth from Grade 10 upwards with paid on-the-job placement.",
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
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${plusJakarta.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#F8F5F0] text-[#1C1E21] antialiased selection:bg-[#FE5000] selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-[#2C180B] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:outline-2 focus:outline-[#FE5000]"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <Header />
          <main id="main-content" className="min-h-[calc(100svh-5rem)]">
            {children}
          </main>
          <Footer />
          <FloatingWhatsApp />
        </MotionProvider>
      </body>
    </html>
  );
}
