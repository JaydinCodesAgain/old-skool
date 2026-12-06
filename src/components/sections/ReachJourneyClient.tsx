"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useSpring } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  Check,
  RefreshCcw,
  Users,
  Handshake,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ReachAcronymStorySection } from "@/components/sections/ReachAcronymStorySection";
import { trackEvent } from "@/lib/analytics";
import { SPRING_PHYSICS } from "@/components/motion/MotionPrimitives";

interface ReachNarrativeStage {
  letter: "R" | "E" | "A" | "C" | "H";
  id: string;
  number: string;
  title: string;
  subtitle: string;
  lead: string;
  narrative: string;
  points: string[];
  transitionNote: string;
  accent: string;
  surfaceBg: string;
  darkSurface?: boolean;
  image?: string;
  imageAlt?: string;
  highlightStrip?: { label: string; value: string }[];
  subsidiaryShowcase?: boolean;
}

const REACH_STAGES: ReachNarrativeStage[] = [
  {
    letter: "R",
    id: "stage-r",
    number: "01",
    title: "Recruit Locally",
    subtitle: "Finding community talent from Std 8 / Grade 10+",
    lead: "Opportunity should not require a university degree or an hour-long commute before someone gets a fair start.",
    narrative:
      "R.E.A.C.H. begins inside Cape Town neighbourhoods by welcoming motivated youth and community members from Std 8 / Grade 10 upwards. Local recruitment removes artificial barriers, honours character and willingness to learn, and anchors economic opportunity close to home.",
    points: [
      "Open to motivated learners from Std 8 / Grade 10, Grade 11, Matric, and post-school.",
      "Prioritises unemployed or under-skilled local youth who are ready to show up and work.",
      "Simple onboarding via application or WhatsApp — no intimidating paperwork maze.",
    ],
    transitionNote: "Once recruited, learners move straight into practical skills.",
    accent: "#653819",
    surfaceBg: "#FFFFFF",
    image: "/images/reach-community.jpg",
    imageAlt: "Local Cape Town community members recruited into R.E.A.C.H.",
    highlightStrip: [
      { label: "Entry Point", value: "Std 8 / Grade 10+" },
      { label: "Focus", value: "Cape Town Communities" },
      { label: "Selection", value: "Attitude & Reliability" },
    ],
  },
  {
    letter: "E",
    id: "stage-e",
    number: "02",
    title: "Equip with Skills",
    subtitle: "Structured, practical business and trade education",
    lead: "Active, hands-on training built around real tools, real client standards, and zero classroom filler.",
    narrative:
      "Inside the Old School Business Development Academy, learners build transferable skills across five operational tracks: Business Development & Work Readiness, Agriculture & Maintenance, Logistics & Moving, Cleaning & Recycling Operations, and IT Basics. Every module prepares people to deliver work paying customers respect.",
    points: [
      "Old-school work readiness: punctuality, honesty, safety, and client communication.",
      "Practical trade & operational modules taught through workshops and digital check-ins.",
      "Business fundamentals including job scoping, quoting discipline, and digital admin.",
    ],
    transitionNote: "Skills only stick when applied — so learning moves immediately into live work.",
    accent: "#FE5000",
    surfaceBg: "#FFF1EA",
    highlightStrip: [
      { label: "Tracks", value: "5 Applied Career Tracks" },
      { label: "Format", value: "Hands-On + Digital Modules" },
      { label: "Standard", value: "Client-Ready Craftsmanship" },
    ],
  },
  {
    letter: "A",
    id: "stage-a",
    number: "03",
    title: "Activate through Real Work",
    subtitle: "The turning point: moving from learning → doing",
    lead: "Because Old School runs active operating subsidiaries, learners do not wait around for hypothetical internships.",
    narrative:
      "This is the heartbeat of R.E.A.C.H. Learners step onto live client sites alongside experienced crew leads inside Old S Green, HOP n Drop, Old School GCWR, and partner SMEs. Real deadlines, real customers, real supervision, and real pride in finished work turn raw capability into workplace confidence.",
    points: [
      "Direct on-the-job placement inside active Old School operating crews.",
      "Field mentorship covering quality checklists, safety, and client handovers.",
      "Immediate feedback loops that sharpen both technical skill and personal reliability.",
    ],
    transitionNote: "Consistent real work opens the door to dependable income.",
    accent: "#006747",
    surfaceBg: "#2C180B",
    darkSurface: true,
    subsidiaryShowcase: true,
    highlightStrip: [
      { label: "Shift", value: "Learning → Doing" },
      { label: "Environment", value: "Live Client Projects" },
      { label: "Supervision", value: "Experienced Field Leads" },
    ],
  },
  {
    letter: "C",
    id: "stage-c",
    number: "04",
    title: "Create Sustainable Earning",
    subtitle: "Turning capability into dependable economic participation",
    lead: "Real dignity comes from earning fairly for valuable work — not from one-off charity handouts.",
    narrative:
      "As learners prove their reliability on live jobs, practical skill translates into structured earning potential, repeat subsidiary work, permanent employment pathways, or the commercial grounding needed to build independent micro-enterprises.",
    points: [
      "Fair, transparent compensation tied directly to real work completed.",
      "Ongoing work opportunities across growing residential and commercial contracts.",
      "Clear growth ladders from trainee operator to team lead, specialist, or entrepreneur.",
    ],
    transitionNote: "Stable earners strengthen their families — and lift the next generation.",
    accent: "#006747",
    surfaceBg: "#E6F2EE",
    image: "/images/hopndrop-office.jpg",
    imageAlt: "Structured commercial workspace representing sustainable earning and career growth",
    highlightStrip: [
      { label: "Outcome", value: "Dependable Income" },
      { label: "Trajectory", value: "Operator → Lead → Enterprise" },
      { label: "Philosophy", value: "Economic Participation" },
    ],
  },
  {
    letter: "H",
    id: "stage-h",
    number: "05",
    title: "Hand Value Back",
    subtitle: "Mentorship, local pride, and restarting the cycle",
    lead: "R.E.A.C.H. does not end with one paycheck. It loops H straight back into R.",
    narrative:
      "Graduates who grew through the ecosystem become the mentors, field supervisors, and role models guiding the next local cohort. Simultaneously, dependable local services improve neighbourhoods and commercial revenue fuels the next Academy intake.",
    points: [
      "Experienced operators mentor incoming Std 8 / Grade 10+ recruits on live sites.",
      "Household earnings circulate back into local Cape Town neighbourhoods.",
      "A self-reinforcing culture of workmanship, integrity, and shared responsibility.",
    ],
    transitionNote: "H connects directly back to R — turning an acronym into a living cycle.",
    accent: "#FE5000",
    surfaceBg: "#F5EFEA",
    highlightStrip: [
      { label: "Mentorship", value: "Graduates Guide New Recruits" },
      { label: "Impact", value: "Neighbourhood-Level Upliftment" },
      { label: "Cycle", value: "H Feeds Back Into R" },
    ],
  },
];

