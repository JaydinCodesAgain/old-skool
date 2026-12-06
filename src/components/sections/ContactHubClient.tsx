"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  GraduationCap,
  Briefcase,
  Handshake,
  Phone,
  Mail,
  MessageCircle,
  Clock,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { trackEvent } from "@/lib/analytics";
import {
  LearnerApplicationForm,
  PartnerFundingForm,
  ServiceQuoteForm,
} from "@/components/forms/IntakeForms";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SPRING_PHYSICS } from "@/components/motion/MotionPrimitives";

type ContactIntent = "learner" | "service" | "partner";

const INTENT_TABS: Array<{
  id: ContactIntent;
  label: string;
  sublabel: string;
  icon: typeof GraduationCap;
  accent: string;
}> = [
  {
    id: "learner",
    label: "Learner Application",
    sublabel: "Std 8 / Grade 10+",
    icon: GraduationCap,
    accent: "#FE5000",
  },
  {
    id: "service",
    label: "Request a Service Quote",
    sublabel: "Old S Green · Hop & Drop · GCWR",
    icon: Briefcase,
    accent: "#006747",
  },
  {
    id: "partner",
    label: "Corporate / IT / Funding",
    sublabel: "SMEs, Sponsors & Partners",
    icon: Handshake,
    accent: "#653819",
  },
];

