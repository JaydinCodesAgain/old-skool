import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  MapPin,
  Phone,
  Mail,
  ShieldAlert,
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  Users,
} from "lucide-react";
import { SUBSIDIARIES } from "@/data/subsidiaries";
import { SITE_CONFIG } from "@/data/site-config";
import { ServiceQuoteForm } from "@/components/forms/IntakeForms";
import { BrandLogo } from "@/components/ui/BrandLogo";

type Subsidiary = (typeof SUBSIDIARIES)[number];

export const SERVICE_SLUGS: Record<
  string,
  {
    id: Subsidiary["id"];
    routeSlug: string;
    formLabel: string;
    intendedFor: string[];
    exclusions: string[];
    faqs: { q: string; a: string }[];
  }
> = {
  "old-s-green": {
    id: "greenery",
    routeSlug: "old-s-green",
    formLabel: "Old S Green (Greenery & Home Maintenance)",
    intendedFor: [
      "Residential homeowners seeking once-off clean-ups or scheduled garden upkeep",
      "Estates, complexes, and body corporates needing dependable outdoor maintenance",
      "Commercial properties, offices, and landlords managing property turnarounds",
    ],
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
    intendedFor: [
      "SMEs and offices relocating workstations, equipment, or commercial stock",
      "Local businesses needing dependable scheduled B2B deliveries",
      "Families and individuals moving home or apartment across Cape Town",
    ],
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
    intendedFor: [
      "Homeowners reclaiming cluttered garages for parking or workspace",
      "Families preparing properties for renovation, sale, or relocation",
      "Landlords, workshops, and storage units needing deep clear-outs",
    ],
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
        a: "Recyclable materials are separated and routed responsibly, and usable items can be set aside for refurbishment and donation.",
      },
    ],
  },
  "waste-recycling": {
    id: "waste",
    routeSlug: "waste-recycling",
    formLabel: "Waste Cleaning & Recycling (GCWR)",
    intendedFor: [
      "Homeowners and plot owners clearing green waste and non-building rubble",
      "Commercial and light-industrial sites requiring tidy site handovers",
      "Offices and businesses disposing of electronic waste (eWaste) responsibly",
    ],
    exclusions: [
      "Hazardous medical, chemical, or radioactive waste",
      "Unpermitted dumping — all loads are routed to approved facilities",
    ],
    faqs: [
      {
        q: "Do you collect electronic waste (e-waste)?",
        a: "Yes. We sort and route e-waste, cardboard, plastics, scrap metal, and non-building site-clearing rubble.",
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
  const otherDivisions = Object.values(SERVICE_SLUGS)
    .filter((entry) => entry.routeSlug !== config.routeSlug)
    .map((entry) => ({
      slug: entry.routeSlug,
      subsidiary: SUBSIDIARIES.find((s) => s.id === entry.id)!,
    }))
    .filter((item) => Boolean(item.subsidiary));

  const divisionWhatsappHref = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    `Hi Charles, I'd like to request a quote for ${subsidiary.name}.`
  )}`;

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
          email: subsidiary.contactEmail || SITE_CONFIG.contact.email,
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
            name: "Services",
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
    <div className="min-h-screen bg-[#F8F5F0] pt-10 pb-20 text-[#1C1E21] sm:pt-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/subsidiaries"
            className="inline-flex min-h-10 items-center gap-2 text-xs font-bold tracking-[0.08em] text-[#653819] uppercase hover:text-[#C43B00]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>All Operating Divisions</span>
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#4B5563] border border-[#E2DDD5]">
            <MapPin className="h-3.5 w-3.5 text-[#C43B00]" />
            Cape Town &amp; Western Cape
          </span>
        </div>

        {/* Hero */}
        <section className="grid grid-cols-1 gap-8 rounded-3xl border border-[#E2DDD5] bg-white p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex rounded-xl border border-[#E2DDD5] bg-[#FDFBF7] px-3 py-1.5">
                <BrandLogo
                  variant={subsidiary.logoVariant}
                  className="h-11 w-auto"
                  imgClassName="h-11 w-auto"
                  priority
                />
              </div>
              <span
                className="inline-flex rounded-full px-3 py-1 text-[11px] font-bold tracking-[0.12em] text-white uppercase"
                style={{
                  backgroundColor:
                    subsidiary.accentColor === "#FE5000"
                      ? "#C43B00"
                      : subsidiary.accentColor,
                }}
              >
                {subsidiary.badgeText}
              </span>
            </div>

            <p className="mt-4 text-xs font-bold tracking-[0.14em] text-[#A63100] uppercase">
              {subsidiary.tagline}
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem]">
              {subsidiary.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
              {subsidiary.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#service-quote"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#C43B00] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#A63100]"
              >
                Request a Free Quote
              </a>
              <a
                href={divisionWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#006747] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#08543B]"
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

        {/* Scope, Included, Intended For & Exclusions */}
        <section className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-[#E2DDD5] bg-white p-6 lg:col-span-2 space-y-6">
            <div>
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

            <div className="border-t border-[#E2DDD5] pt-6">
              <h2 className="font-display text-xl font-bold flex items-center gap-2">
                <Users className="h-5 w-5 text-[#006747]" />
                <span>Who This Service Is For</span>
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[#374151]">
                {config.intendedFor.map((audience) => (
                  <li key={audience} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#006747]" />
                    <span>{audience}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E2DDD5] bg-white p-6 flex flex-col justify-between">
            <div>
              <h2 className="font-display text-xl font-bold flex items-center gap-2">
                <ShieldAlert className="h-5 w-5 text-[#C43B00]" />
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
            </div>

            <div className="mt-6 space-y-3">
              <div className="rounded-xl bg-[#E6F2EE] p-4 text-xs text-[#1C1E21]">
                <p className="font-bold text-[#006747]">Connected to R.E.A.C.H.</p>
                <p className="mt-1 leading-relaxed text-[#374151]">
                  Booking {subsidiary.shortName} delivers dependable local execution while creating
                  supervised practical experience for Cape Town youth in the Old School Academy.
                </p>
                <Link
                  href="/reach"
                  className="mt-2 inline-flex items-center gap-1 font-bold text-[#006747] underline underline-offset-4 hover:text-[#1C1E21]"
                >
                  <span>How R.E.A.C.H. works</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="rounded-xl bg-[#F8F5F0] p-4 text-xs text-[#4B5563] space-y-1.5">
                <p className="font-bold text-[#1C1E21]">Direct Contact &amp; Service Area</p>
                <p className="flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-[#C43B00]" />
                  <a href={SITE_CONFIG.contact.phoneHref} className="font-semibold text-[#1C1E21] hover:underline">
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </p>
                <p className="flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-[#C43B00]" />
                  <a
                    href={`mailto:${subsidiary.contactEmail ?? SITE_CONFIG.contact.email}`}
                    className="font-semibold text-[#1C1E21] hover:underline"
                  >
                    {subsidiary.contactEmail ?? SITE_CONFIG.contact.email}
                  </a>
                </p>
                <p>{SITE_CONFIG.contact.location}</p>
                <p>{SITE_CONFIG.contact.hours}</p>
              </div>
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
          className="mt-10 scroll-mt-28 rounded-3xl border border-[#E2DDD5] bg-white p-6 sm:p-10"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.14em] text-[#A63100] uppercase">
              Request a Quotation
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold sm:text-3xl">
              Book {subsidiary.shortName}
            </h2>
            <p className="mt-2 text-sm text-[#4B5563]">
              Share your Cape Town suburb, preferred date, and job scope. We respond within 1
              business day with a transparent, obligation-free quote.
            </p>
          </div>
          <div className="mt-6">
            <ServiceQuoteForm
              defaultSubsidiary={config.formLabel}
              lockSubsidiary
              accentColor={subsidiary.accentColor}
              sourcePage={`/services/${config.routeSlug}`}
            />
          </div>
        </section>

        {/* Explore Other Operating Divisions */}
        <section className="mt-10">
          <h2 className="font-display text-xl font-bold text-[#1C1E21]">
            Other Old School Operating Divisions
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {otherDivisions.map(({ slug, subsidiary: other }) => (
              <Link
                key={slug}
                href={`/services/${slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#E2DDD5] bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#653819]/40 hover:shadow-md"
              >
                <div>
                  <p className="text-[11px] font-bold tracking-[0.12em] text-[#653819] uppercase">
                    {other.badgeText}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#1C1E21] group-hover:text-[#C43B00]">
                    {other.shortName}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
                    {other.oneLiner}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#C43B00]">
                  <span>View division &amp; quote</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
