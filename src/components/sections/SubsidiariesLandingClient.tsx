"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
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
import {
  SERVICE_SCOPE_EXAMPLES,
  SUBSIDIARIES,
  type SubsidiaryId,
} from "@/data/subsidiaries";
import { SITE_CONFIG } from "@/data/site-config";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ServiceQuoteForm } from "@/components/forms/IntakeForms";
import {
  EDITORIAL_EASE,
  POP_SPRING,
  PopUpItem,
  SPRING_PHYSICS,
  ScrollPhaseSection,
} from "@/components/motion/MotionPrimitives";

const PILLAR_TO_FORM_LABEL: Record<SubsidiaryId, string> = {
  greenery: "Old S Green (Greenery & Home Maintenance)",
  hopndrop: "Hop & Drop (Logistics & Moves)",
  garage: "Garage Cleaning (Old School GCWR)",
  waste: "Waste Cleaning & Recycling (GCWR)",
};

interface DivisionTheme {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  heroGradient: string;
  heroGlow: string;
  pageCanvas: string;
  accent: string;
  accentDark: string;
  accentSoft: string;
  highlightText: string;
  headlineLine1: string;
  headlineLine2Italic: string;
  eyebrow: string;
  quickTag: string;
  proofJobId: string;
  workflowTitle: string;
  workflowSteps: { num: string; title: string; detail: string }[];
  customers: string[];
  considerations: string[];
  whatsappText: string;
}

