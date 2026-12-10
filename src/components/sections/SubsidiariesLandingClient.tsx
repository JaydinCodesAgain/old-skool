"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  Check,
  HeartHandshake,
  Leaf,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Recycle,
  ShieldCheck,
  Truck,
  Wrench,
  X,
} from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { SERVICE_BRANDS, SUBSIDIARIES, type SubsidiaryId } from "@/data/subsidiaries";
import { SITE_CONFIG } from "@/data/site-config";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ServiceQuoteForm } from "@/components/forms/IntakeForms";
import {
  EDITORIAL_EASE,
  MaskedTextLines,
  ScrollParallaxMedia,
} from "@/components/motion/MotionPrimitives";

const PILLAR_TO_FORM_LABEL: Record<SubsidiaryId, string> = {
  greenery: "Old S Green (Greenery & Home Maintenance)",
  hopndrop: "Hop & Drop (Logistics & Moves)",
  garage: "Garage Cleaning (Old School GCWR)",
  waste: "Waste Cleaning & Recycling (GCWR)",
};

const PILLAR_TO_SERVICE_SLUG: Record<SubsidiaryId, string> = {
  greenery: "old-s-green",
  hopndrop: "hop-n-drop",
  garage: "gcwr",
  waste: "waste-recycling",
};

interface DivisionMeta {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  accent: string;
  accentSoft: string;
  quickTag: string;
  workflowTitle: string;
  workflowSteps: { num: string; title: string; detail: string }[];
  customers: string[];
  considerations: string[];
  whatsappText: string;
}

