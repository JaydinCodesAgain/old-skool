"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Check,
  Info,
  Phone,
  Quote,
  ShieldCheck,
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
    label: "Our Role",
    value: "Advisor & Introducer",
    note: "We prepare & introduce; lenders underwrite",
  },
  {
    label: "Repayment Cadence",
    value: "Weekly · Bi-Weekly · Monthly",
    note: "Options vary by third-party lending partner",
  },
  {
    label: "Trading Alignment",
    value: "5-Day (Mon–Fri) Options",
    note: "Available on select partner structures",
  },
  {
    label: "Advisory Lead",
    value: SITE_CONFIG.contact.founderName,
    note: "Direct commercial & funding readiness",
  },
];

const CAPABILITY_PILLARS = [
  {
    code: "01 · TECHNOLOGY & DIGITAL ENABLEMENT",
    title: "IT Solutions, Cloud Systems & Workflow Automation",
    summary:
      "Practical business technology services that remove daily operational friction — built for South African SMEs without enterprise bloat.",
    outcomes: [
      "Cloud workspaces, business email & structured shared file systems",
      "CRM setup, quoting templates & everyday workflow automation",
      "Office device, connectivity & practical day-to-day IT support",
      "Digital enablement aligned with how your team actually trades",
    ],
    accent: "#653819",
  },
  {
    code: "02 · ADVISORY & FUNDING INTRODUCTIONS",
    title: "Business Advisory & Flexible Funding Introductions",
    summary:
      "Hands-on commercial advisory paired with introductions to South African business lending partners — helping prepare your business before you apply.",
    outcomes: [
      "Sales strategy, quoting discipline & practical business analysis",
      "Funding readiness preparation prior to lender submission",
      "Introductions to South African lending partners offering flexible repayment structures",
      "Clear walkthrough of lender terms, fees & cashflow fit before you sign",
    ],
    accent: "#C43B00",
  },
];