const DIVISION_THEMES: Record<SubsidiaryId, DivisionTheme> = {
  greenery: {
    icon: Leaf,
    heroGradient: "linear-gradient(135deg, #00583C 0%, #00422D 54%, #06281C 100%)",
    heroGlow:
      "radial-gradient(circle, rgba(242,140,24,0.22) 0%, rgba(242,140,24,0) 70%)",
    pageCanvas: "#F3F7F4",
    accent: "#006747",
    accentDark: "#06281C",
    accentSoft: "#E6F2EE",
    highlightText: "#BCE6D3",
    headlineLine1: "Nature’s balance,",
    headlineLine2Italic: "crafted with year-round care.",
    eyebrow: "Old S Green · Greenery & Property Care",
    quickTag: "Gardens · Tree Felling · Painting · Aluminium",
    proofJobId: "scope-greenery",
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
    heroGradient: "linear-gradient(135deg, #194456 0%, #123240 54%, #0A1E28 100%)",
    heroGlow:
      "radial-gradient(circle, rgba(254,80,0,0.26) 0%, rgba(254,80,0,0) 70%)",
    pageCanvas: "#F6F5F2",
    accent: "#FE5000",
    accentDark: "#102C39",
    accentSoft: "#FFF1EA",
    highlightText: "#FFD166",
    headlineLine1: "Moving made easy,",
    headlineLine2Italic: "fast, friendly & insured.",
    eyebrow: "HOP n Drop · Logistics & Commercial Moves",
    quickTag: "Office Relocations · B2B Drops · Home Moves",
    proofJobId: "scope-hopndrop",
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
    heroGradient: "linear-gradient(135deg, #5A3015 0%, #3A1E0C 54%, #1D0F06 100%)",
    heroGlow:
      "radial-gradient(circle, rgba(254,80,0,0.22) 0%, rgba(254,80,0,0) 70%)",
    pageCanvas: "#F7F3EC",
    accent: "#653819",
    accentDark: "#241308",
    accentSoft: "#F5EFEA",
    highlightText: "#FFB88C",
    headlineLine1: "Reclaim your garage.",
    headlineLine2Italic: "Reuse, Refurbish, Repurpose.",
    eyebrow: "Old School GCWR · Garage Clear-Outs & Deep Cleaning",
    quickTag: "4-Zone Sort · Degreasing · Recovery",
    proofJobId: "scope-gcwr",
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
    heroGradient: "linear-gradient(135deg, #09684B 0%, #064B36 54%, #042D21 100%)",
    heroGlow:
      "radial-gradient(circle, rgba(254,80,0,0.2) 0%, rgba(254,80,0,0) 70%)",
    pageCanvas: "#F2F7F5",
    accent: "#0A875F",
    accentDark: "#042D21",
    accentSoft: "#E6F2EE",
    highlightText: "#A8F0D4",
    headlineLine1: "Spotless sites.",
    headlineLine2Italic: "Zero-shortcut recycling.",
    eyebrow: "Old School GCWR · Waste, eWaste & Site Clearing",
    quickTag: "Non-Building Rubble · eWaste · Plot Clearing",
    proofJobId: "scope-gcwr",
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

export function SubsidiariesLandingClient() {
  const searchParams = useSearchParams();
  const prefersReduced = useReducedMotion();
  const [activePillar, setActivePillar] = useState<SubsidiaryId>("greenery");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pillarParam = searchParams.get("pillar") as SubsidiaryId | null;
    if (
      pillarParam &&
      ["greenery", "hopndrop", "garage", "waste"].includes(pillarParam)
    ) {
      setActivePillar(pillarParam);
      setSelectedServices([]);
    }
  }, [searchParams]);

  useEffect(() => {
    if (!dropdownOpen) return;
    const handleOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [dropdownOpen]);

  const selectDivision = (nextId: SubsidiaryId, source: string) => {
    setDropdownOpen(false);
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
  const theme = DIVISION_THEMES[activePillar];
  const ActiveIcon = theme.icon;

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
    <div
      className="min-h-screen text-[#1C1E21] transition-colors duration-700"
      style={{ backgroundColor: theme.pageCanvas }}
    >
      {/* 1. DEDICATED DIVISION BRAND HEADER — EACH SERVICE HAS ITS OWN STICKY MASTHEAD + SWITCHER DROPDOWN */}
      <div
        className="sticky top-[80px] z-40 border-b border-white/15 text-white shadow-[0_10px_28px_-14px_rgba(0,0,0,0.45)] backdrop-blur-md transition-colors duration-500 lg:top-[86px]"
        style={{ backgroundColor: `${theme.accentDark}F2` }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
          {/* Left: Active Division Identity + Switcher Dropdown */}
          <div className="flex items-center gap-3">
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                aria-expanded={dropdownOpen}
                aria-haspopup="listbox"
                onClick={() => setDropdownOpen((o) => !o)}
                className="group inline-flex min-h-11 items-center gap-2.5 rounded-2xl border border-white/20 bg-white/10 px-3 py-1.5 text-left transition-all hover:border-white/45 hover:bg-white/18 cursor-pointer sm:gap-3 sm:px-3.5"
              >
                <span className="flex h-9 w-auto shrink-0 items-center rounded-lg bg-white px-2 py-1 shadow-xs">
                  <BrandLogo
                    variant={currentSubsidiary.logoVariant}
                    className="h-7 w-auto"
                    imgClassName="h-7 w-auto"
                    priority
                  />
                </span>

                <div className="min-w-0 pr-0.5">
                  <span className="block whitespace-nowrap text-[9px] font-bold tracking-[0.14em] text-white/65 uppercase">
                    Switch Division
                  </span>
                  <span className="flex items-center gap-1.5 font-display text-sm font-bold text-white sm:text-base">
                    <span className="truncate">{currentSubsidiary.shortName}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-white/80 transition-transform duration-200 ${
                        dropdownOpen ? "rotate-180" : ""
                      }`}
                      strokeWidth={2.4}
                    />
                  </span>
                </div>
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={SPRING_PHYSICS}
                    role="listbox"
                    aria-label="Select an Old School Service Division"
                    className="absolute left-0 mt-2.5 w-[min(92vw,390px)] overflow-hidden rounded-3xl border border-[#653819]/15 bg-white p-2 text-[#1C1E21] shadow-[0_24px_60px_-15px_rgba(14,10,6,0.45)]"
                  >
                    <div className="flex items-center justify-between px-3 py-2">
                      <span className="text-[10px] font-bold tracking-[0.16em] text-[#653819] uppercase">
                        Choose a Service Division
                      </span>
                      <span className="text-[10px] font-semibold text-[#4B5563]">
                        4 Cape Town Crews
                      </span>
                    </div>

                    <div className="space-y-1">
                      {SUBSIDIARIES.map((sub) => {
                        const subTheme = DIVISION_THEMES[sub.id];
                        const Icon = subTheme.icon;
                        const isActive = sub.id === activePillar;
                        return (
                          <button
                            key={sub.id}
                            type="button"
                            role="option"
                            aria-selected={isActive}
                            onClick={() =>
                              selectDivision(sub.id, "subsidiaries_header_dropdown")
                            }
                            className={`flex w-full items-center justify-between gap-3 rounded-2xl p-3 text-left transition-all cursor-pointer ${
                              isActive
                                ? "bg-[#F7F3EC] ring-1 ring-black/8"
                                : "hover:bg-[#F7F3EC]/70"
                            }`}
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <span
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-xs"
                                style={{ backgroundColor: subTheme.accent }}
                              >
                                <Icon className="h-5 w-5" strokeWidth={2} />
                              </span>
                              <div className="min-w-0">
                                <span className="block truncate font-display text-sm font-bold text-[#1C1E21]">
                                  {sub.shortName}
                                </span>
                                <span className="block truncate text-xs text-[#4B5563]">
                                  {sub.badgeText}
                                </span>
                              </div>
                            </div>

                            {isActive ? (
                              <span
                                className="inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold text-white uppercase"
                                style={{ backgroundColor: subTheme.accent }}
                              >
                                <Check className="h-3 w-3" strokeWidth={3} />
                                <span>Active</span>
                              </span>
                            ) : (
                              <ArrowRight
                                className="h-4 w-4 shrink-0 text-[#653819]/40"
                                strokeWidth={2}
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="hidden items-center gap-2 border-l border-white/15 pl-4 xl:flex">
              <ActiveIcon className="h-4 w-4" strokeWidth={2} />
              <span className="text-xs font-medium text-white/80">
                {currentSubsidiary.badgeText}
              </span>
            </div>
          </div>

          <nav
            aria-label={`${currentSubsidiary.shortName} page sections`}
            className="hidden items-center gap-5 text-xs font-semibold text-white/80 lg:flex"
          >
            <a href="#pillars" className="transition-colors hover:text-white">
              Services
            </a>
            <a href="#workflow" className="transition-colors hover:text-white">
              How It Works
            </a>
            <a href="#proof" className="transition-colors hover:text-white">
              Cape Town Scope
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            {selectedServices.length > 0 && (
              <span
                className="hidden rounded-full px-3 py-1 text-xs font-bold text-white sm:inline-flex"
                style={{ backgroundColor: theme.accent }}
              >
                {selectedServices.length} selected
              </span>
            )}
            <a
              href="#quote"
              className="btn-sheen inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#C43B00] px-4 py-1.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#A63100] sm:px-5 sm:text-sm"
            >
              <span className="sm:hidden">Quote</span>
              <span className="hidden sm:inline">
                Quote {currentSubsidiary.shortName}
              </span>
              <ArrowDown className="h-3.5 w-3.5" strokeWidth={2.2} />
            </a>
          </div>
        </div>
      </div>

      {/* 2. CLEAN, UNCLUTTERED DIVISION HERO */}
      <section className="paper-grain relative overflow-hidden text-white transition-all duration-700">
        <motion.div
          key={`hero-bg-${activePillar}`}
          initial={prefersReduced ? false : { opacity: 0.7 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
          aria-hidden="true"
          className="absolute inset-0 z-0"
          style={{ background: theme.heroGradient }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-0 z-0 h-[500px] w-[500px] rounded-full transition-all duration-700"
          style={{ background: theme.heroGlow }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-20 lg:px-8 lg:pt-16 lg:pb-24">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`hero-copy-${activePillar}`}
                  initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
                >
                  <div className="inline-flex flex-wrap items-center gap-4 rounded-2xl bg-[#FDFBF7] px-4 py-3 text-[#1C1E21] shadow-2xl ring-1 ring-white/40 sm:flex-nowrap">
                    <BrandLogo
                      variant={currentSubsidiary.logoVariant}
                      className="h-16 sm:h-20 w-auto shrink-0"
                      imgClassName="h-16 sm:h-20 w-auto shrink-0"
                      priority
                    />
                    <div className="border-t border-[#E2DDD5] pt-2 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
                      <span
                        className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-[0.12em] text-white uppercase"
                        style={{ backgroundColor: theme.accent }}
                      >
                        {currentSubsidiary.badgeText}
                      </span>
                      <p className="mt-1.5 text-xs font-bold text-[#1C1E21]">
                        {theme.quickTag}
                      </p>
                    </div>
                  </div>

                  <p
                    className="mt-6 text-xs font-bold tracking-[0.18em] uppercase"
                    style={{ color: theme.highlightText }}
                  >
                    {theme.eyebrow}
                  </p>

                  <h1 className="mt-2.5 font-display text-4xl leading-[1.04] font-extrabold text-white sm:text-5xl lg:text-[3.45rem]">
                    {theme.headlineLine1}{" "}
                    <span
                      className="block font-medium italic"
                      style={{ color: theme.highlightText }}
                    >
                      {theme.headlineLine2Italic}
                    </span>
                  </h1>

                  <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-[1.0625rem]">
                    {currentSubsidiary.description}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <motion.a
                      href="#quote"
                      whileHover={{ y: -2, scale: 1.015 }}
                      whileTap={{ scale: 0.97 }}
                      transition={SPRING_PHYSICS}
                      className="btn-sheen inline-flex min-h-12 items-center gap-2 rounded-full bg-[#C43B00] px-7 py-3 text-sm font-bold text-white shadow-[0_12px_28px_-8px_rgba(196,59,0,0.55)] transition-colors hover:bg-[#A63100]"
                    >
                      <span>Quote {currentSubsidiary.shortName}</span>
                      <ArrowDown className="h-4 w-4" strokeWidth={2.2} />
                    </motion.a>

                    <motion.a
                      href={getWhatsAppHref(theme.whatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      transition={SPRING_PHYSICS}
                      onClick={() =>
                        trackEvent("whatsapp_cta_click", {
                          sourcePage: `/subsidiaries#${activePillar}-hero`,
                        })
                      }
                      className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#1C1E21] shadow-md transition-colors hover:bg-[#F7F3EC]"
                    >
                      <MessageCircle
                        className="h-4 w-4"
                        style={{ color: theme.accent }}
                        strokeWidth={2.2}
                      />
                      <span>WhatsApp Crew</span>
                    </motion.a>

                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/30 bg-white/8 px-4 py-3 text-sm font-bold text-white backdrop-blur-xs transition-colors hover:bg-white/16"
                    >
                      <Phone className="h-4 w-4" strokeWidth={2} />
                      <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                    </a>
                  </div>

                  {currentSubsidiary.contactEmail && (
                    <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/20 px-3.5 py-1.5 text-xs font-medium text-white/90">
                      <Mail className="h-3.5 w-3.5 text-[#FFD166]" strokeWidth={2} />
                      <span>Direct dispatch desk: {currentSubsidiary.contactEmail}</span>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`hero-media-${activePillar}`}
                  initial={
                    prefersReduced
                      ? false
                      : { opacity: 0, scale: 0.96, y: 16 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98, y: -10 }}
                  transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                  className="overflow-hidden rounded-3xl border border-white/20 bg-black/25 p-3 shadow-2xl backdrop-blur-md"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-black/40">
                    <motion.div
                      initial={prefersReduced ? false : { scale: 1.07 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
                      className="relative h-full w-full"
                    >
                      <Image
                        src={currentSubsidiary.image}
                        alt={currentSubsidiary.imageAlt}
                        fill
                        priority
                        sizes="(min-width: 1024px) 580px, 100vw"
                        className="object-cover"
                      />
                    </motion.div>
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                    />
                    <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-2">
                      <p className="font-display text-lg font-bold text-white sm:text-xl">
                        &ldquo;{currentSubsidiary.tagline}&rdquo;
                      </p>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-black/45 px-3 py-1 text-[11px] font-semibold text-white/90 backdrop-blur-sm">
                        <Clock className="h-3.5 w-3.5 text-[#FE5000]" strokeWidth={2} />
                        <span>Mon–Sat Crews</span>
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {currentSubsidiary.highlights.map((hl, idx) => (
                      <motion.div
                        key={hl}
                        initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ ...POP_SPRING, delay: 0.14 + idx * 0.07 }}
                        className="flex items-start gap-2 rounded-xl border border-white/12 bg-white/10 px-3.5 py-2.5 text-xs font-medium leading-snug text-white/92"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0"
                          style={{ color: theme.highlightText }}
                          strokeWidth={2.6}
                        />
                        <span>{hl}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE SCOPE BUILDER + STICKY DIVISION-LOCKED QUOTE DESK */}
      <ScrollPhaseSection
        id="pillars"
        ariaLabelledBy="pillars-heading"
        preserveSticky
        className="scroll-mt-40 py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-10">
            <AnimatePresence mode="wait">
                <motion.div
                  key={`scope-${activePillar}`}
                  initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
                  className="space-y-8"
                >
                  <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#653819]/15 pb-6">
                    <div>
                      <p
                        className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase"
                        style={{ color: theme.accent }}
                      >
                        <span
                          className="h-[2px] w-6"
                          style={{ backgroundColor: theme.accent }}
                        />
                        <span>Interactive Scope Builder</span>
                      </p>
                      <h2
                        id="pillars-heading"
                        className="mt-2 font-display text-3xl leading-[1.08] font-extrabold text-[#1C1E21] sm:text-4xl"
                      >
                        Tap what you need for{" "}
                        <span
                          className="font-semibold italic"
                          style={{ color: theme.accent }}
                        >
                          {currentSubsidiary.shortName}
                        </span>
                      </h2>
                      <p className="mt-2 text-sm text-[#4B5563]">
                        Click any service below to automatically populate your
                        quote scope and WhatsApp message.
                      </p>
                    </div>

                    {selectedServices.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2">
                        <a
                          href="#quote"
                          style={{ backgroundColor: theme.accent }}
                          className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold text-white shadow-xs transition-opacity hover:opacity-95"
                        >
                          <span>Quote {selectedServices.length} Selected</span>
                          <ArrowDown className="h-3.5 w-3.5" strokeWidth={2.2} />
                        </a>
                        <button
                          type="button"
                          onClick={() => setSelectedServices([])}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#653819]/20 bg-white px-3.5 py-1.5 text-xs font-bold text-[#653819] transition-colors hover:border-[#FE5000] hover:text-[#FE5000] cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" strokeWidth={2.2} />
                          <span>Clear ({selectedServices.length})</span>
                        </button>
                      </div>
                    )}
                  </div>

                  <div
                    className={`grid grid-cols-1 gap-5 ${
                      currentSubsidiary.services.length > 1
                        ? "md:grid-cols-2"
                        : ""
                    }`}
                  >
                    {currentSubsidiary.services.map((group, groupIdx) => (
                      <div
                        key={group.groupTitle ?? groupIdx}
                        className="card-editorial rounded-3xl border border-[#653819]/12 bg-white p-5 sm:p-6"
                      >
                        <div className="flex items-center justify-between gap-3 border-b border-[#E2DDD5] pb-3">
                          <h3
                            className="text-xs font-bold tracking-[0.14em] uppercase"
                            style={{ color: theme.accent }}
                          >
                            {group.groupTitle ?? "What Is Included"}
                          </h3>
                          <span className="shrink-0 whitespace-nowrap text-[11px] font-semibold text-[#4B5563]">
                            {group.items.length} services
                          </span>
                        </div>

                        <ul className="mt-4 space-y-2">
                          {group.items.map((item, itemIdx) => {
                            const isChecked = selectedServices.includes(item);
                            return (
                              <motion.li
                                key={item}
                                initial={
                                  prefersReduced
                                    ? false
                                    : { opacity: 0, y: 12, scale: 0.97 }
                                }
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                transition={{
                                  ...POP_SPRING,
                                  delay: Math.min(itemIdx * 0.045, 0.3),
                                }}
                              >
                                <button
                                  type="button"
                                  aria-pressed={isChecked}
                                  onClick={() => toggleServiceSelection(item)}
                                  className={`group flex w-full items-start gap-3 rounded-xl border px-3.5 py-3 text-left text-sm transition-all duration-200 cursor-pointer ${
                                    isChecked
                                      ? "border-transparent font-semibold text-[#1C1E21] shadow-xs"
                                      : "border-[#E2DDD5]/80 bg-[#FDFBF7]/70 text-[#1C1E21] hover:border-[#653819]/35 hover:bg-white"
                                  }`}
                                  style={
                                    isChecked
                                      ? {
                                          backgroundColor: theme.accentSoft,
                                          boxShadow: `inset 0 0 0 1.5px ${theme.accent}`,
                                        }
                                      : undefined
                                  }
                                >
                                  <span
                                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md transition-colors"
                                    style={{
                                      backgroundColor: isChecked
                                        ? theme.accent
                                        : "rgba(101,56,25,0.08)",
                                      color: isChecked ? "#FFFFFF" : theme.accent,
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
                              </motion.li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div
                    id="workflow"
                    className="card-editorial scroll-mt-40 rounded-3xl border border-[#653819]/12 bg-white p-6 sm:p-7"
                  >
                    <p
                      className="text-xs font-bold tracking-[0.16em] uppercase"
                      style={{ color: theme.accent }}
                    >
                      Execution Standard
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-bold text-[#1C1E21]">
                      {theme.workflowTitle}
                    </h3>

                    <ol
                      className={`mt-5 grid grid-cols-1 gap-4 ${
                        theme.workflowSteps.length === 4
                          ? "sm:grid-cols-2"
                          : "sm:grid-cols-3"
                      }`}
                    >
                      {theme.workflowSteps.map((step, idx) => (
                        <PopUpItem
                          key={step.num}
                          index={idx}
                          staggerSec={0.08}
                          className="flex"
                        >
                          <li
                            className="flex w-full flex-col justify-between rounded-2xl border border-[#E2DDD5]/80 p-4.5 transition-colors hover:bg-white"
                            style={{ backgroundColor: `${theme.accentSoft}66` }}
                          >
                            <div>
                              <span
                                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-extrabold text-white tabular-nums"
                                style={{ backgroundColor: theme.accent }}
                              >
                                {step.num}
                              </span>
                              <h4 className="mt-3.5 font-display text-lg font-bold text-[#1C1E21]">
                                {step.title}
                              </h4>
                              <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                                {step.detail}
                              </p>
                            </div>
                          </li>
                        </PopUpItem>
                      ))}
                    </ol>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <PopUpItem index={0}>
                      <div className="card-editorial h-full rounded-3xl border border-[#653819]/12 bg-white p-6">
                        <h3
                          className="text-xs font-bold tracking-[0.15em] uppercase"
                          style={{ color: theme.accent }}
                        >
                          Ideal Customers
                        </h3>
                        <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#1C1E21]">
                          {theme.customers.map((customer) => (
                            <li
                              key={customer}
                              className="flex items-center gap-2.5"
                            >
                              <span
                                className="h-2 w-2 shrink-0 rounded-full"
                                style={{ backgroundColor: theme.accent }}
                              />
                              <span>{customer}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </PopUpItem>

                    <PopUpItem index={1}>
                      <div className="card-editorial h-full rounded-3xl border border-[#653819]/12 bg-white p-6">
                        <h3 className="text-xs font-bold tracking-[0.15em] text-[#653819] uppercase">
                          Operating Considerations
                        </h3>
                        <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#4B5563]">
                          {theme.considerations.map((note) => (
                            <li key={note} className="flex items-start gap-2">
                              <Check
                                className="mt-1 h-3.5 w-3.5 shrink-0"
                                style={{ color: theme.accent }}
                                strokeWidth={2.5}
                              />
                              <span>{note}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </PopUpItem>
                  </div>
                </motion.div>
              </AnimatePresence>
          </div>
        </div>
      </ScrollPhaseSection>

      {/* 4. SERVICE SCOPE EXAMPLES + TRUST STANDARDS */}
      <ScrollPhaseSection
        id="proof"
        ariaLabelledBy="proof-jobs-heading"
        className="scroll-mt-40 border-t border-[#653819]/12 bg-white py-16 sm:py-22"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#653819]/15 pb-7 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p
                className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase"
                style={{ color: theme.accent }}
              >
                <span
                  className="h-[2px] w-6"
                  style={{ backgroundColor: theme.accent }}
                />
                <span>Proven on the Ground</span>
              </p>
              <h2
                id="proof-jobs-heading"
                className="mt-2 font-display text-3xl leading-[1.08] font-extrabold text-[#1C1E21] sm:text-4xl"
              >
                How our Cape Town operating crews deliver daily.
              </h2>
            </div>
            <p className="text-xs font-semibold text-[#4B5563]">
              Highlighted card matches your active division
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {SERVICE_SCOPE_EXAMPLES.map((job, idx) => {
              const isHighlighted = job.id === theme.proofJobId;
              const accentHex =
                job.accent === "green"
                  ? "#006747"
                  : job.accent === "orange"
                    ? "#FE5000"
                    : "#653819";
              return (
                <PopUpItem key={job.id} index={idx} staggerSec={0.095} className="flex">
                  <article
                    className={`card-editorial card-editorial-hover relative flex w-full flex-col justify-between overflow-hidden rounded-3xl border p-6 transition-all duration-500 ${
                      isHighlighted
                        ? "bg-white shadow-xl"
                        : "border-[#E2DDD5] bg-[#F7F3EC]/70 hover:bg-white"
                    }`}
                    style={
                      isHighlighted
                        ? {
                            borderColor: theme.accent,
                            boxShadow: `0 18px 40px -20px ${theme.accent}66`,
                          }
                        : undefined
                    }
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-1.5"
                      style={{ backgroundColor: accentHex }}
                    />

                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className="rounded-full px-3 py-1 text-[10px] font-bold tracking-[0.12em] text-white uppercase"
                          style={{ backgroundColor: accentHex }}
                        >
                          {job.subsidiary}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#4B5563]">
                          <MapPin className="h-3.5 w-3.5" strokeWidth={2} />
                          {job.region}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-xl font-bold leading-snug text-[#1C1E21]">
                        {job.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                        {job.scopeSummary}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-[#E2DDD5] pt-4">
                      <p
                        className="text-xs font-bold"
                        style={{ color: accentHex }}
                      >
                        Ecosystem Link: {job.ecosystemLink}
                      </p>
                    </div>
                  </article>
                </PopUpItem>
              );
            })}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <PopUpItem index={0}>
              <div className="card-editorial flex h-full flex-col justify-between rounded-3xl border border-[#653819]/15 bg-[#F7F3EC] p-7">
                <div>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#653819] text-white">
                    <ShieldCheck className="h-6 w-6" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-bold text-[#1C1E21]">
                    Supervised Crews &amp; Straight Quotes
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563] sm:text-base">
                    Uniformed local crews working under experienced supervisors,
                    with clear scope agreements before work begins and clean
                    handovers on completion.
                  </p>
                </div>
                <p className="mt-5 text-xs font-bold tracking-[0.12em] text-[#653819] uppercase">
                  {SITE_CONFIG.contact.hours}
                </p>
              </div>
            </PopUpItem>

            <PopUpItem index={1}>
              <div className="card-editorial flex h-full flex-col justify-between rounded-3xl border border-[#006747]/25 bg-[#006747] p-7 text-white">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="max-w-md">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-[#FFD3BD]">
                      <HeartHandshake className="h-6 w-6" strokeWidth={1.8} />
                    </span>
                    <h3 className="mt-4 font-display text-2xl font-bold text-white">
                      Every Booking Powers R.E.A.C.H.
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#E6F2EE]/90 sm:text-base">
                      Hiring an Old School subsidiary gives you dependable
                      service while directly creating live on-the-job training
                      placements for Cape Town youth.
                    </p>
                  </div>
                  <div className="rounded-full bg-white p-1.5 shadow-lg">
                    <BrandLogo
                      variant="reach"
                      className="h-18 sm:h-20 w-auto"
                      imgClassName="h-18 sm:h-20 w-auto"
                    />
                  </div>
                </div>
                <div className="mt-5">
                  <Link
                    href="/reach"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#FFD3BD] transition-colors hover:text-white"
                  >
                    <span>See how your booking trains youth</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                  </Link>
                </div>
              </div>
            </PopUpItem>
          </div>
        </div>
      </ScrollPhaseSection>

      {/* 5. EXPLORE ANOTHER OLD SCHOOL CREW */}
      <ScrollPhaseSection
        disablePhaseOut
        ariaLabelledBy="all-crews-heading"
        className="paper-grain border-t border-[#653819]/15 bg-[#1E1108] py-16 text-[#F7F3EC] sm:py-20"
      >
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-[#FE5000] uppercase">
                One Group · Four Operating Crews
              </p>
              <h2
                id="all-crews-heading"
                className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl"
              >
                Need another crew on the same property?
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#F7F3EC]/75">
              Tap any division below to switch into that crew&apos;s experience
              and request a quote.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SUBSIDIARIES.map((sub, idx) => {
              const subTheme = DIVISION_THEMES[sub.id];
              const isActive = sub.id === activePillar;
              return (
                <PopUpItem key={`switcher-${sub.id}`} index={idx} staggerSec={0.08}>
                  <button
                    type="button"
                    onClick={() => {
                      selectDivision(sub.id, "subsidiaries_bottom_grid");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className={`group flex h-full w-full flex-col justify-between rounded-3xl border p-5 text-left transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "border-[#FE5000] bg-white text-[#1C1E21] shadow-xl"
                        : "border-white/15 bg-white/[0.06] text-white hover:border-white/40 hover:bg-white/[0.12]"
                    }`}
                  >
                    <div>
                      <div className="inline-flex rounded-2xl bg-[#FDFBF7] px-3.5 py-2 shadow-sm">
                        <BrandLogo
                          variant={sub.logoVariant}
                          className="h-12 sm:h-14 w-auto"
                          imgClassName="h-12 sm:h-14 w-auto"
                        />
                      </div>
                      <h3 className="mt-4 font-display text-xl font-bold">
                        {sub.shortName}
                      </h3>
                      <p
                        className={`mt-1.5 text-xs leading-relaxed ${
                          isActive ? "text-[#4B5563]" : "text-white/75"
                        }`}
                      >
                        {sub.oneLiner}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-current/12 pt-3.5 text-xs font-bold">
                      <span
                        style={{
                          color: isActive ? subTheme.accent : "#FFB88C",
                        }}
                      >
                        {isActive ? "Currently Viewing" : "Switch to Division"}
                      </span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        strokeWidth={2.2}
                      />
                    </div>
                  </button>
                </PopUpItem>
              );
            })}
          </div>
        </div>
      </ScrollPhaseSection>

      {/* 6. REQUEST A FREE QUOTE — CLEAN FULL-WIDTH SECTION ABOVE FOOTER */}
      <section
        id="quote"
        aria-labelledby="quote-form-heading"
        className="scroll-mt-32 border-t border-[#653819]/15 py-16 sm:py-22 transition-colors duration-500"
        style={{ backgroundColor: theme.pageCanvas }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border-2 bg-white shadow-xl transition-colors duration-500" style={{ borderColor: theme.accent }}>
            {/* Top Division Header Bar */}
            <div
              className="flex flex-wrap items-center justify-between gap-4 px-6 py-5 text-white transition-colors duration-500 sm:px-9"
              style={{ backgroundColor: theme.accentDark }}
            >
              <div className="flex items-center gap-3.5">
                <div className="rounded-xl bg-white px-3 py-1.5 shadow-sm">
                  <BrandLogo
                    variant={currentSubsidiary.logoVariant}
                    className="h-10 w-auto"
                    imgClassName="h-10 w-auto"
                  />
                </div>
                <div>
                  <p className="text-[10px] font-bold tracking-[0.14em] text-white/75 uppercase">
                    Direct Service Estimate
                  </p>
                  <p className="font-display text-lg font-bold text-white">
                    {currentSubsidiary.name}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3.5 py-2 text-white transition-colors hover:bg-white/20"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${currentSubsidiary.contactEmail ?? SITE_CONFIG.contact.email}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3.5 py-2 text-white transition-colors hover:bg-white/20"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>{currentSubsidiary.contactEmail ?? SITE_CONFIG.contact.email}</span>
                </a>
              </div>
            </div>

            {/* Spacious 12-Col Body: Left Context + Right Quote Form */}
            <div className="grid grid-cols-1 gap-8 p-6 sm:p-9 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-4">
                <div>
                  <p
                    className="text-xs font-bold tracking-[0.16em] uppercase"
                    style={{ color: theme.accent }}
                  >
                    Fast, Honest Pricing
                  </p>
                  <h2
                    id="quote-form-heading"
                    className="mt-1.5 font-display text-2xl font-extrabold text-[#1C1E21] sm:text-3xl"
                  >
                    Request a Free Quote
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    Share your Cape Town suburb, preferred date, and job scope — or select services
                    in the scope builder above to pre-fill automatically.
                  </p>
                </div>

                <AnimatePresence>
                  {selectedServices.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div
                        className="rounded-2xl p-4"
                        style={{ backgroundColor: theme.accentSoft }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="text-[10px] font-bold tracking-[0.14em] uppercase"
                            style={{ color: theme.accent }}
                          >
                            Selected Scope ({selectedServices.length})
                          </span>
                          <button
                            type="button"
                            onClick={() => setSelectedServices([])}
                            className="text-[11px] font-bold text-[#4B5563] underline hover:text-[#1C1E21] cursor-pointer"
                          >
                            Reset
                          </button>
                        </div>
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {selectedServices.map((svc) => (
                            <button
                              key={svc}
                              type="button"
                              onClick={() => toggleServiceSelection(svc)}
                              className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1C1E21] shadow-2xs ring-1 ring-black/5 hover:bg-[#FFF1EA] cursor-pointer"
                            >
                              <span className="max-w-[180px] truncate">{svc}</span>
                              <X className="h-3 w-3 text-[#653819]" strokeWidth={2.2} />
                            </button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="rounded-2xl border border-[#E2DDD5] bg-[#F8F5F0]/75 p-4 text-xs text-[#4B5563] space-y-2">
                  <p className="flex items-center gap-2 font-bold text-[#1C1E21]">
                    <Clock className="h-4 w-4 text-[#FE5000]" />
                    <span>Operating Hours</span>
                  </p>
                  <p>{SITE_CONFIG.contact.hours}</p>
                  <p className="pt-1 text-[11px]">
                    Every job booked supports supervised R.E.A.C.H. youth training across Cape
                    Town.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-8">
                <ServiceQuoteForm
                  key={activePillar}
                  defaultSubsidiary={PILLAR_TO_FORM_LABEL[activePillar]}
                  sourcePage={`/subsidiaries?pillar=${activePillar}`}
                  selectedServices={selectedServices}
                  accentColor={theme.accent}
                  lockSubsidiary
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