export function ReachJourneyClient() {
  const [activeLetter, setActiveLetter] = useState<string>("R");
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.2", "end 0.85"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sections = REACH_STAGES.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const matched = REACH_STAGES.find(
            (s) => s.id === visible[0].target.id
          );
          if (matched) setActiveLetter(matched.letter);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.15, 0.4, 0.65],
      }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const jumpToStage = (id: string, letter: string) => {
    setActiveLetter(letter);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="bg-[#F8F5F0] text-[#1C1E21]">
      {/* CINEMATIC EDITORIAL HERO */}
      <section className="relative border-b border-[#653819]/40 bg-[#2C180B] text-[#F8F5F0]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-3 border border-white/15 bg-white/95 px-3 py-1.5 rounded-md">
                <BrandLogo
                  variant="reach"
                  className="h-8 w-auto"
                  imgClassName="h-8 w-auto"
                />
                <span className="border-l border-[#E2DDD5] pl-3 text-[11px] font-bold tracking-[0.14em] text-[#653819] uppercase">
                  Empowerment Programme
                </span>
              </div>

              <h1 className="mt-6 font-display text-4xl leading-[1.06] font-extrabold text-white sm:text-5xl lg:text-[3.4rem]">
                Five connected stages from{" "}
                <span className="text-[#FE5000]">local potential</span> to{" "}
                <span className="text-[#E6F2EE] underline decoration-[#006747] decoration-4 underline-offset-8">
                  sustainable earning.
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F8F5F0]/80 sm:text-lg">
                R.E.A.C.H. is Old School&apos;s continuous human development
                model. It recruits local youth from Std 8 / Grade 10+, equips
                them with practical business and trade skills, activates them
                inside real operating businesses, and builds a cycle where
                graduates hand value back to their communities.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => jumpToStage("stage-r", "R")}
                  className="btn-tactile inline-flex min-h-12 items-center gap-2 rounded-sm bg-[#C43B00] px-6 py-3 text-sm font-bold text-white hover:bg-[#A63100] cursor-pointer"
                >
                  <span>Begin the Journey</span>
                  <ArrowDown className="h-4 w-4" strokeWidth={2} />
                </button>
                <Link
                  href="/academy#apply"
                  className="btn-tactile inline-flex min-h-12 items-center gap-2 rounded-sm border border-white/30 bg-white/8 px-5 py-3 text-sm font-bold text-white hover:bg-white hover:text-[#1C1E21]"
                >
                  <span>Apply as a Learner</span>
                </Link>
              </div>
            </div>

            {/* Interactive Acronym Overview Matrix */}
            <div className="lg:col-span-5">
              <div className="border border-white/15 bg-[#653819]/25 p-5 sm:p-6">
                <p className="text-[11px] font-bold tracking-[0.16em] text-[#FE5000] uppercase">
                  Jump to any stage
                </p>
                <div className="mt-3 divide-y divide-white/12">
                  {REACH_STAGES.map((stage) => (
                    <button
                      key={stage.letter}
                      type="button"
                      onClick={() => jumpToStage(stage.id, stage.letter)}
                      className="group flex min-h-12 w-full items-center justify-between gap-4 py-3 text-left transition-colors hover:text-[#FE5000] cursor-pointer"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-display text-2xl font-extrabold text-[#FE5000] w-6">
                          {stage.letter}
                        </span>
                        <div>
                          <span className="block text-sm font-bold text-white group-hover:text-[#FE5000]">
                            {stage.title}
                          </span>
                          <span className="block text-xs text-[#F8F5F0]/70">
                            {stage.subtitle}
                          </span>
                        </div>
                      </div>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-white/40 transition-transform group-hover:translate-x-1 group-hover:text-[#FE5000]"
                        strokeWidth={2}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDITORIAL ACRONYM TEXT-REVEAL STORY SECTION */}
      <ReachAcronymStorySection onJumpToStage={jumpToStage} />

      {/* MOBILE STICKY HORIZONTAL R-E-A-C-H PROGRESS BAR */}
      <div className="sticky top-16 z-30 border-b border-[#E2DDD5] bg-[#F8F5F0] px-4 py-2.5 lg:hidden">
        <div className="mx-auto flex max-w-md items-center justify-between gap-1">
          {REACH_STAGES.map((stage) => {
            const isActive = activeLetter === stage.letter;
            return (
              <button
                key={stage.letter}
                type="button"
                onClick={() => jumpToStage(stage.id, stage.letter)}
                aria-current={isActive ? "step" : undefined}
                className={`flex min-h-11 flex-1 items-center justify-center rounded-sm border text-sm font-display font-extrabold transition-colors cursor-pointer ${
                  isActive
                    ? "border-[#C43B00] bg-[#C43B00] text-white"
                    : "border-[#E2DDD5] bg-white text-[#653819]"
                }`}
              >
                {stage.letter}
              </button>
            );
          })}
        </div>
      </div>

      {/* MAIN STICKY RAIL + CONTINUOUS STORYTELLING JOURNEY */}
      <div
        ref={containerRef}
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* LEFT STICKY R-E-A-C-H RAIL (Desktop) */}
          <aside
            aria-label="R.E.A.C.H. Journey Progress"
            className="hidden lg:col-span-3 lg:block"
          >
            <div className="sticky top-28 border border-[#E2DDD5] bg-white p-5">
              <div className="flex items-center justify-between border-b border-[#E2DDD5] pb-3">
                <span className="text-[11px] font-bold tracking-[0.14em] text-[#653819] uppercase">
                  Journey Stage
                </span>
                <span className="font-display text-sm font-extrabold text-[#FE5000]">
                  {activeLetter} / R.E.A.C.H.
                </span>
              </div>

              <div className="relative mt-5 pl-5">
                {/* Vertical Scroll Track */}
                <div
                  aria-hidden="true"
                  className="absolute top-2 bottom-2 left-1.5 w-[2px] bg-[#E2DDD5]"
                >
                  <motion.div
                    style={{ scaleY: smoothProgress, transformOrigin: "top" }}
                    className="h-full w-full bg-[#FE5000]"
                  />
                </div>

                <nav className="space-y-3">
                  {REACH_STAGES.map((stage) => {
                    const isActive = activeLetter === stage.letter;
                    return (
                      <button
                        key={stage.letter}
                        type="button"
                        onClick={() => jumpToStage(stage.id, stage.letter)}
                        aria-current={isActive ? "step" : undefined}
                        className={`group flex w-full items-center gap-3 rounded-md border px-3 py-2.5 text-left transition-all cursor-pointer ${
                          isActive
                            ? "border-[#FE5000] bg-[#FFF1EA] shadow-2xs"
                            : "border-transparent hover:border-[#E2DDD5] hover:bg-[#F8F5F0]"
                        }`}
                      >
                        <motion.span
                          animate={{ scale: isActive ? 1.15 : 1 }}
                          transition={SPRING_PHYSICS}
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md font-display text-xl font-extrabold ${
                            isActive
                              ? "bg-[#C43B00] text-white"
                              : "bg-[#F5EFEA] text-[#653819] group-hover:bg-[#2C180B] group-hover:text-white"
                          }`}
                        >
                          {stage.letter}
                        </motion.span>
                        <div className="min-w-0">
                          <span
                            className={`block truncate text-sm font-bold ${
                              isActive ? "text-[#1C1E21]" : "text-[#4B5563]"
                            }`}
                          >
                            {stage.title}
                          </span>
                          <span className="block text-[11px] text-[#653819]">
                            Stage {stage.number}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="mt-5 border-t border-[#E2DDD5] pt-4">
                <button
                  type="button"
                  onClick={() => jumpToStage("reach-cycle", "H")}
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#006747] hover:text-[#FE5000] cursor-pointer"
                >
                  <RefreshCcw className="h-3.5 w-3.5" strokeWidth={2} />
                  <span>See how H reconnects to R</span>
                </button>
              </div>
            </div>
          </aside>

          {/* RIGHT CONTINUOUS NARRATIVE CHAPTERS */}
          <div className="space-y-10 lg:col-span-9">
            {REACH_STAGES.map((stage) => (
              <section
                key={stage.id}
                id={stage.id}
                aria-labelledby={`${stage.id}-title`}
                style={{ backgroundColor: stage.surfaceBg }}
                className={`scroll-mt-32 border p-6 sm:p-8 lg:p-10 ${
                  stage.darkSurface
                    ? "border-[#653819] text-[#F8F5F0]"
                    : "border-[#E2DDD5] text-[#1C1E21]"
                }`}
              >
                {/* Chapter Top Row */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-current/15 pb-6">
                  <div className="flex items-start gap-4 sm:gap-5">
                    <div
                      className="flex h-14 w-14 shrink-0 items-center justify-center font-display text-4xl font-extrabold text-white sm:h-16 sm:w-16 sm:text-5xl"
                      style={{ backgroundColor: stage.accent }}
                    >
                      {stage.letter}
                    </div>
                    <div>
                      <p
                        className="text-xs font-bold tracking-[0.14em] uppercase"
                        style={{
                          color: stage.darkSurface ? "#FE5000" : stage.accent,
                        }}
                      >
                        Stage {stage.number} of 05 · {stage.subtitle}
                      </p>
                      <h2
                        id={`${stage.id}-title`}
                        className={`mt-1 font-display text-3xl font-extrabold sm:text-4xl ${
                          stage.darkSurface ? "text-white" : "text-[#1C1E21]"
                        }`}
                      >
                        {stage.title}
                      </h2>
                    </div>
                  </div>
                </div>

                {/* Narrative Body */}
                <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div
                    className={
                      stage.image ? "lg:col-span-7" : "lg:col-span-12"
                    }
                  >
                    <p
                      className={`font-display text-xl leading-snug font-bold sm:text-2xl ${
                        stage.darkSurface ? "text-[#FFF1EA]" : "text-[#653819]"
                      }`}
                    >
                      {stage.lead}
                    </p>

                    <p
                      className={`mt-4 text-sm leading-relaxed sm:text-base ${
                        stage.darkSurface
                          ? "text-[#F8F5F0]/85"
                          : "text-[#4B5563]"
                      }`}
                    >
                      {stage.narrative}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {stage.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm font-medium leading-relaxed"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0"
                            style={{
                              color: stage.darkSurface
                                ? "#FE5000"
                                : stage.accent,
                            }}
                            strokeWidth={2.5}
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {stage.image && (
                    <div className="lg:col-span-5">
                      <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#E2DDD5] bg-[#2C180B]">
                        <Image
                          src={stage.image}
                          alt={stage.imageAlt || stage.title}
                          fill
                          sizes="(min-width: 1024px) 380px, 100vw"
                          className="object-cover"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* SPECIAL STAGE A SHOWCASE: REAL WORK INSIDE OPERATING SUBSIDIARIES */}
                {stage.subsidiaryShowcase && (
                  <div className="mt-8 border-t border-white/15 pt-7">
                    <p className="text-xs font-bold tracking-[0.14em] text-[#FE5000] uppercase">
                      Where Learning Becomes Doing — Active Subsidiary Placements
                    </p>
                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                      {[
                        {
                          name: "Old S Green",
                          role: "Garden care, tree felling, irrigation & home maintenance crews",
                          image: "/images/greenery-team.jpg",
                          accent: "#006747",
                        },
                        {
                          name: "HOP n Drop",
                          role: "Insured office moves, careful loading & B2B delivery logistics",
                          image: "/images/hopndrop-team.jpg",
                          accent: "#FE5000",
                        },
                        {
                          name: "Old School GCWR",
                          role: "Garage clear-outs, deep degreasing, waste & eWaste sorting",
                          image: "/images/gcwr-team.jpg",
                          accent: "#653819",
                        },
                      ].map((crew) => (
                        <div
                          key={crew.name}
                          className="border border-white/15 bg-[#1C1E21]/60"
                        >
                          <div className="relative h-36 w-full overflow-hidden">
                            <Image
                              src={crew.image}
                              alt={`${crew.name} live work placement`}
                              fill
                              sizes="(min-width: 640px) 260px, 100vw"
                              className="object-cover"
                            />
                            <span
                              className="absolute bottom-2 left-2 px-2 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase"
                              style={{ backgroundColor: crew.accent }}
                            >
                              {crew.name}
                            </span>
                          </div>
                          <p className="p-3.5 text-xs leading-relaxed text-[#F8F5F0]/85">
                            {crew.role}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Highlight Ledger Strip */}
                {stage.highlightStrip && (
                  <div
                    className={`mt-7 grid grid-cols-1 gap-px border sm:grid-cols-3 ${
                      stage.darkSurface
                        ? "border-white/15 bg-white/15"
                        : "border-[#E2DDD5] bg-[#E2DDD5]"
                    }`}
                  >
                    {stage.highlightStrip.map((item) => (
                      <div
                        key={item.label}
                        className={`px-4 py-3 ${
                          stage.darkSurface ? "bg-[#2C180B]" : "bg-[#F8F5F0]"
                        }`}
                      >
                        <p
                          className={`text-[10px] font-bold tracking-[0.12em] uppercase ${
                            stage.darkSurface
                              ? "text-[#FE5000]"
                              : "text-[#653819]"
                          }`}
                        >
                          {item.label}
                        </p>
                        <p
                          className={`mt-1 text-sm font-bold ${
                            stage.darkSurface ? "text-white" : "text-[#1C1E21]"
                          }`}
                        >
                          {item.value}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Transition Bridge to Next Stage */}
                <div
                  className={`mt-6 flex items-center gap-2.5 border-t pt-4 text-xs font-semibold ${
                    stage.darkSurface
                      ? "border-white/15 text-[#F8F5F0]/75"
                      : "border-[#E2DDD5] text-[#653819]"
                  }`}
                >
                  <ArrowRight className="h-3.5 w-3.5 text-[#FE5000]" strokeWidth={2} />
                  <span>{stage.transitionNote}</span>
                </div>
              </section>
            ))}

            {/* CLOSING THE LOOP: H CONNECTS BACK TO R */}
            <section
              id="reach-cycle"
              aria-labelledby="cycle-heading"
              className="scroll-mt-32 border-2 border-[#FE5000] bg-white p-6 sm:p-8 lg:p-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2DDD5] pb-5">
                <div>
                  <p className="text-xs font-bold tracking-[0.16em] text-[#FE5000] uppercase">
                    The Continuous Cycle
                  </p>
                  <h2
                    id="cycle-heading"
                    className="mt-1 font-display text-3xl font-extrabold text-[#1C1E21]"
                  >
                    H hands value straight back to R.
                  </h2>
                </div>
                <span className="inline-flex items-center gap-2 rounded-md bg-[#FFF1EA] px-3.5 py-2 text-xs font-bold text-[#FE5000]">
                  <RefreshCcw className="h-4 w-4" strokeWidth={2} />
                  <span>Self-Reinforcing Ecosystem</span>
                </span>
              </div>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
                R.E.A.C.H. is not a linear charity programme that stops when a
                certificate is printed. Graduates who earn and grow inside Old
                School step up as field mentors and crew leaders — making it
                possible to recruit and train the next local wave of Std 8 /
                Grade 10+ learners.
              </p>

              {/* Visual Loop Diagram: H connects back to R */}
              <div className="mt-6 border border-[#E2DDD5] bg-[#F8F5F0] p-4 sm:p-5">
                <div className="grid grid-cols-5 items-center gap-1.5 text-center sm:gap-2.5">
                  {REACH_STAGES.map((stage) => (
                    <button
                      key={stage.letter}
                      type="button"
                      onClick={() => jumpToStage(stage.id, stage.letter)}
                      className="flex min-h-[72px] flex-col items-center justify-center border border-[#E2DDD5] bg-white px-1 py-3 transition-colors hover:border-[#FE5000] cursor-pointer"
                    >
                      <span className="font-display text-2xl font-extrabold text-[#FE5000]">
                        {stage.letter}
                      </span>
                      <span className="mt-0.5 hidden text-[10px] font-bold tracking-wide text-[#653819] uppercase sm:block">
                        {stage.title.split(" ")[0]}
                      </span>
                    </button>
                  ))}
                </div>
                {/* Return-loop visual connector from H back into R */}
                <div className="mt-3 px-4" aria-hidden="true">
                  <svg
                    viewBox="0 0 600 38"
                    fill="none"
                    className="h-8 w-full text-[#FE5000]"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M540 2 V22 C540 28 534 32 526 32 H74 C66 32 60 28 60 22 V6"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeDasharray="6 4"
                    />
                    <path
                      d="M52 13 L60 4 L68 13"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="square"
                    />
                  </svg>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 px-2 text-xs font-bold text-[#653819]">
                  <span>↑ Next local cohort enters at R (Recruit)</span>
                  <span>Mentorship, pride &amp; revenue flow back from H</span>
                </div>
              </div>
            </section>

            {/* DUAL CONVERSION CLOSE: APPLY AS A LEARNER / SPONSOR A LEARNER */}
            <section
              aria-labelledby="reach-cta-heading"
              className="grid grid-cols-1 gap-6 md:grid-cols-2"
            >
              <div className="flex flex-col justify-between border border-[#C43B00] bg-[#C43B00] p-7 text-white">
                <div>
                  <Users className="h-7 w-7 text-white" strokeWidth={1.8} />
                  <p className="mt-4 text-xs font-bold tracking-[0.14em] uppercase text-white/85">
                    For Youth &amp; Parents (Std 8 / Grade 10+)
                  </p>
                  <h2
                    id="reach-cta-heading"
                    className="mt-1 font-display text-2xl font-extrabold sm:text-3xl"
                  >
                    Ready to start learning and working?
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/90">
                    Step into the Old School Business Development Academy.
                    Explore all 5 practical tracks and submit your application in
                    minutes.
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
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-[#2C180B] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1C1E21]"
                  >
                    <span>Apply as a Learner</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2} />
                  </Link>
                </div>
              </div>

              <div className="flex flex-col justify-between border border-[#2C180B] bg-[#2C180B] p-7 text-[#F8F5F0]">
                <div>
                  <Handshake className="h-7 w-7 text-[#FE5000]" strokeWidth={1.8} />
                  <p className="mt-4 text-xs font-bold tracking-[0.14em] text-[#FE5000] uppercase">
                    For Corporates, CSI &amp; Funders
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl">
                    Sponsor a Learner Cohort
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F8F5F0]/80">
                    Align your CSI, B-BBEE Skills Development, or social
                    investment budget with real Cape Town workplaces and visible
                    youth outcomes.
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
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-[#006747] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#0A875F]"
                  >
                    <span>Sponsor a Learner</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2} />
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
