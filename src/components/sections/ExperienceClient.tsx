"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { TESTIMONIALS } from "@/data/experience";
import { SITE_CONFIG } from "@/data/site-config";
import { trackEvent } from "@/lib/analytics";
import {
  EDITORIAL_EASE,
  MaskedTextLines,
  ScrollParallaxMedia,
} from "@/components/motion/MotionPrimitives";

interface ClientProofEntry {
  id: string;
  client: string;
  sector: string;
  focus: string;
  author: string;
  quote: string;
  highlight: string;
}

const NAMED_CLIENT_PROOF: ClientProofEntry[] = [
  {
    id: "essence-hair-and-beauty",
    client: "Essence Hair & Beauty",
    sector: "Cape Town SME · Hair & Beauty",
    focus:
      "Hands-on business mentorship, client retention strategy, and practical cashflow support over several years of working together.",
    author: TESTIMONIALS[1].author,
    highlight: TESTIMONIALS[1].highlight,
    quote: TESTIMONIALS[1].quote,
  },
  {
    id: "jonathan-baartman-engineering",
    client: "Jonathan Baartman Engineering",
    sector: "SME · Engineering",
    focus:
      "Business development strategy, practical operational problem-solving, and deadline-driven commercial advisory.",
    author: TESTIMONIALS[0].author,
    highlight: TESTIMONIALS[0].highlight,
    quote: TESTIMONIALS[0].quote,
  },
  {
    id: "gearmaxbfn",
    client: "GEARMAXBFN (Pty) Ltd",
    sector: "Commercial Business",
    focus:
      "Strategic business consulting and commercial growth advisory built on direct follow-through.",
    author: TESTIMONIALS[2].author,
    highlight: TESTIMONIALS[2].highlight,
    quote: TESTIMONIALS[2].quote,
  },
];

const CAPE_TOWN_FIELD_WORK = [
  {
    id: "old-s-green",
    division: "Old S Green",
    image: "/images/greenery-team.jpg",
    objectPosition: "object-[50%_26%]",
    alt: "Old S Green crew maintaining a residential garden and home exterior in Cape Town",
    caption:
      "Residential garden care, lawn upkeep, irrigation, and exterior home maintenance across Cape Town.",
    href: "/services/old-s-green#service-quote",
    detailHref: "/services/old-s-green",
  },
  {
    id: "hop-n-drop",
    division: "HOP n Drop",
    image: "/images/hopndrop-team.jpg",
    objectPosition: "object-[50%_22%]",
    alt: "HOP n Drop moving box during a residential relocation",
    caption:
      "Home moves, office relocations, and scheduled business deliveries across the Western Cape.",
    href: "/services/hop-n-drop#service-quote",
    detailHref: "/services/hop-n-drop",
  },
  {
    id: "old-school-gcwr",
    division: "Old School GCWR & Waste Recycling",
    image: "/images/gcwr-team.jpg",
    objectPosition: "object-[50%_38%]",
    alt: "Old School GCWR crew clearing a residential garage and loading sorted waste",
    caption:
      "Garage clear-outs, non-building rubble removal, eWaste handling, and responsible waste sorting for homes and sites.",
    href: "/services/gcwr#service-quote",
    detailHref: "/services/gcwr",
  },
] as const;

const COMMUNITY_COLLABORATIONS = [
  {
    id: "rlabs",
    name: "RLabs",
    role: "Community collaboration",
    description:
      "Working alongside Cape Town's community innovation hub on youth development, digital readiness, and bridging skills workshops into practical workplace confidence.",
  },
  {
    id: "soar-soak",
    name: "SOAR / SOAK",
    role: "Community collaboration",
    description:
      "Collaborating on structured personal and work-readiness coaching to help open hands-on trade and business pathways for under-served youth in Cape Town.",
  },
  {
    id: "reach",
    name: "R.E.A.C.H. Programme",
    role: "Old School's internal pathway",
    description:
      "Our five-stage empowerment model—Recruit Locally, Equip with Skills, Activate through Real Work, Create Sustainable Earning, and Hand Value Back—connecting learners from Grade 10+ into supervised jobs inside Old S Green, HOP n Drop, and Old School GCWR.",
    href: "/reach",
    linkLabel: "See how R.E.A.C.H. works",
  },
];