const DIVISION_META: Record<SubsidiaryId, DivisionMeta> = {
  greenery: {
    icon: Leaf,
    accent: "#006747",
    accentSoft: "#E6F2EE",
    quickTag: "Gardens · Tree Felling · Painting · Aluminium",
    workflowTitle: "How an Old S Green crew delivers",
    workflowSteps: [
      {
        num: "01",
        title: "Clear Scope & Schedule",
        detail:
          "Agree on once-off restoration or a dependable recurring garden & property plan before tools come off the bakkie.",
      },
      {
        num: "02",
        title: "Supervised Local Execution",
        detail:
          "Uniformed crews handle lawns, trees, irrigation, painting, gutters, or aluminium work under experienced site supervision.",
      },
      {
        num: "03",
        title: "Tidy Walk-Through Handover",
        detail:
          "Green clippings cleared, paths swept, and every maintenance item checked off with you before we leave.",
      },
    ],
    customers: [
      "Residential homeowners",
      "Estates & complexes",
      "Commercial properties",
      "Landlords & managing agents",
    ],
    considerations: [
      "Once-off clean-ups or scheduled recurring maintenance plans",
      "Supervised uniformed crews bringing required tools & equipment",
      "Covers Cape Town & surrounding Western Cape areas",
    ],
    whatsappText:
      "Hi Charles, I'd like a quote for Old S Green (Greenery & Home Maintenance).",
  },
  hopndrop: {
    icon: Truck,
    accent: "#C43B00",
    accentSoft: "#FFF1EA",
    quickTag: "Office Relocations · B2B Drops · Home Moves",
    workflowTitle: "How a HOP n Drop move runs",
    workflowSteps: [
      {
        num: "01",
        title: "Upfront Load & Route Quote",
        detail:
          "Share pickup, drop-off, and load size for honest, transparent pricing with zero last-minute surprises.",
      },
      {
        num: "02",
        title: "Protected Wrap & Transit",
        detail:
          "Careful blanket wrapping, balanced fleet loading, and real-time WhatsApp arrival updates along Cape Town routes.",
      },
      {
        num: "03",
        title: "Room-by-Room Placement",
        detail:
          "Workstations, stock, or household furniture unloaded cleanly where you need it — zero-breakage discipline.",
      },
    ],
    customers: [
      "SMEs & offices relocating",
      "Businesses needing local B2B drops",
      "Home & apartment movers",
      "Retail & furniture deliveries",
    ],
    considerations: [
      "Insured, punctual fleet execution with protective wrapping",
      "Transparent upfront pricing with WhatsApp scheduling updates",
      "Direct contact: hop&drop@old-school.co.za or 082 595 8175",
    ],
    whatsappText:
      "Hi Charles, I'd like a quote for HOP n Drop Logistics & Movers.",
  },
  garage: {
    icon: Wrench,
    accent: "#653819",
    accentSoft: "#F5EFEA",
    quickTag: "4-Zone Sort · Degreasing · Recovery",
    workflowTitle: "Our 4-Zone GCWR garage transformation",
    workflowSteps: [
      {
        num: "01",
        title: "Keep & Organise",
        detail:
          "We group tools, sports gear, and essentials cleanly so what stays is immediately accessible.",
      },
      {
        num: "02",
        title: "Refurbish & Donate",
        detail:
          "Usable appliances, timber, and furniture are diverted to charitable refurbishment instead of landfill.",
      },
      {
        num: "03",
        title: "Recycle & eWaste Split",
        detail:
          "Metals, cardboard, plastics, and old electronics are separated into responsible recycling streams.",
      },
      {
        num: "04",
        title: "Degrease & Spotless Handover",
        detail:
          "Floors degreased, cobwebs and walls washed down — leaving a usable garage ready for cars or workspace.",
      },
    ],
    customers: [
      "Homeowners reclaiming garage space",
      "Families preparing for moves or renovations",
      "Commercial storage units & workshops",
      "Landlords turning over properties",
    ],
    considerations: [
      "Systematic sorting into keep, donate/refurbish, recycle & dispose",
      "Usable appliances and furniture diverted to charitable refurbishment",
      "Includes floor degreasing, sweeping & spotless handover",
    ],
    whatsappText:
      "Hi Charles, I'd like a quote for Garage Cleaning (Old School GCWR).",
  },
  waste: {
    icon: Recycle,
    accent: "#006747",
    accentSoft: "#E6F2EE",
    quickTag: "Non-Building Rubble · eWaste · Plot Clearing",
    workflowTitle: "How GCWR site clearing works",
    workflowSteps: [
      {
        num: "01",
        title: "Fast Volume Assessment",
        detail:
          "Send a quick WhatsApp photo or site note for an honest load estimate and swift Cape Town dispatch.",
      },
      {
        num: "02",
        title: "Sorted Removal & eWaste Split",
        detail:
          "Crews load green waste, non-building rubble, and eWaste into separated streams rather than blind dumping.",
      },
      {
        num: "03",
        title: "Compliant Clean Sweep",
        detail:
          "Plots, yards, and light-industrial sites swept clear and handed over ready for immediate use.",
      },
    ],
    customers: [
      "Homeowners & plot owners",
      "Commercial & light-industrial sites",
      "Estates & property managers",
      "Offices clearing eWaste & clutter",
    ],
    considerations: [
      "Non-building rubble, green waste & yard clearing",
      "Responsible recycling stream separation and eWaste handling",
      "Fast turnaround with supervised, accountable teams",
    ],
    whatsappText:
      "Hi Charles, I'd like a quote for Waste Cleaning & Recycling (Old School GCWR).",
  },
};

