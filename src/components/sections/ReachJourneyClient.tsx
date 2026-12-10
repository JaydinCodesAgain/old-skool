"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Users, Handshake } from "lucide-react";
import { ReachAcronymStorySection } from "@/components/sections/ReachAcronymStorySection";
import {
  EDITORIAL_EASE,
  MaskedTextLines,
  ScrollParallaxMedia,
} from "@/components/motion/MotionPrimitives";
import { trackEvent } from "@/lib/analytics";

function InteractiveCtaCard({
  children,
  className,
  glowColor,
  delay = 0,
  prefersReduced,
}: {
  children: React.ReactNode;
  className: string;
  glowColor: string;
  delay?: number;
  prefersReduced: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    cardRef.current.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    cardRef.current.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay, ease: EDITORIAL_EASE }}
      onMouseMove={handleMouseMove}
      className="group h-full"
    >
      <div
        ref={cardRef}
        style={{ "--cta-glow": glowColor } as React.CSSProperties}
        className={`relative h-full overflow-hidden rounded-2xl transition-[transform,box-shadow] duration-300 ease-out will-change-transform group-hover:-translate-y-1.5 group-hover:shadow-[0_24px_48px_-20px_rgba(28,14,6,0.45)] motion-reduce:group-hover:translate-y-0 ${className}`}
      >
        {!prefersReduced && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(340px circle at var(--mx, 50%) var(--my, 50%), var(--cta-glow), transparent 65%)",
            }}
          />
        )}
        <div className="relative z-10 flex h-full flex-col justify-between">
          {children}
        </div>
      </div>
    </motion.div>
  );
}

export function ReachJourneyClient() {
  const prefersReduced = Boolean(useReducedMotion());

  return (
    <div className="bg-[#F8F5F0] text-ink">
      {/* FULL-WIDTH PHOTOGRAPHIC HERO BANNER WITH PARALLAX */}
      <section
        aria-labelledby="reach-hero-heading"
        className="relative isolate flex min-h-[420px] w-full items-end overflow-hidden border-b border-brand-brown/40 bg-[#1E1108] text-[#F8F5F0] sm:min-h-[480px] lg:min-h-[520px]"
      >
        <ScrollParallaxMedia
          strength={18}
          disableOnMobile
          className="absolute inset-0 z-0 h-full w-full"
        >
          <Image
            src="/images/reach-community.jpg"
            alt="Cape Town community learners and youth participating in Old School's empowerment programme"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[68%_32%] sm:object-[62%_30%]"
          />
        </ScrollParallaxMedia>

        {/* Directional dark editorial scrim for crisp readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#1A0F07]/95 via-[#1A0F07]/72 to-[#1A0F07]/25 md:bg-gradient-to-r md:from-[#1A0F07]/95 md:via-[#1A0F07]/70 md:via-52% md:to-[#1A0F07]/18"
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#FFB085] uppercase"
            >
              <span aria-hidden="true" className="h-[2px] w-7 bg-brand-orange" />
              <span>Empowerment Programme · Cape Town</span>
            </motion.p>

            <h1
              id="reach-hero-heading"
              className="mt-4 font-display text-4xl leading-[1.06] font-extrabold text-white sm:text-5xl lg:text-[3.5rem]"
            >
              <MaskedTextLines
                delayStart={0.08}
                lines={[
                  <span key="r1">
                    Five connected stages from{" "}
                    <span className="text-[#FF8A4C]">local potential</span>
                  </span>,
                  <span
                    key="r2"
                    className="text-brand-green-soft underline decoration-brand-green decoration-4 underline-offset-8"
                  >
                    to sustainable earning.
                  </span>,
                ]}
              />
            </h1>
          </div>
        </div>
      </section>
      <section aria-labelledby="reach-purpose-heading" className="border-b border-brand-brown/15 bg-canvas">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-12 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div><h2 id="reach-purpose-heading" className="font-display text-3xl font-bold text-brand-brown">Community development, through real opportunity.</h2><p className="mt-4 leading-relaxed text-muted">R.E.A.C.H. is Old School’s broader social development programme. Its aim is to recruit locally, build practical skills, connect people with work and create sustainable earning opportunities, especially for unemployed and under-skilled people.</p></div>
          <div className="rounded-xl border border-border bg-white p-6"><h3 className="font-display text-xl font-bold">Looking for a learning pathway?</h3><p className="mt-3 text-sm leading-relaxed text-muted">The Academy is the learner-focused part of this approach. Enquire about eligibility, available training and placement arrangements before applying.</p><Link href="/academy" className="mt-4 inline-flex min-h-11 items-center gap-2 font-bold text-brand-green underline underline-offset-4">Explore the Academy <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link></div>
        </div>
      </section>


      {/* FLUID SCROLL-DRIVEN LETTER-BY-LETTER STORY */}
      <ReachAcronymStorySection />

      {/* DUAL CONVERSION CLOSE */}
      <section
        aria-labelledby="reach-cta-heading"
        className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <InteractiveCtaCard
            prefersReduced={prefersReduced}
            glowColor="rgba(255, 255, 255, 0.16)"
            className="border border-brand-orange-cta bg-brand-orange-cta p-7 text-white"
          >
            <div>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                <Users className="h-6 w-6 text-white" strokeWidth={1.8} />
              </span>
              <p className="mt-4 text-xs font-bold tracking-[0.14em] uppercase text-white/85">
                For Youth &amp; Parents (Grade 10+)
              </p>
              <h2
                id="reach-cta-heading"
                className="mt-1 font-display text-2xl font-extrabold sm:text-3xl"
              >
                Ready to start learning and working?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/90">
                Step into the Old School Business Development Academy. Explore
                all 5 practical tracks and submit your application in minutes.
              </p>
            </div>
            <div className="mt-6">
              <Link
                href="/academy#apply"
                onClick={() =>
                  trackEvent("pathway_card_click", {
                    destination: "/academy#apply",
                    sourcePage: "/reach",
                  })
                }
                className="btn-sheen inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-brown-dark px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-ink"
              >
                <span>Apply as a Learner</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={2}
                />
              </Link>
            </div>
          </InteractiveCtaCard>

          <InteractiveCtaCard
            prefersReduced={prefersReduced}
            delay={0.12}
            glowColor="rgba(254, 80, 0, 0.2)"
            className="border border-brand-brown-dark bg-brand-brown-dark p-7 text-[#F8F5F0]"
          >
            <div>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                <Handshake
                  className="h-6 w-6 text-brand-orange"
                  strokeWidth={1.8}
                />
              </span>
              <p className="mt-4 text-xs font-bold tracking-[0.14em] text-[#FF8A4C] uppercase">
                For Corporates, CSI &amp; Funders
              </p>
              <h3 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl">
                Sponsor a Learner Cohort
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F8F5F0]/80">
                Align your CSI, B-BBEE Skills Development, or social investment
                budget with real Cape Town workplaces and visible youth
                outcomes.
              </p>
            </div>
            <div className="mt-6">
              <Link
                href="/it-partnerships#partner-intake"
                onClick={() =>
                  trackEvent("pathway_card_click", {
                    destination: "/it-partnerships#partner-intake",
                    sourcePage: "/reach",
                  })
                }
                className="btn-sheen inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-green px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-green-light"
              >
                <span>Sponsor a Learner</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={2}
                />
              </Link>
            </div>
          </InteractiveCtaCard>
        </div>
      </section>
    </div>
  );
}