const SHORT_TIMELINE = [
  {
    phase: "Foundation",
    title: "Old School Business Development launches in Cape Town",
    detail:
      "Charles Carstens establishes Old School to support SMEs and founders with honest business analysis, sales structure, and practical problem-solving.",
  },
  {
    phase: "Community",
    title: "R.E.A.C.H. and local collaborations take shape",
    detail:
      "Designs the R.E.A.C.H. pathway for local youth from Grade 10 upwards and collaborates with community organisations including RLabs and SOAR / SOAK.",
  },
  {
    phase: "Operations",
    title: "Operating crews built as real workplaces",
    detail:
      "Launches Old S Green (greenery & home maintenance), HOP n Drop (logistics & moves), and Old School GCWR (garage & waste clearing) so training pairs directly with real client work.",
  },
  {
    phase: "Today",
    title: "Business support, local crews, and the Academy under one roof",
    detail:
      "Continues advising South African businesses on strategy, practical IT, and flexible funding introductions while running local crews and youth skills training.",
  },
];

export function ExperienceClient() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="bg-[#F7F3EC] text-[#1C1E21]">
      {/* 1. FULL-WIDTH PHOTOGRAPHIC HERO BANNER WITH PARALLAX */}
      <section
        aria-labelledby="experience-heading"
        className="relative isolate flex min-h-[430px] w-full items-end overflow-hidden border-b border-[#653819]/25 bg-[#1E1108] text-white sm:min-h-[490px] lg:min-h-[530px]"
      >
        <ScrollParallaxMedia
          strength={18}
          disableOnMobile
          className="absolute inset-0 z-0 h-full w-full"
        >
          <Image
            src="/images/greenery-team.jpg"
            alt="Old S Green crew maintaining a Cape Town residential garden and home exterior"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[66%_26%] sm:object-[60%_26%]"
          />
        </ScrollParallaxMedia>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#1A0F07]/95 via-[#1A0F07]/74 to-[#1A0F07]/28 md:bg-gradient-to-r md:from-[#1A0F07]/95 md:via-[#1A0F07]/72 md:via-52% md:to-[#1A0F07]/18"
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#FFB085] uppercase"
            >
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#FE5000]" />
              <span>Experience &amp; Track Record</span>
            </motion.p>

            <h1
              id="experience-heading"
              className="mt-4 font-display text-4xl leading-[1.06] font-extrabold text-white sm:text-5xl lg:text-[3.4rem]"
            >
              <MaskedTextLines
                delayStart={0.08}
                lines={[<span key="ex1">Our work in Cape Town.</span>]}
              />
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: EDITORIAL_EASE }}
              className="mt-4 max-w-xl text-base leading-relaxed text-[#F7F3EC]/90 sm:text-lg"
            >
              {SITE_CONFIG.contact.founderName} advises small and medium
              businesses directly on strategy, problem-solving, and staying
              steady through tough seasons—while our local crews and community
              collaborations connect Cape Town youth to real work.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32, ease: EDITORIAL_EASE }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <a
                href="#client-proof"
                className="btn-tactile inline-flex min-h-12 items-center gap-2 rounded-full bg-[#C43B00] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-black/25 transition-colors hover:bg-[#A63100]"
              >
                <span>Named client proof</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
              </a>
              <a
                href="#partners"
                className="btn-tactile inline-flex min-h-12 items-center gap-2 rounded-full border border-white/40 bg-[#1A0F07]/45 px-6 py-3 text-sm font-bold text-white backdrop-blur-xs transition-colors hover:border-white hover:bg-white hover:text-[#1C1E21]"
              >
                <span>Community collaborations</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. NAMED CLIENT PROOF — IMMEDIATELY AFTER INTRO */}
      <section
        id="client-proof"
        aria-labelledby="client-proof-heading"
        className="scroll-mt-28 border-b border-[#653819]/15 bg-white"
      >
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.16em] text-[#C43B00] uppercase">
              Client Proof
            </p>
            <h2
              id="client-proof-heading"
              className="mt-2 font-display text-3xl leading-[1.1] font-extrabold text-[#1C1E21] sm:text-4xl"
            >
              Named South African businesses we&apos;ve advised.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Confirmed advisory focus paired directly with each client&apos;s
              own words.
            </p>
          </div>

          <div className="mt-10 divide-y divide-[#653819]/15 border-t border-b border-[#653819]/15">
            {NAMED_CLIENT_PROOF.map((entry, idx) => (
              <motion.article
                key={entry.id}
                initial={prefersReduced ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.06,
                  ease: EDITORIAL_EASE,
                }}
                className="grid grid-cols-1 gap-6 py-9 sm:py-11 lg:grid-cols-12 lg:gap-10"
              >
                {/* Left: Client Identity & Confirmed Advisory Focus */}
                <div className="lg:col-span-5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-2xl font-extrabold text-[#C43B00] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="text-xs font-bold tracking-[0.12em] text-[#653819] uppercase">
                      {entry.sector}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#1C1E21] sm:text-[1.65rem]">
                    {entry.client}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                    <strong className="font-semibold text-[#1C1E21]">
                      Advisory focus:{" "}
                    </strong>
                    {entry.focus}
                  </p>
                </div>

                {/* Right: Attributed Verbatim Client Excerpt */}
                <blockquote className="border-l-2 border-[#C43B00] pl-5 lg:col-span-7 lg:pl-7">
                  <p className="font-display text-xl leading-snug font-semibold text-[#1C1E21] sm:text-2xl">
                    &ldquo;{entry.highlight}&rdquo;
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#374151] sm:text-base">
                    &ldquo;{entry.quote}&rdquo;
                  </p>
                  <footer className="mt-4 text-xs font-bold tracking-[0.06em] text-[#653819] uppercase">
                    — {entry.author}, {entry.client}
                  </footer>
                </blockquote>
              </motion.article>
            ))}
          </div>

          {/* Direct CTA right after client stories */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-[#653819]/15 bg-[#F7F3EC] px-6 py-6 sm:px-8">
            <div className="max-w-lg">
              <p className="font-display text-xl font-bold text-[#1C1E21]">
                Running an SME in Cape Town?
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">
                Speak directly with Charles about business strategy, practical
                IT systems, or flexible funding introductions.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/it-partnerships#partner-intake"
                onClick={() =>
                  trackEvent("pathway_card_click", {
                    destination: "/it-partnerships#partner-intake",
                    sourcePage: "/experience#client-proof",
                  })
                }
                className="btn-tactile inline-flex min-h-12 items-center gap-2 rounded-full bg-[#C43B00] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#A63100]"
              >
                <span>Talk to Charles about your business</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
              </Link>
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="inline-flex min-h-11 items-center gap-2 px-1 text-sm font-bold text-[#1C1E21] underline decoration-[#653819]/35 underline-offset-4 hover:text-[#C43B00]"
              >
                <Phone className="h-4 w-4 text-[#C43B00]" strokeWidth={2} />
                <span>{SITE_CONFIG.contact.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VISUAL FIELD WORK STRIP — OUR OPERATING CREWS IN CAPE TOWN */}
      <section
        aria-labelledby="field-work-heading"
        className="border-b border-[#653819]/15 bg-[#EFE8DC]"
      >
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.16em] text-[#653819] uppercase">
                On the Ground
              </p>
              <h2
                id="field-work-heading"
                className="mt-1.5 font-display text-3xl leading-[1.1] font-extrabold text-[#1C1E21]"
              >
                Everyday work across our Cape Town service crews.
              </h2>
            </div>
            <Link
              href="/subsidiaries"
              className="inline-flex min-h-10 items-center gap-1.5 text-sm font-bold text-[#C43B00] underline decoration-[#C43B00]/40 underline-offset-4 transition-colors hover:text-[#A63100]"
            >
              <span>Explore service divisions</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CAPE_TOWN_FIELD_WORK.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.58,
                  delay: idx * 0.08,
                  ease: EDITORIAL_EASE,
                }}
                className="group h-full"
              >
                <figure className="flex h-full flex-col overflow-hidden rounded-xl border border-[#653819]/15 bg-white transition-[transform,box-shadow] duration-300 ease-out group-hover:-translate-y-1 group-hover:shadow-md">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#2C180B]">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 768px) 360px, 100vw"
                      className={`object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${item.objectPosition}`}
                    />
                  </div>
                  <figcaption className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <p className="font-display text-lg font-bold text-[#1C1E21]">
                        {item.division}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">
                        {item.caption}
                      </p>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-4">
                      <Link
                        href={item.href}
                        className="inline-flex min-h-9 items-center gap-1.5 text-xs font-bold text-[#C43B00] underline decoration-[#C43B00]/35 underline-offset-4 hover:text-[#A63100]"
                      >
                        <span>Request a quote</span>
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                      </Link>
                      <Link
                        href={item.detailHref}
                        className="inline-flex min-h-9 items-center gap-1 text-xs font-semibold text-[#653819] hover:text-[#1C1E21]"
                      >
                        <span>Division details</span>
                      </Link>
                    </div>
                  </figcaption>
                </figure>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. COMMUNITY WORK & COLLABORATIONS (#partners anchor preserved) */}
      <section
        id="partners"
        aria-labelledby="community-partners-heading"
        className="scroll-mt-32 border-b border-[#653819]/15 bg-[#F7F3EC]"
      >
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-[0.16em] text-[#006747] uppercase">
                Community Work
              </p>
              <h2
                id="community-partners-heading"
                className="mt-2 font-display text-3xl leading-[1.1] font-extrabold text-[#1C1E21] sm:text-4xl"
              >
                Collaborations around youth skills and R.E.A.C.H.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#374151] sm:text-base">
                RLabs and SOAR / SOAK are community collaborators—not paying
                commercial clients. Alongside our internal R.E.A.C.H. programme,
                these relationships focus on connecting local Cape Town youth to
                practical coaching and supervised work.
              </p>
            </div>

            <div className="lg:col-span-5">
              <figure className="overflow-hidden rounded-xl border border-[#006747]/20 bg-white">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#004630]">
                  <Image
                    src="/images/reach-community.jpg"
                    alt="Community youth development and teamwork representing the R.E.A.C.H. pathway"
                    fill
                    sizes="(min-width: 1024px) 440px, 100vw"
                    className="object-cover object-center"
                  />
                </div>
                <figcaption className="border-t border-[#E2DDD5] px-4 py-2.5 text-xs text-[#4B5563]">
                  Youth readiness and local skills pathways through R.E.A.C.H.
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="mt-10 divide-y divide-[#653819]/15 border-t border-b border-[#653819]/15">
            {COMMUNITY_COLLABORATIONS.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 gap-3 py-7 sm:py-8 lg:grid-cols-12 lg:gap-10"
              >
                <div className="lg:col-span-4">
                  <h3 className="font-display text-2xl font-bold text-[#1C1E21]">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs font-bold tracking-[0.1em] text-[#006747] uppercase">
                    {item.role}
                  </p>
                </div>

                <div className="lg:col-span-8">
                  <p className="text-sm leading-relaxed text-[#374151] sm:text-base">
                    {item.description}
                  </p>
                  {item.href && item.linkLabel && (
                    <Link
                      href={item.href}
                      className="mt-3 inline-flex min-h-10 items-center gap-1.5 text-sm font-bold text-[#006747] underline decoration-[#006747]/40 underline-offset-4 transition-colors hover:text-[#1C1E21]"
                    >
                      <span>{item.linkLabel}</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={2} />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Direct CTA right after community section */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-[#006747]/20 bg-white px-6 py-6 sm:px-8">
            <div className="max-w-lg">
              <p className="font-display text-xl font-bold text-[#1C1E21]">
                Sponsor learner training in Cape Town.
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">
                Explore practical cohort sponsorships or workplace training
                collaborations with Old School.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/it-partnerships#models"
                onClick={() =>
                  trackEvent("pathway_card_click", {
                    destination: "/it-partnerships#models",
                    sourcePage: "/experience#partners",
                  })
                }
                className="btn-tactile inline-flex min-h-12 items-center gap-2 rounded-full bg-[#006747] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#005238]"
              >
                <span>Discuss a training partnership</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
              </Link>
              <a
                href={SITE_CONFIG.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_cta_click", {
                    sourcePage: "/experience#partners",
                  })
                }
                className="inline-flex min-h-11 items-center gap-2 px-1 text-sm font-bold text-[#1C1E21] underline decoration-[#653819]/35 underline-offset-4 hover:text-[#006747]"
              >
                <MessageCircle className="h-4 w-4 text-[#006747]" strokeWidth={2} />
                <span>WhatsApp Charles</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SHORTENED STATIC COMPANY TIMELINE — WARM ESPRESSO CONTRAST BAND */}
      <section
        aria-labelledby="timeline-heading"
        className="bg-[#2C180B] text-white"
      >
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.16em] text-[#FF8A4C] uppercase">
              How Old School Grew
            </p>
            <h2
              id="timeline-heading"
              className="mt-2 font-display text-3xl leading-[1.1] font-extrabold text-white"
            >
              From SME consulting to operating crews and training.
            </h2>
          </div>

          <ol className="mt-9 divide-y divide-white/15 border-t border-b border-white/15">
            {SHORT_TIMELINE.map((step, idx) => (
              <li
                key={step.phase}
                className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-8"
              >
                <div className="sm:col-span-3">
                  <span className="text-xs font-bold tracking-[0.14em] text-[#FF8A4C] uppercase tabular-nums">
                    0{idx + 1} · {step.phase}
                  </span>
                </div>
                <div className="sm:col-span-9">
                  <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#F7F3EC]/80">
                    {step.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
