"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import {
  EDITORIAL_EASE,
  MaskedTextLines,
  SPRING_PHYSICS,
  ScrollParallaxMedia,
} from "@/components/motion/MotionPrimitives";

interface StoryChapter {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  eyebrow: string;
  caption: string;
  href: string;
  linkLabel: string;
  accent: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
}

const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: "learn-skills",
    step: "01",
    title: "Learn skills",
    subtitle: "Academy & R.E.A.C.H. from Grade 10+",
    eyebrow: "Chapter 01 · Old School Academy & R.E.A.C.H.",
    caption:
      "Cape Town youth from Std 8 / Grade 10 upwards step into practical trade, business, and digital readiness alongside mentors.",
    href: "/academy",
    linkLabel: "Explore the Academy",
    accent: "#FE5000",
    image: "/images/reach-community.jpg",
    imageAlt:
      "Old School Academy learners and R.E.A.C.H. community cohort coming together in Cape Town",
    objectPosition: "object-center",
  },
  {
    id: "do-real-work",
    step: "02",
    title: "Do real work",
    subtitle: "Old S Green, HOP n Drop & GCWR crews",
    eyebrow: "Chapter 02 · Active Local Subsidiaries",
    caption:
      "Training moves straight onto live Cape Town client sites—delivering garden & property care, insured moves, and responsible clearing.",
    href: "/subsidiaries",
    linkLabel: "Meet the Operating Crews",
    accent: "#006747",
    image: "/images/greenery-team.jpg",
    imageAlt:
      "Uniformed Old S Green crew caring for a Cape Town residential garden and property",
    objectPosition: "object-[50%_26%]",
  },
  {
    id: "grow-businesses",
    step: "03",
    title: "Grow local businesses",
    subtitle: "SME advisory, practical IT & 5-day funding",
    eyebrow: "Chapter 03 · Commercial Execution & Capital",
    caption:
      "Hands-on commercial consulting, practical SME IT systems, and cashflow-conscious funding help local businesses grow and sustain the next intake.",
    href: "/it-partnerships",
    linkLabel: "Advisory, IT & Funding",
    accent: "#653819",
    image: "/images/hopndrop-team.jpg",
    imageAlt:
      "Smiling clients with a branded Hop and Drop Old School Business Partnership delivery box",
    objectPosition: "object-[50%_30%]",
  },
];

