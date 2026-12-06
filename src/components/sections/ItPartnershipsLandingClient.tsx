"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Check,
  Phone,
  Quote,
} from "lucide-react";
import { PartnerFundingForm } from "@/components/forms/IntakeForms";
import { ScrollParallaxMedia } from "@/components/motion/MotionPrimitives";
import { TESTIMONIALS } from "@/data/experience";
import { SITE_CONFIG } from "@/data/site-config";

/**
 * Hero editorial photograph attribution (Pexels License — free commercial use):
 * Photo by fauxels on Pexels — https://www.pexels.com/photo/3184339/
 * Stored locally at /images/it-partnerships-hero.jpg
 */

type PartnershipModelValue =
  | "Hire IT & Business Solutions / Flexible Funding"
  | "Sponsor & Fund R.E.A.C.H. Learners (CSI / B-BBEE)"
  | "Co-Deliver Empowerment Programmes (Ecosystem)";

const FUNDING_FACTS = [
  {
    label: "Repayment Cadence",
    value: "Weekly · Bi-Weekly · Monthly",
    note: "Flexible options via SA lending partners",
  },
  {
    label: "Trading Protection",
    value: "5-Day (Mon–Fri) Cycles",
    note: "Structured around weekday trading cashflow",
  },
  {
    label: "Public Holidays",
    value: "No double-debit traps",
    note: "Available on select lending structures",
  },
  {
    label: "Advisory Lead",
    value: SITE_CONFIG.contact.founderName,
    note: "Direct commercial & funding introductions",
  },
];

const CAPABILITY_PILLARS = [
  {
    code: "01 · DIGITAL ENABLEMENT",
    title: "IT Solutions & Practical SME Systems",
    summary:
      "Clear, maintainable business technology that removes daily admin friction without enterprise bloat.",
    outcomes: [
      "Cloud workspace setup, shared documents & client trackers",
      "Sales CRM workflows, quoting templates & operational reporting",
      "Office device, email & Wi-Fi support for growing teams",
      "Practical digital enablement aligned with real staff workflows",
    ],
    accent: "#653819",
  },
  {
    code: "02 · WORKING CAPITAL",
    title: "Business Funding With Breathing Room",
    summary:
      "Flexible funding accessed through trusted South African lending partners — structured around trading cashflow rather than rigid bank rules.",
    outcomes: [
      "Weekly, bi-weekly, or monthly repayment options",
      "5-day repayment cycles (Mon–Fri) protecting weekend trading cashflow",
      "No double debits after public holidays on select lending structures",
      "Revolving access & refinancing backed by hands-on business advisory",
    ],
    accent: "#FE5000",
  },
];

const PARTNERSHIP_MODELS: Array<{
  id: string;
  number: string;
  modelValue: PartnershipModelValue;
  tag: string;
  title: string;
  subtitle: string;
  bullets: string[];
  accent: string;
}> = [
  {
    id: "commercial",
    number: "01",
    modelValue: "Hire IT & Business Solutions / Flexible Funding",
    tag: "Commercial Advisory & Systems",
    title: "Discuss an SME Project or Funding Pathway",
    subtitle:
      "For business owners and SMEs seeking commercial structure, IT enablement, or flexible working capital.",
    bullets: [
      "Business analysis, sales strategy & operational discipline",
      "Applied SME IT support & cloud productivity setup",
      "Flexible South African lending introductions",
      "Direct senior accountability with Charles Carstens",
    ],
    accent: "#FE5000",
  },
  {
    id: "sponsor",
    number: "02",
    modelValue: "Sponsor & Fund R.E.A.C.H. Learners (CSI / B-BBEE)",
    tag: "Skills & CSI Investment",
    title: "Sponsor & Fund R.E.A.C.H. Cohorts",
    subtitle:
      "Direct CSI and Skills Development budgets into visible Cape Town training and live workplace placements.",
    bullets: [
      "Fund Std 8 / Grade 10+ local learner cohorts",
      "Direct placement inside active operating subsidiaries",
      "Structured cohort progress & completion reporting",
      "Aligned with tangible community economic participation",
    ],
    accent: "#006747",
  },
  {
    id: "codeliver",
    number: "03",
    modelValue: "Co-Deliver Empowerment Programmes (Ecosystem)",
    tag: "Strategic Ecosystem Partnership",
    title: "Co-Deliver Empowerment Programmes",
    subtitle:
      "Collaborate using shared-value models alongside Cape Town community organisations such as RLabs & SOAR/SOAK.",
    bullets: [
      "Joint local talent recruitment & readiness coaching",
      "Shared curriculum, mentorship & work-site activation",
      "Multi-track trade, business & digital pathways",
      "Long-term community-rooted impact architecture",
    ],
    accent: "#653819",
  },
];

