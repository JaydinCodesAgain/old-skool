import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, MapPin, Phone, ShieldAlert, ArrowLeft, MessageCircle } from "lucide-react";
import { SUBSIDIARIES } from "@/data/subsidiaries";

type Subsidiary = (typeof SUBSIDIARIES)[number];
import { SITE_CONFIG } from "@/data/site-config";
import { ServiceQuoteForm } from "@/components/forms/IntakeForms";

export const SERVICE_SLUGS: Record<
  string,
  {
    id: Subsidiary["id"];
    routeSlug: string;
    formLabel: string;
    exclusions: string[];
    faqs: { q: string; a: string }[];
  }
> = {
  "old-s-green": {
    id: "greenery",
    routeSlug: "old-s-green",
    formLabel: "Old S Green (Greenery & Home Maintenance)",
    exclusions: [
      "Structural building alterations requiring municipal engineering sign-off",
      "High-voltage electrical DB board work (referred to certified electricians)",
    ],
    faqs: [
      {
        q: "Do you offer once-off garden clean-ups as well as monthly maintenance?",
        a: "Yes. We handle both once-off overgrown garden restorations and scheduled weekly, bi-weekly, or monthly maintenance.",
      },
      {
        q: "Which areas in Cape Town do you cover?",
        a: "Our crews operate across Cape Town and surrounding Western Cape suburbs. Share your suburb in the quote form for confirmation.",
      },
    ],
  },
  "hop-n-drop": {
    id: "hopndrop",
    routeSlug: "hop-n-drop",
    formLabel: "Hop & Drop (Logistics & Moves)",
    exclusions: [
      "Hazardous chemicals, flammable liquids, or illegal goods",
      "Cross-border international freight outside South Africa",
    ],
    faqs: [
      {
        q: "Can you handle office relocations outside normal trading hours?",
        a: "Yes. We schedule after-hours and weekend commercial moves so your business avoids trading downtime.",
      },
      {
        q: "Do you provide packing and loading crews?",
        a: "Yes. Every Hop & Drop move includes trained, supervised loaders and careful item handling.",
      },
    ],
  },
  gcwr: {
    id: "garage",
    routeSlug: "gcwr",
    formLabel: "Garage Cleaning (Old School GCWR)",
    exclusions: [
      "Asbestos, medical waste, or hazardous industrial chemical disposal",
      "Structural demolition of load-bearing garage walls",
    ],
    faqs: [
      {
        q: "Do I need to sort items before your team arrives?",
        a: "No. Our crew helps sort items with you into keep, donate, recycle, and dispose categories.",
      },
      {
        q: "What happens to usable items or recyclables?",
        a: "Recyclable materials are separated and routed responsibly, and usable items can be set aside for donation.",
      },
    ],
  },
  "waste-recycling": {
    id: "waste",
    routeSlug: "waste-recycling",
    formLabel: "Waste Cleaning & Recycling (GCWR)",
    exclusions: [
      "Hazardous medical, chemical, or radioactive waste",
      "Unpermitted dumping — all loads are routed to approved facilities",
    ],
    faqs: [
      {
        q: "Do you collect electronic waste (e-waste)?",
        a: "Yes. We sort and route e-waste, cardboard, plastics, scrap metal, and general site-clearing rubble.",
      },
      {
        q: "Can you clear commercial yards or renovation sites?",
        a: "Yes. We handle both residential clear-outs and commercial/contractor site clearing across Cape Town.",
      },
    ],
  },
};

export function ServiceDetailView({
  subsidiary,
  config,
}: {
  subsidiary: Subsidiary;
  config: (typeof SERVICE_SLUGS)[string];
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: subsidiary.name,
        description: subsidiary.description,
        provider: {
          "@type": "LocalBusiness",
          name: SITE_CONFIG.brandName,
          telephone: "+27825958175",
          email: SITE_CONFIG.contact.email,
        },
        areaServed: {
          "@type": "Place",
          name: "Cape Town, Western Cape, South Africa",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "Subsidiaries",
            item: `${SITE_CONFIG.url}/subsidiaries`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: subsidiary.name,
            item: `${SITE_CONFIG.url}/services/${config.routeSlug}`,
          },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#F8F5F0] pt-24 pb-20 text-[#1C1E21]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <Link
            href="/subsidiaries"
            className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.08em] text-[#653819] uppercase hover:text-[#FE5000]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>All Subsidiaries &amp; Services</span>
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#4B5563] border border-[#E2DDD5]">
            <MapPin className="h-3.5 w-3.5 text-[#FE5000]" />
            Cape Town &amp; Western Cape
          </span>
        </div>

        {/* Hero */}
        <section className="grid grid-cols-1 gap-8 rounded-3xl border border-[#E2DDD5] bg-white p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.14em] text-[#FE5000] uppercase">
              {subsidiary.tagline}
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {subsidiary.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
              {subsidiary.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#service-quote"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#FE5000] px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#DC4400]"
              >
                Request a Free Quote
              </a>
              <a
                href={SITE_CONFIG.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#006747] px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:opacity-95"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Crew</span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E2DDD5]">
              <Image
                src={subsidiary.image}
                alt={subsidiary.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
                priority
              />
            </div>
          </div>
        </section>

        {/* Scope, Included & Exclusions */}
        <section className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-[#E2DDD5] bg-white p-6 lg:col-span-2">
            <h2 className="font-display text-2xl font-bold">
              Services Offered &amp; What&apos;s Included
            </h2>
            <p className="mt-2 text-sm text-[#4B5563]">{subsidiary.oneLiner}</p>
            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {subsidiary.services.flatMap((group) => group.items).map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl bg-[#F8F5F0] p-3 text-sm text-[#1C1E21]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#006747]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E2DDD5] bg-white p-6">
            <h2 className="font-display text-xl font-bold flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-[#FE5000]" />
              <span>Scope Exclusions</span>
            </h2>
            <p className="mt-2 text-xs text-[#4B5563]">
              To keep quotes transparent and safe, the following are outside standard scope:
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4B5563]">
              {config.exclusions.map((ex) => (
                <li key={ex} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#653819]" />
                  <span>{ex}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-xl bg-[#F8F5F0] p-4 text-xs text-[#4B5563]">
              <p className="font-bold text-[#1C1E21]">Direct Contact</p>
              <p className="mt-1 flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-[#FE5000]" />
                <a href={SITE_CONFIG.contact.phoneHref} className="hover:underline">
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </p>
              <p className="mt-1">{SITE_CONFIG.contact.hours}</p>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="mt-10 rounded-2xl border border-[#E2DDD5] bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold">Frequently Asked Questions</h2>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {config.faqs.map((faq) => (
              <div key={faq.q} className="rounded-xl bg-[#F8F5F0] p-4">
                <h3 className="text-sm font-bold text-[#1C1E21]">{faq.q}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Quote Form */}
        <section
          id="service-quote"
          className="mt-10 rounded-3xl border border-[#E2DDD5] bg-white p-6 sm:p-10"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.14em] text-[#FE5000] uppercase">
              Request a Quotation
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold sm:text-3xl">
              Book {subsidiary.shortName}
            </h2>
            <p className="mt-2 text-sm text-[#4B5563]">
              Share your suburb, preferred date, and job scope. Every job directly funds R.E.A.C.H.
              youth training in Cape Town.
            </p>
          </div>
          <div className="mt-6">
            <ServiceQuoteForm
              defaultSubsidiary={config.formLabel}
              lockSubsidiary
              sourcePage={`/services/${config.routeSlug}`}
            />
          </div>
        </section>
      </div>
    </main>
  );
}