export function ContactHubClient() {
  const [activeIntent, setActiveIntent] = useState<ContactIntent>("learner");

  return (
    <div className="pb-20">
      {/* Header */}
      <section className="border-b border-[#E2DDD5] bg-heritage-grid pt-12 pb-12 sm:pt-16 sm:pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono-accent text-xs font-bold tracking-[0.14em] text-[#FE5000] uppercase">
            Direct &amp; Approachable — Zero Runaround
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#1C1E21] sm:text-5xl">
            Let&apos;s Talk About What You Need.
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#4B5563] sm:text-lg">
            Choose the pathway that fits you below so your message lands
            straight with the right team — or call / WhatsApp Charles Carstens
            directly on{" "}
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="font-bold text-[#FE5000] underline underline-offset-4"
            >
              {SITE_CONFIG.contact.phoneDisplay}
            </a>
            .
          </p>
        </div>
      </section>

      {/* Main Split Layout: Intent Selector + Form (Left) & Direct Contact Sidebar (Right) */}
      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Split Intent Selector + Dynamic Form */}
          <div className="lg:col-span-8">
            <div
              role="tablist"
              aria-label="Choose your enquiry type"
              className="grid grid-cols-1 gap-2 border border-[#E2DDD5] bg-white p-2 sm:grid-cols-3"
            >
              {INTENT_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeIntent === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIntent(tab.id)}
                    className={`relative flex min-h-14 items-center gap-3 rounded-md px-4 py-3 text-left transition-colors cursor-pointer ${
                      isActive
                        ? "text-white"
                        : "text-[#1C1E21] hover:bg-[#F8F5F0]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="contact-intent-pill"
                        transition={SPRING_PHYSICS}
                        className="absolute inset-0 rounded-md"
                        style={{ backgroundColor: tab.accent }}
                      />
                    )}
                    <Icon
                      className="relative z-10 h-5 w-5 shrink-0"
                      strokeWidth={1.75}
                    />
                    <div className="relative z-10 leading-tight">
                      <div className="text-sm font-bold">{tab.label}</div>
                      <div
                        className={`mt-0.5 text-[11px] ${
                          isActive ? "text-white/85" : "text-[#4B5563]"
                        }`}
                      >
                        {tab.sublabel}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Intake Form Container */}
            <div className="mt-6 border border-[#E2DDD5] bg-white p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {activeIntent === "learner" && (
                  <motion.div
                    key="learner-tab"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={SPRING_PHYSICS}
                    role="tabpanel"
                  >
                    <h2 className="font-display text-2xl font-bold text-[#1C1E21]">
                      Apply for the Business Dev Academy
                    </h2>
                    <p className="mt-1 mb-6 text-sm text-[#4B5563]">
                      For local youth from Std 8 / Grade 10 upwards seeking
                      hands-on skills and real work placement.
                    </p>
                    <LearnerApplicationForm isGeneralContact />
                  </motion.div>
                )}

                {activeIntent === "service" && (
                  <motion.div
                    key="service-tab"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={SPRING_PHYSICS}
                    role="tabpanel"
                  >
                    <h2 className="font-display text-2xl font-bold text-[#1C1E21]">
                      Request a Subsidiary Service Quote
                    </h2>
                    <p className="mt-1 mb-6 text-sm text-[#4B5563]">
                      Book Old S Green (Greenery &amp; Home Maintenance), Hop
                      &amp; Drop Logistics, or Old School GCWR.
                    </p>
                    <ServiceQuoteForm
                      isGeneralContact
                      sourcePage="/contact"
                    />
                  </motion.div>
                )}

                {activeIntent === "partner" && (
                  <motion.div
                    key="partner-tab"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={SPRING_PHYSICS}
                    role="tabpanel"
                  >
                    <h2 className="font-display text-2xl font-bold text-[#1C1E21]">
                      Corporate Partnership, IT Solutions &amp; SME Funding
                    </h2>
                    <p className="mt-1 mb-6 text-sm text-[#4B5563]">
                      Connect directly with Charles Carstens on commercial IT
                      work, flexible business funding, or R.E.A.C.H. CSI
                      sponsorships.
                    </p>
                    <PartnerFundingForm isGeneralContact />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Direct Contact Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="border-t-4 border-t-[#FE5000] border-x border-b border-[#653819]/40 bg-[#2C180B] p-6 text-[#F8F5F0]">
              <div className="flex items-center justify-between gap-3">
                <BrandLogo
                  variant="main"
                  onDarkSurface
                  className="h-10 w-auto shrink-0"
                  imgClassName="h-10 w-auto shrink-0"
                />
                <div className="rounded-md bg-white px-2 py-1">
                  <BrandLogo
                    variant="reach"
                    className="h-9 w-auto shrink-0"
                    imgClassName="h-9 w-auto shrink-0"
                  />
                </div>
              </div>

              <div className="mt-6">
                <p className="text-xs font-bold tracking-[0.14em] text-[#FE5000] uppercase">
                  Direct Contact
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-white">
                  {SITE_CONFIG.contact.founderName}
                </h2>
                <p className="text-xs text-[#F8F5F0]/75">
                  {SITE_CONFIG.contact.founderTitle}
                </p>
              </div>

              <div className="mt-6 space-y-2.5 text-sm">
                <a
                  href={SITE_CONFIG.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("whatsapp_cta_click", {
                      sourcePage: "/contact#sidebar",
                    })
                  }
                  className="flex min-h-12 items-center justify-between rounded-md bg-[#006747] px-4 py-3 font-semibold text-white transition-colors hover:bg-[#0A875F]"
                >
                  <span className="flex items-center gap-2.5">
                    <MessageCircle className="h-5 w-5" strokeWidth={1.75} />
                    <span>WhatsApp: {SITE_CONFIG.contact.phoneDisplay}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                </a>

                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="flex min-h-11 items-center gap-3 rounded-md border border-white/15 bg-white/6 px-4 py-2.5 text-white transition-colors hover:border-[#FE5000]"
                >
                  <Phone className="h-4 w-4 text-[#FE5000]" strokeWidth={1.75} />
                  <span>Call: {SITE_CONFIG.contact.phoneDisplay}</span>
                </a>

                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="flex min-h-11 items-center gap-3 rounded-md border border-white/15 bg-white/6 px-4 py-2.5 text-white transition-colors hover:border-[#FE5000]"
                >
                  <Mail className="h-4 w-4 text-[#FE5000]" strokeWidth={1.75} />
                  <span className="truncate">{SITE_CONFIG.contact.email}</span>
                </a>
              </div>

              <div className="mt-6 space-y-3 border-t border-white/12 pt-5 text-xs text-[#F8F5F0]/80">
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#FE5000]" />
                  <div>
                    <p className="font-semibold text-white">Operating Hours</p>
                    <p>{SITE_CONFIG.contact.hours}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FE5000]" />
                  <div>
                    <p className="font-semibold text-white">Service Area</p>
                    <p>{SITE_CONFIG.contact.location}</p>
                    <p className="mt-0.5 text-[11px] text-[#F8F5F0]/65">
                      Northern Suburbs, Southern Suburbs, City Bowl, Century
                      City, Cape Flats &amp; Surrounds.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border border-[#E2DDD5] bg-white p-5">
              <p className="text-[11px] font-bold tracking-[0.14em] text-[#653819] uppercase">
                Our Promise
              </p>
              <p className="mt-2 font-display text-base font-bold text-[#1C1E21]">
                &ldquo;{SITE_CONFIG.ethos}&rdquo;
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">
                Whether you&apos;re a first-time Grade 10 learner or a corporate
                procurement director, you&apos;ll receive clear, respectful,
                timely communication.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