export function SubsidiariesLandingClient({
  initialPillar = "greenery",
}: {
  initialPillar?: SubsidiaryId;
}) {
  const prefersReduced = useReducedMotion();
  const [activePillar, setActivePillar] = useState<SubsidiaryId>(initialPillar);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  useEffect(() => {
    setActivePillar(initialPillar);
    setSelectedServices([]);
  }, [initialPillar]);

  const selectDivision = (nextId: SubsidiaryId, source: string) => {
    if (nextId === activePillar) return;
    setActivePillar(nextId);
    setSelectedServices([]);
    const sub = SUBSIDIARIES.find((s) => s.id === nextId);
    if (sub) {
      trackEvent("subsidiary_click", {
        subsidiaryName: sub.shortName,
        sourceSection: source,
      });
    }
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("pillar", nextId);
      url.searchParams.delete("division");
      window.history.replaceState(null, "", url.toString());
    }
  };

  const toggleServiceSelection = (item: string) => {
    setSelectedServices((prev) =>
      prev.includes(item) ? prev.filter((s) => s !== item) : [...prev, item]
    );
  };

  const currentSubsidiary =
    SUBSIDIARIES.find((s) => s.id === activePillar) ?? SUBSIDIARIES[0];
  const meta = DIVISION_META[activePillar];

  const getWhatsAppHref = (baseText: string) => {
    const scopeSuffix =
      selectedServices.length > 0
        ? ` Specific services: ${selectedServices.join(", ")}.`
        : "";
    return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
      `${baseText}${scopeSuffix}`
    )}`;
  };

  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#1C1E21]">
      {/* 1. UNIFIED FULL-WIDTH PHOTOGRAPHIC HERO BANNER WITH SUBTLE PARALLAX */}
      <section
        aria-labelledby="services-hero-heading"
        className="relative isolate flex min-h-[420px] w-full items-end overflow-hidden border-b border-[#653819]/25 bg-[#1E1108] text-white sm:min-h-[470px] lg:min-h-[500px]"
      >
        <ScrollParallaxMedia
          strength={18}
          disableOnMobile
          className="absolute inset-0 z-0 h-full w-full"
        >
          <Image
            src={currentSubsidiary.image}
            alt={currentSubsidiary.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[64%_30%] transition-opacity duration-500"
          />
        </ScrollParallaxMedia>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#1A0F07]/95 via-[#1A0F07]/75 to-[#1A0F07]/28 md:bg-gradient-to-r md:from-[#1A0F07]/95 md:via-[#1A0F07]/74 md:via-55% md:to-[#1A0F07]/22"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-18">
          <div className="max-w-2xl">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#FFB085] uppercase"
            >
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#FE5000]" />
              <span>Cape Town Local Services</span>
            </motion.p>

            <h1
              id="services-hero-heading"
              className="mt-4 font-display text-4xl leading-[1.06] font-extrabold text-white sm:text-5xl lg:text-[3.4rem]"
            >
              <MaskedTextLines
                delayStart={0.08}
                lines={[
                  <span key="s1">Three service brands.</span>,
                  <span key="s2" className="text-[#FF8A4C]">
                    One Old School standard.
                  </span>,
                ]}
              />
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: EDITORIAL_EASE }}
              className="mt-4 max-w-xl text-base leading-relaxed text-[#F7F3EC]/90 sm:text-lg"
            >
              Choose garden and home maintenance, moving and delivery, or GCWR garage cleaning and waste recycling across Cape Town and the Western Cape.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34, ease: EDITORIAL_EASE }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <a
                href="#quote"
                className="btn-sheen btn-tactile inline-flex min-h-12 items-center gap-2 rounded-full bg-[#C43B00] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-black/25 transition-colors hover:bg-[#A63100]"
              >
                <span>Request a Free Quote</span>
                <ArrowDown className="h-4 w-4" strokeWidth={2.2} />
              </a>

              <a
                href={getWhatsAppHref(meta.whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_cta_click", {
                    sourcePage: `/subsidiaries#${activePillar}-hero`,
                  })
                }
                className="btn-tactile inline-flex min-h-12 items-center gap-2 rounded-full border border-white/40 bg-[#1A0F07]/45 px-5 py-3 text-sm font-bold text-white backdrop-blur-xs transition-colors hover:border-white hover:bg-white hover:text-[#1C1E21]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={2} />
                <span>WhatsApp Crew</span>
              </a>

              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="inline-flex min-h-11 items-center gap-2 px-2 text-sm font-bold text-[#F7F3EC] underline decoration-white/35 underline-offset-4 hover:text-[#FFB085]"
              >
                <Phone className="h-4 w-4 text-[#FE5000]" strokeWidth={2} />
                <span>{SITE_CONFIG.contact.phoneDisplay}</span>
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. IN-PAGE DIVISION SELECTOR (CLEAN, NON-STICKY — NEVER FIGHTS THE MAIN HEADER) */}
      <section
        aria-label="Choose an operating division"
        className="border-b border-[#E2DDD5] bg-white"
      >
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <p className="mb-4 text-sm font-semibold text-[#653819]">Choose one of our three service brands. GCWR has two service categories.</p>
          <div className="grid gap-4 lg:grid-cols-3">
            {SERVICE_BRANDS.map((brand) => (
              <div key={brand.name} role="group" aria-label={brand.name} className="rounded-2xl border border-[#E2DDD5] bg-[#FFFCF7] p-3">
                <h2 className="mb-3 px-1 text-sm font-bold text-[#653819]">{brand.name}</h2>
                <div className="grid gap-2">
                  {SUBSIDIARIES.filter((sub) => brand.ids.some((id) => id === sub.id)).map((sub) => {
                    const subMeta = DIVISION_META[sub.id];
                    const Icon = subMeta.icon;
                    const isActive = sub.id === activePillar;
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => selectDivision(sub.id, "services_tab_bar")}
                        className={`group flex w-full items-center gap-3.5 rounded-xl border px-4 py-3.5 text-left transition-all duration-200 cursor-pointer ${
                          isActive
                            ? "bg-[#2C180B] text-white border-[#2C180B] shadow-md"
                            : "border-[#E2DDD5] bg-[#F7F3EC]/65 text-[#1C1E21] hover:border-[#653819]/45 hover:bg-white"
                        }`}
                      >
                        <span
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white transition-transform duration-200 group-hover:scale-105"
                          style={{ backgroundColor: subMeta.accent }}
                        >
                          <Icon className="h-5 w-5" strokeWidth={2} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <span className="block font-display text-base font-bold">
                            {sub.shortName}
                          </span>
                          <span
                            className={`block text-xs ${
                              isActive ? "text-[#F7F3EC]/75" : "text-[#4B5563]"
                            }`}
                          >
                            {sub.badgeText}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ACTIVE DIVISION OVERVIEW + INTERACTIVE SCOPE BUILDER */}
      <section
        id="pillars"
        aria-labelledby="division-overview-heading"
        className="scroll-mt-28 py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePillar}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              className="space-y-8"
            >
              {/* Active Division Summary Card — Clean Copy + Prominent Brand Logo Showcase (No Duplicate Photo) */}
              <div className="grid grid-cols-1 gap-8 overflow-hidden rounded-3xl border border-[#E2DDD5] bg-white p-6 shadow-xs sm:p-9 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <span
                    className="inline-flex rounded-full px-3 py-1 text-[11px] font-bold tracking-[0.1em] text-white uppercase"
                    style={{ backgroundColor: meta.accent }}
                  >
                    {currentSubsidiary.badgeText}
                  </span>

                  <h2
                    id="division-overview-heading"
                    className="mt-3.5 font-display text-3xl leading-[1.08] font-extrabold text-[#1C1E21] sm:text-4xl"
                  >
                    {currentSubsidiary.name}
                  </h2>

                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
                    {currentSubsidiary.description}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {currentSubsidiary.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2 rounded-xl bg-[#F7F3EC] px-3.5 py-2.5 text-xs font-medium leading-snug text-[#1C1E21]"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0"
                          style={{ color: meta.accent }}
                          strokeWidth={2.6}
                        />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href="#quote"
                      style={{ backgroundColor: meta.accent }}
                      className="btn-tactile inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white shadow-xs hover:opacity-95"
                    >
                      <span>Quote {currentSubsidiary.shortName}</span>
                      <ArrowDown className="h-4 w-4" strokeWidth={2.2} />
                    </a>
                    <Link
                      href={`/services/${PILLAR_TO_SERVICE_SLUG[activePillar]}`}
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#E2DDD5] bg-[#F7F3EC] px-4 py-2 text-xs font-bold text-[#1C1E21] transition-colors hover:border-[#653819] hover:bg-white sm:text-sm"
                    >
                      <span>Full division page &amp; FAQs</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={2} />
                    </Link>
                    {currentSubsidiary.contactEmail && (
                      <a
                        href={`mailto:${currentSubsidiary.contactEmail}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#653819] hover:text-[#C43B00]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>{currentSubsidiary.contactEmail}</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Calm, Prominent Division Logo Panel */}
                <div className="lg:col-span-4">
                  <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E2DDD5] bg-[#F7F3EC]/80 px-6 py-10 text-center">
                    <BrandLogo
                      variant={currentSubsidiary.logoVariant}
                      className="h-24 w-auto max-w-[240px] sm:h-28"
                      imgClassName="h-24 w-auto max-w-[240px] sm:h-28"
                      priority
                    />
                    <span
                      aria-hidden="true"
                      className="mt-5 h-[2px] w-10 rounded-full"
                      style={{ backgroundColor: meta.accent }}
                    />
                    <p className="mt-3.5 font-display text-sm font-medium italic text-[#653819]">
                      &ldquo;{currentSubsidiary.tagline}&rdquo;
                    </p>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#4B5563]">
                      <MapPin className="h-3.5 w-3.5 text-[#C43B00]" />
                      <span>Cape Town &amp; Western Cape</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Interactive Scope Builder */}
              <div>
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E2DDD5] pb-4">
                  <div>
                    <p
                      className="text-xs font-bold tracking-[0.14em] uppercase"
                      style={{ color: meta.accent }}
                    >
                      Interactive Scope Builder
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-extrabold text-[#1C1E21] sm:text-3xl">
                      Select the services you need
                    </h3>
                    <p className="mt-1 text-sm text-[#4B5563]">
                      Tap items below to pre-fill your quote scope and WhatsApp
                      message automatically.
                    </p>
                  </div>

                  {selectedServices.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href="#quote"
                        style={{ backgroundColor: meta.accent }}
                        className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold text-white shadow-xs hover:opacity-95"
                      >
                        <span>Quote {selectedServices.length} Selected</span>
                        <ArrowDown className="h-3.5 w-3.5" strokeWidth={2.2} />
                      </a>
                      <button
                        type="button"
                        onClick={() => setSelectedServices([])}
                        className="inline-flex items-center gap-1 rounded-full border border-[#E2DDD5] bg-white px-3 py-1.5 text-xs font-bold text-[#653819] hover:border-[#C43B00] hover:text-[#C43B00] cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" strokeWidth={2.2} />
                        <span>Clear</span>
                      </button>
                    </div>
                  )}
                </div>

                <div
                  className={`mt-5 grid grid-cols-1 gap-5 ${
                    currentSubsidiary.services.length > 1 ? "md:grid-cols-2" : ""
                  }`}
                >
                  {currentSubsidiary.services.map((group, groupIdx) => (
                    <div
                      key={group.groupTitle ?? groupIdx}
                      className="rounded-2xl border border-[#E2DDD5] bg-white p-5 sm:p-6"
                    >
                      <div className="flex items-center justify-between gap-3 border-b border-[#E2DDD5] pb-3">
                        <h4
                          className="text-xs font-bold tracking-[0.14em] uppercase"
                          style={{ color: meta.accent }}
                        >
                          {group.groupTitle ?? "Included Services"}
                        </h4>
                        <span className="text-[11px] font-semibold text-[#4B5563]">
                          {group.items.length} services
                        </span>
                      </div>

                      <ul className="mt-4 space-y-2">
                        {group.items.map((item) => {
                          const isChecked = selectedServices.includes(item);
                          return (
                            <li key={item}>
                              <button
                                type="button"
                                aria-pressed={isChecked}
                                onClick={() => toggleServiceSelection(item)}
                                className={`flex w-full items-start gap-3 rounded-xl border px-3.5 py-3 text-left text-sm transition-colors duration-200 cursor-pointer ${
                                  isChecked
                                    ? "border-transparent font-semibold text-[#1C1E21]"
                                    : "border-[#E2DDD5]/80 bg-[#FDFBF7] text-[#1C1E21] hover:border-[#653819]/40 hover:bg-white"
                                }`}
                                style={
                                  isChecked
                                    ? {
                                        backgroundColor: meta.accentSoft,
                                        boxShadow: `inset 0 0 0 1.5px ${meta.accent}`,
                                      }
                                    : undefined
                                }
                              >
                                <span
                                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md"
                                  style={{
                                    backgroundColor: isChecked
                                      ? meta.accent
                                      : "rgba(101,56,25,0.08)",
                                    color: isChecked ? "#FFFFFF" : meta.accent,
                                  }}
                                >
                                  {isChecked ? (
                                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                                  ) : (
                                    <Plus className="h-3.5 w-3.5" strokeWidth={2.4} />
                                  )}
                                </span>
                                <span className="leading-snug">{item}</span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Execution Workflow + Ideal Customers / Considerations */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="rounded-2xl border border-[#E2DDD5] bg-white p-6 lg:col-span-7">
                  <p
                    className="text-xs font-bold tracking-[0.14em] uppercase"
                    style={{ color: meta.accent }}
                  >
                    How It Works
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#1C1E21]">
                    {meta.workflowTitle}
                  </h3>
                  <ol className="mt-5 space-y-3.5">
                    {meta.workflowSteps.map((step, stepIdx) => (
                      <motion.li
                        key={step.num}
                        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{
                          duration: 0.5,
                          delay: stepIdx * 0.08,
                          ease: EDITORIAL_EASE,
                        }}
                        className="group"
                      >
                        <div className="flex items-start gap-3.5 rounded-xl border border-[#E2DDD5]/80 bg-[#F7F3EC]/60 p-4 transition-[transform,border-color,background-color] duration-300 ease-out group-hover:-translate-y-0.5 group-hover:border-[#653819]/35 group-hover:bg-white">
                          <span
                            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-white tabular-nums"
                            style={{ backgroundColor: meta.accent }}
                          >
                            {step.num}
                          </span>
                          <div>
                            <h4 className="font-display text-base font-bold text-[#1C1E21]">
                              {step.title}
                            </h4>
                            <p className="mt-1 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                              {step.detail}
                            </p>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </ol>
                </div>

                <div className="space-y-5 lg:col-span-5">
                  <div className="rounded-2xl border border-[#E2DDD5] bg-white p-6">
                    <h3
                      className="text-xs font-bold tracking-[0.14em] uppercase"
                      style={{ color: meta.accent }}
                    >
                      Ideal Customers
                    </h3>
                    <ul className="mt-3.5 space-y-2 text-sm font-medium text-[#1C1E21]">
                      {meta.customers.map((customer) => (
                        <li key={customer} className="flex items-center gap-2.5">
                          <span
                            className="h-2 w-2 shrink-0 rounded-full"
                            style={{ backgroundColor: meta.accent }}
                          />
                          <span>{customer}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-[#E2DDD5] bg-white p-6">
                    <h3 className="text-xs font-bold tracking-[0.14em] text-[#653819] uppercase">
                      Good to Know
                    </h3>
                    <ul className="mt-3.5 space-y-2 text-sm leading-relaxed text-[#4B5563]">
                      {meta.considerations.map((note) => (
                        <li key={note} className="flex items-start gap-2">
                          <Check
                            className="mt-1 h-3.5 w-3.5 shrink-0"
                            style={{ color: meta.accent }}
                            strokeWidth={2.5}
                          />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 4. GROUP STANDARDS & R.E.A.C.H. IMPACT STRIP */}
      <section className="border-y border-[#E2DDD5] bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
              className="group"
            >
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E2DDD5] bg-[#F7F3EC] p-6 transition-[transform,box-shadow] duration-300 ease-out group-hover:-translate-y-1 group-hover:shadow-md sm:p-7">
                <div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#653819] text-white">
                    <ShieldCheck className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <h2 className="mt-4 font-display text-2xl font-bold text-[#1C1E21]">
                    Supervised Crews &amp; Straight Quotes
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    Uniformed local crews working under experienced supervisors,
                    with clear scope agreements before work begins and tidy
                    handovers on completion.
                  </p>
                </div>
                <p className="mt-4 text-xs font-bold tracking-[0.12em] text-[#653819] uppercase">
                  {SITE_CONFIG.contact.hours}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EDITORIAL_EASE }}
              className="group"
            >
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#006747]/25 bg-[#006747] p-6 text-white transition-[transform,box-shadow] duration-300 ease-out group-hover:-translate-y-1 group-hover:shadow-lg sm:p-7">
                <div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-[#FFD3BD]">
                    <HeartHandshake className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <h2 className="mt-4 font-display text-2xl font-bold text-white">
                    Local Work. Community Opportunity.
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#E6F2EE]/90">
                    Our local services support the aims of R.E.A.C.H.: practical skills, community opportunity and sustainable earning.
                  </p>
                </div>
                <div className="mt-4">
                  <Link
                    href="/reach"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#FFD3BD] underline underline-offset-4 hover:text-white"
                  >
                    <span>See how R.E.A.C.H. works</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2.2} />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. REQUEST A FREE QUOTE — CLEAN, FULL-WIDTH FORM CARD */}
      <section
        id="quote"
        aria-labelledby="quote-form-heading"
        className="scroll-mt-28 py-14 sm:py-18"
      >
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        >
          <div className="rounded-3xl border border-[#E2DDD5] bg-white p-6 shadow-xs sm:p-10 lg:p-12">
            <div className="border-b border-[#E2DDD5] pb-6">
              <p className="text-xs font-bold tracking-[0.14em] text-[#653819] uppercase">
                Free Estimate · 1 Business Day Response
              </p>
              <h2
                id="quote-form-heading"
                className="mt-1.5 font-display text-2xl font-extrabold text-[#1C1E21] sm:text-3xl"
              >
                Request a Free Quote
              </h2>

              {/* Clean Segmented Division Switcher */}
              <div className="mt-4 flex flex-wrap gap-2">
                {SUBSIDIARIES.map((sub) => {
                  const isActive = sub.id === activePillar;
                  return (
                    <button
                      key={`quote-tab-${sub.id}`}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => selectDivision(sub.id, "quote_form_tabs")}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                        isActive
                          ? "border-[#2C180B] bg-[#2C180B] text-white"
                          : "border-[#E2DDD5] bg-[#F7F3EC] text-[#4B5563] hover:border-[#653819]/40 hover:text-[#1C1E21]"
                      }`}
                    >
                      {sub.shortName}
                    </button>
                  );
                })}
              </div>

              {selectedServices.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-semibold text-[#653819]">
                    Selected:
                  </span>
                  {selectedServices.map((svc) => (
                    <button
                      key={svc}
                      type="button"
                      onClick={() => toggleServiceSelection(svc)}
                      className="inline-flex items-center gap-1 rounded-full border border-[#E2DDD5] bg-[#F7F3EC] px-2.5 py-0.5 text-[11px] font-medium text-[#1C1E21] hover:border-[#C43B00] cursor-pointer"
                    >
                      <span className="max-w-[180px] truncate">{svc}</span>
                      <X className="h-3 w-3 text-[#653819]" strokeWidth={2.2} />
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setSelectedServices([])}
                    className="ml-1 text-[11px] font-semibold text-[#653819] underline hover:text-[#C43B00] cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
              )}
            </div>

            <div className="mt-6">
              <ServiceQuoteForm
                key={activePillar}
                defaultSubsidiary={PILLAR_TO_FORM_LABEL[activePillar]}
                sourcePage={`/subsidiaries?pillar=${activePillar}`}
                selectedServices={selectedServices}
                accentColor={meta.accent}
                lockSubsidiary
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2DDD5] pt-4 text-xs text-[#4B5563]">
              <span>
                Prefer to call?{" "}
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="font-semibold text-[#1C1E21] underline decoration-[#653819]/35 underline-offset-4 hover:text-[#C43B00]"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </span>
              <span>{SITE_CONFIG.contact.hours}</span>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