const FUNDING_DISCLOSURES = [
  {
    title: "Advisor & Introducer — Not the Lender",
    detail:
      "Old School Business Development acts as a commercial business advisor and funding introducer. We do not issue credit directly, hold deposits, or act as a registered bank or lender.",
  },
  {
    title: "Application Requirements & Preparation",
    detail:
      "Lending partners typically require verifiable trading history, recent business bank statements, and company registration documentation. Exact requirements depend on the lender and facility type.",
  },
  {
    title: "Independent Lender Assessment & Approval",
    detail:
      "All credit assessments, affordability checks, underwriting, and final approval decisions are made independently by the relevant third-party lending partner. Submission does not guarantee approval.",
  },
  {
    title: "Fees, Costs & Terms Before You Commit",
    detail:
      "Interest rates, repayment schedules (including weekday-aligned structures where offered), initiation or service fees, and full terms & conditions are disclosed directly by the lending partner before any agreement is signed.",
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
      "Fund Grade 10+ local learner cohorts",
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
              Business Support, IT &amp; Funding Introductions.
            </h1>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#F7F3EC]/90 sm:text-lg">
              Hands-on business advisory, practical cloud and CRM systems, and
              transparent introductions to South African lending partners.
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
                className="font-sans text-[11px] font-bold tracking-[0.16em] text-[#A63100] uppercase"
              >
                Funding Introduction Overview
              </h2>
              <p className="mt-1 text-xs leading-snug text-[#4B5563]">
                Approval &amp; terms subject to independent lending partner assessment.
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

          {/* Transparent Funding Process & Regulatory Role Clarification */}
          <div className="mt-10 rounded-2xl border border-[#653819]/20 bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E2DDD5] pb-5">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-[#653819] uppercase">
                  <ShieldCheck className="h-4 w-4 text-[#006747]" />
                  <span>Funding Process &amp; Transparency</span>
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-[#1C1E21]">
                  How Old School&apos;s funding introductions work.
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                  We believe business owners deserve plain-English clarity about who assesses their
                  application, what is required, and how lending terms are set.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5EFEA] px-3.5 py-1.5 text-xs font-bold text-[#653819]">
                <Info className="h-3.5 w-3.5 text-[#C43B00]" />
                <span>Advisor &amp; Introducer Only</span>
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {FUNDING_DISCLOSURES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#E2DDD5] bg-[#F8F5F0]/75 p-4 sm:p-5"
                >
                  <h4 className="font-display text-base font-bold text-[#1C1E21]">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. ENGAGEMENT MODELS + CLIENT ENDORSEMENTS + FULL-WIDTH BOTTOM FORM */}
      <div className="mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        {/* 3 Engagement Models — Full-Width 3-Column Grid */}
        <section
          id="models"
          aria-labelledby="models-heading"
          className="scroll-mt-28"
        >
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#006747] uppercase">
              <span aria-hidden="true" className="h-[2px] w-6 bg-[#006747]" />
              <span>Engagement Architecture</span>
            </p>
            <h2
              id="models-heading"
              className="mt-3 font-display text-3xl leading-[1.08] font-extrabold text-[#1C1E21] sm:text-4xl"
            >
              Three structured ways to work with Old School.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Select an engagement model below to pre-select it in the
              partnership brief at the bottom of this page.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {PARTNERSHIP_MODELS.map((model) => {
              const isSelected = selectedModel === model.modelValue;
              return (
                <button
                  key={model.id}
                  type="button"
                  onClick={() => setSelectedModel(model.modelValue)}
                  aria-pressed={isSelected}
                  className={`flex h-full flex-col justify-between rounded-2xl border p-6 text-left transition-all cursor-pointer sm:p-7 ${
                    isSelected
                      ? "border-[#C43B00] bg-white shadow-sm ring-1 ring-[#C43B00]"
                      : "border-[#E2DDD5] bg-white hover:border-[#653819]/45"
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2DDD5] pb-3.5">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg font-display text-sm font-extrabold text-white"
                          style={{ backgroundColor: model.accent }}
                        >
                          {model.number}
                        </span>
                        <span className="text-[11px] font-bold tracking-[0.12em] text-[#653819] uppercase">
                          {model.tag}
                        </span>
                      </div>
                      {isSelected && (
                        <span className="rounded-full bg-[#FFF1EA] px-2.5 py-0.5 text-[10px] font-bold text-[#A63100] uppercase">
                          Selected
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold text-[#1C1E21]">
                      {model.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                      {model.subtitle}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2 border-t border-[#E2DDD5] pt-4">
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
                </button>
              );
            })}
          </div>
        </section>

        {/* Real Client Endorsements — Full Width */}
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
              className="hidden items-center gap-1 text-xs font-bold text-[#A63100] underline underline-offset-4 sm:inline-flex"
            >
              <span>Full Track Record</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {TESTIMONIALS.slice(0, 2).map((item) => (
              <blockquote
                key={item.company}
                className="card-editorial flex flex-col justify-between rounded-2xl border border-[#E2DDD5] bg-white p-6 sm:p-7"
              >
                <div>
                  <Quote className="h-5 w-5 text-[#C43B00]" strokeWidth={1.8} />
                  <p className="mt-3 font-display text-lg font-bold leading-snug text-[#1C1E21]">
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

        {/* FULL-WIDTH BOTTOM DIRECT LEADERSHIP BRIEF FORM */}
        <section
          id="partner-intake"
          aria-labelledby="partner-form-heading"
          className="scroll-mt-28"
        >
          <div className="rounded-3xl border border-[#E2DDD5] bg-white p-6 shadow-xs sm:p-10 lg:p-12">
            <div className="border-b border-[#E2DDD5] pb-6">
              <p className="text-xs font-bold tracking-[0.14em] text-[#653819] uppercase">
                Direct Leadership Brief · 1 Business Day Response
              </p>
              <h2
                id="partner-form-heading"
                className="mt-1.5 font-display text-2xl font-extrabold text-[#1C1E21] sm:text-3xl"
              >
                Discuss a Project or Partnership
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5563]">
                Your brief goes straight to{" "}
                <strong className="text-[#1C1E21]">
                  {SITE_CONFIG.contact.founderName}
                </strong>
                . Expect a direct response within one business day.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {PARTNERSHIP_MODELS.map((model) => {
                  const isSelected = selectedModel === model.modelValue;
                  return (
                    <button
                      key={`form-pill-${model.id}`}
                      type="button"
                      onClick={() => setSelectedModel(model.modelValue)}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                        isSelected
                          ? "border-[#2C180B] bg-[#2C180B] text-white"
                          : "border-[#E2DDD5] bg-[#F7F3EC] text-[#4B5563] hover:border-[#653819]/40 hover:text-[#1C1E21]"
                      }`}
                    >
                      {model.tag}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-7">
              <PartnerFundingForm
                key={selectedModel}
                defaultModel={selectedModel}
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2DDD5] pt-4 text-xs text-[#4B5563]">
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-[#C43B00]" strokeWidth={2} />
                <span>
                  Prefer a direct call?{" "}
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="font-semibold text-[#1C1E21] underline decoration-[#653819]/35 underline-offset-4 hover:text-[#C43B00]"
                  >
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </span>
              </span>
              <span>{SITE_CONFIG.contact.hours}</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