export function HomeEcosystemHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  const chapter = STORY_CHAPTERS[activeIndex] ?? STORY_CHAPTERS[0];

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % STORY_CHAPTERS.length);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      setActiveIndex(
        (prev) => (prev - 1 + STORY_CHAPTERS.length) % STORY_CHAPTERS.length
      );
    }
  };

  return (
    <section
      aria-labelledby="home-hero-heading"
      className="paper-grain relative border-b border-[#653819]/12 bg-[#F7F3EC]"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-10 pb-14 sm:px-6 sm:pt-14 sm:pb-18 lg:px-8 lg:pt-16 lg:pb-22">
        {/* QUIET EDITORIAL TOP HEADER — TEXT STAYS STEADY ON SCROLL */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              className="inline-flex items-center gap-2.5 text-[11px] font-bold tracking-[0.18em] text-[#653819] uppercase"
            >
              <span
                aria-hidden="true"
                className="h-[2px] w-7 bg-[#FE5000]"
              />
              <span>Cape Town · Old School Business Development</span>
            </motion.p>

            <h1
              id="home-hero-heading"
              className="mt-4 font-display text-[2.55rem] leading-[1.02] font-extrabold text-[#1C1E21] sm:text-[3.4rem] lg:text-[4rem]"
            >
              <MaskedTextLines
                delayStart={0.08}
                lines={[
                  <span key="l1">Building businesses.</span>,
                  <span
                    key="l2"
                    className="font-medium italic text-[#653819]"
                  >
                    Developing people.
                  </span>,
                  <span key="l3" className="text-[#FE5000]">
                    Creating opportunity.
                  </span>,
                ]}
              />
            </h1>
          </div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 lg:pb-1"
          >
            <p className="max-w-md text-base leading-relaxed text-[#4B5563] sm:text-[1.0625rem]">
              Traditional values paired with modern execution—uniting hands-on
              youth skills training, active Cape Town crews, and practical SME
              advisory under one roof.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#ecosystem"
                className="btn-sheen btn-tactile inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-[#FE5000] px-7 py-3 text-sm font-bold text-white shadow-[0_10px_24px_-8px_rgba(254,80,0,0.5)] transition-colors hover:bg-[#DC4400] sm:text-base"
              >
                <span>Explore What We Do</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
              </a>

              <Link
                href="/contact"
                onClick={() =>
                  trackEvent("pathway_card_click", {
                    destination: "/contact",
                    sourcePage: "/#hero",
                  })
                }
                className="btn-tactile inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#653819]/25 bg-white/80 px-6 py-3 text-sm font-bold text-[#1C1E21] transition-colors hover:border-[#1E1108] hover:bg-[#1E1108] hover:text-white sm:text-base"
              >
                <span>Work With Old School</span>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* WIDE PHOTOGRAPHIC CENTERPIECE — SUBTLE SCROLL PARALLAX + RESTRAINED SETTLE ZOOM */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.78, delay: 0.34, ease: EDITORIAL_EASE }}
          className="mt-10 sm:mt-12"
        >
          <div className="relative overflow-hidden rounded-3xl bg-[#1E1108] shadow-[0_26px_64px_-26px_rgba(44,24,11,0.28)] ring-1 ring-[#653819]/12">
            <ScrollParallaxMedia
              strength={22}
              className="aspect-[16/11] w-full sm:aspect-[16/9] lg:aspect-[21/9] lg:min-h-[450px]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={chapter.id}
                  initial={
                    prefersReduced
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0, scale: 1.06 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
                  transition={{
                    opacity: { duration: 0.5, ease: EDITORIAL_EASE },
                    scale: { duration: 1.65, ease: EDITORIAL_EASE },
                  }}
                  className="absolute inset-0"
                >
                  <Image
                    src={chapter.image}
                    alt={chapter.imageAlt}
                    fill
                    priority
                    sizes="(min-width: 1280px) 1216px, 100vw"
                    className={`object-cover ${chapter.objectPosition}`}
                  />
                </motion.div>
              </AnimatePresence>
            </ScrollParallaxMedia>

            {/* Quiet bottom editorial gradient scrim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#1A0F07]/88 via-[#1A0F07]/35 to-transparent"
            />

            {/* Editorial Caption + Direct Story Link */}
            <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-7 lg:p-9">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`caption-${chapter.id}`}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
                  className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
                >
                  <div className="max-w-2xl">
                    <span
                      className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-white/85 uppercase"
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: chapter.accent }}
                      />
                      <span>{chapter.eyebrow}</span>
                    </span>
                    <p className="mt-2 font-display text-lg leading-snug font-medium text-white sm:text-xl lg:text-[1.45rem]">
                      {chapter.caption}
                    </p>
                  </div>

                  <Link
                    href={chapter.href}
                    onClick={() =>
                      trackEvent("pathway_card_click", {
                        destination: chapter.href,
                        sourcePage: `/#hero-story-${chapter.id}`,
                      })
                    }
                    className="inline-flex min-h-10 shrink-0 items-center gap-1.5 self-start rounded-full border border-white/30 bg-white/12 px-4 py-2 text-xs font-bold text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#1C1E21] sm:self-end sm:text-sm"
                  >
                    <span>{chapter.linkLabel}</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* COMPACT 3-STEP STORY ARC MARKER (VISITOR-CONTROLLED, NO AUTO-CYCLE) */}
          <div
            role="tablist"
            aria-label="Old School Story Arc"
            onKeyDown={handleKeyDown}
            className="mt-6 grid grid-cols-1 border-t border-[#653819]/15 sm:grid-cols-3"
          >
            {STORY_CHAPTERS.map((stepItem, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={stepItem.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative flex flex-col pt-4 pb-2 text-left transition-colors cursor-pointer sm:pr-6 ${
                    idx > 0 ? "border-t border-[#653819]/10 sm:border-t-0" : ""
                  }`}
                >
                  {/* Active gliding chapter hairline */}
                  {isActive && (
                    <motion.span
                      layoutId="hero-story-rule"
                      transition={SPRING_PHYSICS}
                      aria-hidden="true"
                      className="absolute inset-x-0 -top-[1.5px] h-[2.5px] sm:right-6"
                      style={{ backgroundColor: stepItem.accent }}
                    />
                  )}

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-baseline gap-2.5">
                      <span
                        className="font-display text-xs font-bold tabular-nums transition-colors"
                        style={{
                          color: isActive ? stepItem.accent : "#653819",
                          opacity: isActive ? 1 : 0.55,
                        }}
                      >
                        {stepItem.step}
                      </span>
                      <span
                        className={`font-display text-lg font-bold transition-colors sm:text-xl ${
                          isActive
                            ? "text-[#1C1E21]"
                            : "text-[#1C1E21]/60 group-hover:text-[#1C1E21]"
                        }`}
                      >
                        {stepItem.title}
                      </span>
                    </div>

                    {idx < STORY_CHAPTERS.length - 1 && (
                      <ArrowRight
                        aria-hidden="true"
                        className="hidden h-4 w-4 shrink-0 text-[#653819]/35 sm:block"
                        strokeWidth={1.8}
                      />
                    )}
                  </div>

                  <span
                    className={`mt-1 text-xs leading-relaxed transition-colors sm:text-[13px] ${
                      isActive ? "text-[#4B5563]" : "text-[#4B5563]/65"
                    }`}
                  >
                    {stepItem.subtitle}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