export function ItPartnershipsLandingClient() {
  const [selectedModel, setSelectedModel] = useState<PartnershipModelValue>(
    "Hire IT & Business Solutions / Flexible Funding"
  );

  return (
    <div className="bg-[#F7F3EC] text-[#1C1E21]">
      {/* 1. FULL-WIDTH PHOTOGRAPHIC HERO — SUBTLE PHOTO PARALLAX ON DESKTOP, STEADY COPY */}
      <section
        aria-labelledby="it-hero-heading"
        className="relative flex min-h-[470px] w-full items-end overflow-hidden bg-[#1D1109] text-white sm:min-h-[520px] md:items-center lg:min-h-[560px]"
      >
        {/* Background Editorial Photo — subtle parallax on desktop, static crop on mobile & reduced motion */}
        <ScrollParallaxMedia
          strength={16}
          disableOnMobile
          className="absolute inset-0 z-0 h-full w-full"
        >
          <Image
            src="/images/it-partnerships-hero.jpg"
            alt="Small business colleagues reviewing notes, schedules, and laptops together at a warm wooden working desk"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[72%_24%] md:object-[64%_28%]"
          />
        </ScrollParallaxMedia>

        {/* Subtle directional scrim: strong contrast behind left-aligned copy while keeping the right-side team crisp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#1A0F08]/92 via-[#1A0F08]/72 to-[#1A0F08]/25 md:bg-gradient-to-r md:from-[#1A0F08]/92 md:via-[#1A0F08]/68 md:via-45% md:to-[#1A0F08]/12"
        />

        {/* Left-Aligned Hero Content — kept completely steady */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-bold tracking-[0.18em] text-[#FFB085] uppercase">
              <span
                aria-hidden="true"
                className="h-[2px] w-7 bg-[#FE5000]"
              />
              <span>Cape Town · SME Systems &amp; Partnerships</span>
            </p>

            <h1
              id="it-hero-heading"
              className="mt-4 font-display text-4xl leading-[1.04] font-extrabold text-white sm:text-5xl lg:text-[3.65rem]"
            >
              IT Solutions &amp; Business Funding.
            </h1>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#F7F3EC]/90 sm:text-lg">
              Practical systems for growing businesses and flexible funding
              introductions built around how you trade.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#partner-intake"
                className="btn-sheen btn-tactile inline-flex min-h-12 items-center gap-2 rounded-full bg-[#C43B00] px-6 py-3 text-sm font-bold text-white shadow-[0_12px_28px_-8px_rgba(196,59,0,0.55)] transition-colors hover:bg-[#A63100] sm:text-base"
              >
                <span>Discuss a project</span>
                <ArrowDown className="h-4 w-4" strokeWidth={2.2} />
              </a>

              <a
                href="#models"
                className="btn-tactile inline-flex min-h-12 items-center gap-2 rounded-full border border-white/40 bg-[#1A0F08]/35 px-6 py-3 text-sm font-bold text-white backdrop-blur-xs transition-colors hover:border-white hover:bg-white hover:text-[#1C1E21] sm:text-base"
              >
                <span>Explore partnerships</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DEDICATED FUNDING FACTS STRIP — COMPACT, PEEKS INTO FIRST SCREEN */}
      <section
        aria-labelledby="funding-facts-heading"
        className="border-b border-[#E2DDD5] bg-white"
      >
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-7 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-8">
            <div className="shrink-0 lg:w-44">
              <h2
                id="funding-facts-heading"
                className="font-sans text-[11px] font-bold tracking-[0.16em] text-[#FE5000] uppercase"
              >
                Cashflow-First Funding Principles
              </h2>
              <p className="mt-1 text-xs leading-snug text-[#4B5563]">
                Subject to lending partner assessment.
              </p>
            </div>

            <dl className="grid flex-1 grid-cols-1 divide-y divide-[#E2DDD5] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {FUNDING_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="py-3 first:pt-0 last:pb-0 sm:px-4 sm:py-2 sm:first:pl-0 lg:px-5 lg:py-0"
                >
                  <dt className="text-[11px] font-bold tracking-[0.12em] text-[#653819] uppercase">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 font-display text-base font-bold text-[#1C1E21] sm:text-[1.05rem]">
                    {fact.value}
                  </dd>
                  <dd className="mt-0.5 text-xs text-[#4B5563]">
                    {fact.note}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* 3. TWO-PILLAR COMMERCIAL CAPABILITY MATRIX */}
      <section
        aria-labelledby="capabilities-heading"
        className="border-b border-[#E2DDD5] bg-[#F7F3EC] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#653819] uppercase">
              <span
                aria-hidden="true"
                className="h-[2px] w-6 bg-[#653819]"
              />
              <span>Core Commercial Capabilities</span>
            </p>
            <h2
              id="capabilities-heading"
              className="mt-3 font-display text-3xl leading-[1.08] font-extrabold text-[#1C1E21] sm:text-4xl"
            >
              Operational efficiency paired with flexible growth capital.
            </h2>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {CAPABILITY_PILLARS.map((pillar) => (
              <article
                key={pillar.code}
                className="card-editorial flex flex-col justify-between rounded-2xl border border-[#E2DDD5] bg-white p-7 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#E2DDD5] pb-3.5">
                    <span
                      className="text-xs font-bold tracking-[0.14em] uppercase"
                      style={{ color: pillar.accent }}
                    >
                      {pillar.code}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-8 rounded-full"
                      style={{ backgroundColor: pillar.accent }}
                    />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-[#1C1E21] sm:text-[1.75rem]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:text-base">
                    {pillar.summary}
                  </p>
                </div>

                <ul className="mt-6 space-y-3 border-t border-[#E2DDD5] pt-5">
                  {pillar.outcomes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-medium text-[#1C1E21]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: pillar.accent }}
                        strokeWidth={2.5}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PARTNERSHIP MODELS + DIRECT EXECUTIVE INTAKE */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: 3 Engagement Models + Verified Client Voices */}
          <div className="space-y-14 lg:col-span-7">
            <section
              id="models"
              aria-labelledby="models-heading"
              className="scroll-mt-32"
            >
              <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#006747] uppercase">
                <span
                  aria-hidden="true"
                  className="h-[2px] w-6 bg-[#006747]"
                />
                <span>Engagement Architecture</span>
              </p>
              <h2
                id="models-heading"
                className="mt-3 font-display text-3xl leading-[1.08] font-extrabold text-[#1C1E21] sm:text-4xl"
              >
                Three structured ways to work with Old School.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563] sm:text-base">
                Select an engagement model below to pre-select it in the direct
                leadership brief.
              </p>

              <div className="mt-7 space-y-4">
                {PARTNERSHIP_MODELS.map((model) => {
                  const isSelected = selectedModel === model.modelValue;
                  return (
                    <button
                      key={model.id}
                      type="button"
                      onClick={() => setSelectedModel(model.modelValue)}
                      aria-pressed={isSelected}
                      className={`block w-full rounded-2xl border text-left transition-all cursor-pointer ${
                        isSelected
                          ? "border-[#FE5000] bg-white shadow-sm ring-1 ring-[#FE5000]"
                          : "border-[#E2DDD5] bg-white hover:border-[#653819]"
                      }`}
                    >
                      <div className="p-6 sm:p-7">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2DDD5] pb-3.5">
                          <div className="flex items-center gap-3">
                            <span
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg font-display text-sm font-extrabold text-white"
                              style={{ backgroundColor: model.accent }}
                            >
                              {model.number}
                            </span>
                            <span className="text-xs font-bold tracking-[0.12em] text-[#653819] uppercase">
                              {model.tag}
                            </span>
                          </div>
                          {isSelected && (
                            <span className="rounded-full bg-[#FFF1EA] px-3 py-1 text-[11px] font-bold text-[#FE5000] uppercase">
                              Selected in Form
                            </span>
                          )}
                        </div>

                        <h3 className="mt-4 font-display text-xl font-bold text-[#1C1E21] sm:text-2xl">
                          {model.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                          {model.subtitle}
                        </p>

                        <ul className="mt-5 grid grid-cols-1 gap-2.5 border-t border-[#E2DDD5] pt-4 sm:grid-cols-2">
                          {model.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2 text-xs font-medium leading-relaxed text-[#1C1E21]"
                            >
                              <Check
                                className="mt-0.5 h-3.5 w-3.5 shrink-0"
                                style={{ color: model.accent }}
                                strokeWidth={2.5}
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Real Client Endorsements */}
            <section aria-labelledby="executive-trust-heading">
              <div className="flex items-end justify-between gap-4 border-b border-[#E2DDD5] pb-4">
                <div>
                  <p className="text-xs font-bold tracking-[0.16em] text-[#653819] uppercase">
                    Client Endorsements
                  </p>
                  <h2
                    id="executive-trust-heading"
                    className="mt-1.5 font-display text-2xl font-extrabold text-[#1C1E21] sm:text-3xl"
                  >
                    Verified voices from South African business leaders.
                  </h2>
                </div>
                <Link
                  href="/experience"
                  className="hidden items-center gap-1 text-xs font-bold text-[#FE5000] underline underline-offset-4 sm:inline-flex"
                >
                  <span>Full Track Record</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                </Link>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                {TESTIMONIALS.slice(0, 2).map((item) => (
                  <blockquote
                    key={item.company}
                    className="card-editorial flex flex-col justify-between rounded-2xl border border-[#E2DDD5] bg-white p-6"
                  >
                    <div>
                      <Quote
                        className="h-5 w-5 text-[#FE5000]"
                        strokeWidth={1.8}
                      />
                      <p className="mt-3 font-display text-base font-bold leading-snug text-[#1C1E21]">
                        &ldquo;{item.highlight}&rdquo;
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                        {item.quote}
                      </p>
                    </div>
                    <footer className="mt-5 border-t border-[#E2DDD5] pt-3.5 text-xs">
                      <span className="block font-bold text-[#1C1E21]">
                        {item.author}
                      </span>
                      <span className="text-[#653819]">{item.company}</span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT: Sticky Direct Executive Brief Form */}
          <section
            id="partner-intake"
            aria-labelledby="partner-form-heading"
            className="scroll-mt-32 lg:col-span-5"
          >
            <div className="card-editorial rounded-2xl border-2 border-[#2C180B] bg-white p-6 sm:p-8 lg:sticky lg:top-28">
              <div className="flex items-center justify-between gap-2 border-b border-[#E2DDD5] pb-4">
                <span className="rounded-md bg-[#2C180B] px-3 py-1 text-xs font-bold tracking-[0.12em] text-white uppercase">
                  Direct Leadership Brief
                </span>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#653819] hover:text-[#FE5000]"
                >
                  <Phone className="h-3.5 w-3.5" strokeWidth={2} />
                  <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
              </div>

              <h2
                id="partner-form-heading"
                className="mt-4 font-display text-2xl font-extrabold text-[#1C1E21] sm:text-3xl"
              >
                Discuss a Project or Partnership
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                Your brief goes straight to{" "}
                <strong className="text-[#1C1E21]">
                  {SITE_CONFIG.contact.founderName}
                </strong>
                . Expect a direct response within one business day.
              </p>

              <div className="mt-6">
                <PartnerFundingForm
                  key={selectedModel}
                  defaultModel={selectedModel}
                />
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
