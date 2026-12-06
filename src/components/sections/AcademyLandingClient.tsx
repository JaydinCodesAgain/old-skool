"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Circle,
  Clock,
  MessageCircle,
  MapPin,
} from "lucide-react";
import { COURSES, type CourseTrack } from "@/data/courses";
import { SITE_CONFIG } from "@/data/site-config";
import { trackEvent } from "@/lib/analytics";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { LearnerApplicationForm } from "@/components/forms/IntakeForms";
import { SPRING_PHYSICS } from "@/components/motion/MotionPrimitives";

const ELIGIBILITY_ITEMS = [
  {
    id: "grade",
    label: "Completed Std 8 / Grade 10, Grade 11, Matric, or post-school",
    detail: "You do not need a university degree or expensive diploma to start.",
  },
  {
    id: "local",
    label: "Living in Cape Town or surrounding Western Cape neighbourhoods",
    detail: "We recruit locally so training and work stay close to home.",
  },
  {
    id: "attitude",
    label: "Ready to show up on time, learn by doing, and respect clients",
    detail: "Honesty, reliability, and willingness to learn count more than a CV.",
  },
  {
    id: "mobile",
    label: "Access to a phone or WhatsApp for schedules and check-ins",
    detail: "Stay connected easily with mentors and crew leaders.",
  },
];

const TRACK_TABS: Array<{
  track: Exclude<CourseTrack, "All Tracks">;
  short: string;
  division: string;
  accent: string;
  whatYouDo: string;
  whereItLeads: string;
  image: string;
}> = [
  {
    track: "Business Dev",
    short: "Business Dev",
    division: "Old School Advisory",
    accent: "#FE5000",
    whatYouDo:
      "Learn work readiness, quoting discipline, client communication, and how small businesses win repeat customers.",
    whereItLeads: "Sales / Admin Trainee → Client Coordinator → Business Builder",
    image: "/images/hopndrop-office.jpg",
  },
  {
    track: "Agriculture (Old S Green)",
    short: "Greenery & Home",
    division: "Old S Green",
    accent: "#006747",
    whatYouDo:
      "Operate brushcutters and trimmers safely, maintain irrigation, prune gardens, and assist with home painting and repairs.",
    whereItLeads: "Garden Technician → Crew Lead → Property Maintenance Specialist",
    image: "/images/greenery-team.jpg",
  },
  {
    track: "Logistics (HOP n Drop)",
    short: "Logistics & Moves",
    division: "HOP n Drop",
    accent: "#FE5000",
    whatYouDo:
      "Pack fragile office and household goods safely, balance vehicle loads, plan Cape Town delivery routes, and run handovers.",
    whereItLeads: "Move Crew → Load Coordinator → Fleet & Dispatch Support",
    image: "/images/hopndrop-team.jpg",
  },
  {
    track: "Cleaning Operations",
    short: "Cleaning & Recycling",
    division: "Old School GCWR",
    accent: "#653819",
    whatYouDo:
      "Execute systematic garage clear-outs, degrease floors, sort reusable items for refurbishment, and manage eWaste streams.",
    whereItLeads: "Site Operator → Sorting Specialist → Operations Team Lead",
    image: "/images/gcwr-team.jpg",
  },
  {
    track: "IT Basics",
    short: "IT & Digital",
    division: "Old School IT",
    accent: "#2C180B",
    whatYouDo:
      "Work with cloud spreadsheets, client trackers, email and Wi-Fi troubleshooting, and digital job admin for SMEs.",
    whereItLeads: "Digital Support Trainee → SME Tech Assistant → IT Operator",
    image: "/images/hopndrop-office.jpg",
  },
];

const ACADEMY_FAQS = [
  {
    q: "Do I need Matric to apply for the Old School Academy?",
    a: "No. The Academy welcomes motivated local learners from Std 8 / Grade 10 upwards, including Grade 11, Matric, and post-school youth.",
  },
  {
    q: "Is this classroom-only or will I do real work?",
    a: "It is built around practical work. Every training track connects directly to supervised, real-world placement inside Old School's active operating crews — Old S Green, HOP n Drop, GCWR Cleaning, and SME IT teams.",
  },
  {
    q: "How does the Academy connect to R.E.A.C.H.?",
    a: "The Academy is the practical skills engine inside our R.E.A.C.H. programme (Recruit, Equip, Activate, Create Sustainable Earning, Hand Value Back). You do not just finish a course — you activate your skills on real jobs.",
  },
  {
    q: "Can a parent or guardian enquire on behalf of a young person?",
    a: "Yes. Parents and guardians are welcome to submit the quick application form or message Charles Carstens directly on WhatsApp to ask about upcoming Cape Town intake dates and track options.",
  },
  {
    q: "Do I need to upload a formal CV right now?",
    a: "No CV upload is required to start. Fill in the short 2-minute form with your name, WhatsApp number, suburb, highest grade passed, and track of interest, and our coordinator will follow up directly.",
  },
];

export function AcademyLandingClient() {
  const [selectedTrack, setSelectedTrack] = useState<
    Exclude<CourseTrack, "All Tracks">
  >("Business Dev");
  const [checkedEligibility, setCheckedEligibility] = useState<string[]>([
    "grade",
    "local",
    "attitude",
    "mobile",
  ]);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeTrackMeta =
    TRACK_TABS.find((t) => t.track === selectedTrack) ?? TRACK_TABS[0];
  const trackCourses = COURSES.filter((c) => c.track === selectedTrack);

  const toggleEligibility = (id: string) => {
    setCheckedEligibility((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="bg-[#F8F5F0] text-[#1C1E21]">
      {/* 1. ENERGETIC, OPPORTUNITY-FIRST HERO */}
      <section className="border-b border-[#E2DDD5] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 border border-[#FE5000] bg-[#FFF1EA] px-3.5 py-1.5 text-xs font-bold tracking-[0.12em] text-[#FE5000] uppercase">
                <span>Now Open · Std 8 / Grade 10+</span>
              </div>

              <h1 className="mt-5 font-display text-4xl leading-[1.06] font-extrabold text-[#1C1E21] sm:text-5xl lg:text-[3.3rem]">
                Learn real skills.{" "}
                <span className="text-[#FE5000]">Work on real jobs.</span> Build
                your future.
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4B5563] sm:text-lg">
                Skip endless classroom theory. The Old School Business
                Development Academy equips Cape Town youth from{" "}
                <strong className="font-semibold text-[#1C1E21]">
                  Std 8 / Grade 10+
                </strong>{" "}
                with practical business, trade, and IT skills paired directly
                with supervised on-the-job work inside our active crews.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#apply"
                  className="btn-tactile inline-flex min-h-12 items-center gap-2 rounded-sm bg-[#C43B00] px-6 py-3 text-sm font-bold text-white hover:bg-[#A63100] sm:text-base"
                >
                  <span>Apply in 2 Minutes</span>
                  <ArrowDown className="h-4 w-4" strokeWidth={2} />
                </a>

                <Link
                  href="/courses"
                  onClick={() =>
                    trackEvent("course_platform_entry", {
                      sourcePage: "/academy",
                      trackFilter: "All Tracks",
                    })
                  }
                  className="btn-tactile inline-flex min-h-12 items-center gap-2 rounded-sm border border-[#2C180B]/25 bg-[#F8F5F0] px-5 py-3 text-sm font-bold text-[#1C1E21] hover:border-[#FE5000] hover:text-[#FE5000]"
                >
                  <span>Browse All Course Modules</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </Link>
              </div>

              {/* 4 Quick Answers Strip */}
              <div className="mt-8 grid grid-cols-2 gap-px border border-[#E2DDD5] bg-[#E2DDD5] sm:grid-cols-4">
                {[
                  { k: "Who can join", v: "Std 8 / Grade 10+" },
                  { k: "How you learn", v: "Hands-on + Field" },
                  { k: "Where you work", v: "Active Local Crews" },
                  { k: "Powered by", v: "R.E.A.C.H. Model" },
                ].map((item) => (
                  <div key={item.k} className="bg-[#F8F5F0] px-3.5 py-3">
                    <p className="text-[10px] font-bold tracking-[0.12em] text-[#653819] uppercase">
                      {item.k}
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#1C1E21]">
                      {item.v}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Layered Photo Card */}
            <div className="lg:col-span-5">
              <div className="border border-[#E2DDD5] bg-[#F8F5F0] p-3">
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#E2DDD5]">
                  <Image
                    src="/images/reach-community.jpg"
                    alt="Old School Academy learners in Cape Town"
                    fill
                    priority
                    sizes="(min-width: 1024px) 480px, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute top-3 right-3 rounded-md bg-white px-2.5 py-1.5 shadow-sm">
                    <BrandLogo
                      variant="reach"
                      className="h-9 w-auto"
                      imgClassName="h-9 w-auto"
                    />
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between gap-3 bg-white px-4 py-3 border border-[#E2DDD5]">
                  <div>
                    <p className="font-display text-base font-bold text-[#1C1E21]">
                      Recruit → Equip → Activate → Earn
                    </p>
                    <p className="text-xs text-[#4B5563]">
                      Practical pathways for youth &amp; families in Cape Town
                    </p>
                  </div>
                  <Link
                    href="/reach"
                    className="shrink-0 text-xs font-bold text-[#FE5000] underline underline-offset-4 hover:text-[#2C180B]"
                  >
                    R.E.A.C.H. →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHAT CAN I LEARN? — INTERACTIVE 5-TRACK PROGRAMME EXPLORER */}
      <section
        aria-labelledby="academy-tracks-heading"
        className="border-b border-[#E2DDD5] bg-[#F8F5F0] py-14 sm:py-18"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E2DDD5] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-[#FE5000] uppercase">
                01 — What You Can Learn
              </p>
              <h2
                id="academy-tracks-heading"
                className="mt-2 font-display text-3xl font-extrabold text-[#1C1E21] sm:text-4xl"
              >
                Pick a track to see what you&apos;ll actually do.
              </h2>
            </div>
            <Link
              href="/courses"
              className="inline-flex min-h-10 items-center gap-1.5 text-sm font-bold text-[#653819] underline underline-offset-4 hover:text-[#FE5000]"
            >
              <span>Full Course Platform ({COURSES.length} modules)</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            </Link>
          </div>

          {/* Track Switcher Tabs */}
          <div
            role="tablist"
            aria-label="Academy Training Tracks"
            className="editorial-scroll mt-6 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible sm:pb-0"
          >
            {TRACK_TABS.map((tab) => {
              const active = selectedTrack === tab.track;
              return (
                <button
                  key={tab.track}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedTrack(tab.track)}
                  className={`min-h-11 shrink-0 rounded-md border px-4 py-2 text-sm font-bold transition-colors cursor-pointer ${
                    active
                      ? "border-[#1C1E21] bg-[#2C180B] text-white"
                      : "border-[#E2DDD5] bg-white text-[#1C1E21] hover:border-[#FE5000]"
                  }`}
                >
                  {tab.short}
                </button>
              );
            })}
          </div>

          {/* Active Track Preview Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTrackMeta.track}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={SPRING_PHYSICS}
              role="tabpanel"
              className="mt-6 grid grid-cols-1 border border-[#E2DDD5] bg-white lg:grid-cols-12"
            >
              {/* Left Practical Context + Photo */}
              <div className="border-b border-[#E2DDD5] lg:col-span-5 lg:border-r lg:border-b-0">
                <div className="relative h-52 w-full overflow-hidden border-b border-[#E2DDD5]">
                  <Image
                    src={activeTrackMeta.image}
                    alt={`${activeTrackMeta.track} practical learning environment`}
                    fill
                    sizes="(min-width: 1024px) 460px, 100vw"
                    className="object-cover"
                  />
                  <span
                    className="absolute bottom-3 left-3 px-2.5 py-1 text-[11px] font-bold tracking-[0.1em] text-white uppercase"
                    style={{ backgroundColor: activeTrackMeta.accent }}
                  >
                    Placement: {activeTrackMeta.division}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="font-display text-2xl font-bold text-[#1C1E21]">
                    {activeTrackMeta.track}
                  </h3>

                  <div className="mt-4 space-y-4">
                    <div>
                      <p className="text-[11px] font-bold tracking-[0.14em] text-[#653819] uppercase">
                        What you&apos;ll actually do
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">
                        {activeTrackMeta.whatYouDo}
                      </p>
                    </div>
                    <div className="border-t border-[#E2DDD5] pt-4">
                      <p className="text-[11px] font-bold tracking-[0.14em] text-[#006747] uppercase">
                        Where it can take you
                      </p>
                      <p className="mt-1 text-sm font-bold text-[#1C1E21]">
                        {activeTrackMeta.whereItLeads}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Actual Course Modules */}
              <div className="flex flex-col justify-between p-6 lg:col-span-7">
                <div>
                  <p className="text-[11px] font-bold tracking-[0.14em] text-[#FE5000] uppercase">
                    Included Modules ({trackCourses.length})
                  </p>
                  <div className="mt-4 space-y-4">
                    {trackCourses.map((course) => (
                      <article
                        key={course.id}
                        className="border border-[#E2DDD5] bg-[#F8F5F0] p-4 sm:p-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-bold tracking-wider text-[#653819] uppercase">
                            {course.code} · {course.entryLevel}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#006747]">
                            <Clock className="h-3.5 w-3.5" strokeWidth={2} />
                            {course.duration}
                          </span>
                        </div>
                        <h4 className="mt-1.5 font-display text-lg font-bold text-[#1C1E21]">
                          {course.title}
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                          {course.summary}
                        </p>
                        <ul className="mt-3 grid grid-cols-1 gap-1.5 border-t border-[#E2DDD5] pt-3 sm:grid-cols-2">
                          {course.outcomes.map((outcome) => (
                            <li
                              key={outcome}
                              className="flex items-start gap-2 text-xs font-medium text-[#1C1E21]"
                            >
                              <Check
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#006747]"
                                strokeWidth={2.5}
                              />
                              <span>{outcome}</span>
                            </li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2DDD5] pt-4">
                  <a
                    href="#apply"
                    className="btn-tactile inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#C43B00] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#A63100]"
                  >
                    <span>Apply for {activeTrackMeta.short}</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2} />
                  </a>
                  <Link
                    href="/reach"
                    className="text-xs font-bold text-[#653819] underline underline-offset-4 hover:text-[#FE5000]"
                  >
                    See the full R.E.A.C.H. learner journey →
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 3. LEARNER JOURNEY + ELIGIBILITY + FAQ + LOW-FRICTION APPLICATION */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: 3-Step Learner Journey, Eligibility Self-Check & FAQ */}
          <div className="space-y-12 lg:col-span-7">
            {/* 3-Step Learner Journey */}
            <section aria-labelledby="learner-journey-heading">
              <p className="text-xs font-bold tracking-[0.16em] text-[#006747] uppercase">
                02 — How Joining Works
              </p>
              <h2
                id="learner-journey-heading"
                className="mt-2 font-display text-3xl font-extrabold text-[#1C1E21]"
              >
                From your first message to live work in three clear steps.
              </h2>

              <ol className="mt-6 space-y-3">
                {[
                  {
                    step: "01",
                    title: "Quick Application & Friendly Check-In",
                    desc: "Complete the 2-minute form on this page (no CV required). Our R.E.A.C.H. coordinator follows up via WhatsApp or phone to match you to a track.",
                    accent: "#653819",
                  },
                  {
                    step: "02",
                    title: "Hands-On Skills & Work Readiness",
                    desc: "Build real practical habits — tool safety, punctuality, client standards, and trade or digital basics — alongside supportive mentors.",
                    accent: "#FE5000",
                  },
                  {
                    step: "03",
                    title: "Live Placement Inside Operating Crews",
                    desc: "Apply your skills on real Cape Town client jobs with Old S Green, HOP n Drop, GCWR Cleaning, or IT support teams — turning training into earning.",
                    accent: "#006747",
                  },
                ].map((item) => (
                  <li
                    key={item.step}
                    className="flex items-start gap-4 border border-[#E2DDD5] bg-white p-5"
                  >
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center font-display text-lg font-extrabold text-white"
                      style={{ backgroundColor: item.accent }}
                    >
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#1C1E21]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* Interactive Eligibility Self-Check */}
            <section aria-labelledby="eligibility-heading">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold tracking-[0.16em] text-[#653819] uppercase">
                    03 — Eligibility Check
                  </p>
                  <h2
                    id="eligibility-heading"
                    className="mt-1 font-display text-2xl font-extrabold text-[#1C1E21] sm:text-3xl"
                  >
                    Can I join the Academy?
                  </h2>
                </div>
                <span className="border border-[#006747] bg-[#E6F2EE] px-3 py-1 text-xs font-bold text-[#006747]">
                  {checkedEligibility.length}/{ELIGIBILITY_ITEMS.length} Ready
                </span>
              </div>

              <div className="mt-4 space-y-2.5">
                {ELIGIBILITY_ITEMS.map((item) => {
                  const isChecked = checkedEligibility.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleEligibility(item.id)}
                      className={`flex min-h-14 w-full items-start gap-3 border p-4 text-left transition-colors cursor-pointer ${
                        isChecked
                          ? "border-[#006747] bg-[#E6F2EE]/55"
                          : "border-[#E2DDD5] bg-white hover:border-[#653819]"
                      }`}
                    >
                      {isChecked ? (
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#006747]"
                          strokeWidth={2}
                        />
                      ) : (
                        <Circle
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#4B5563]/50"
                          strokeWidth={1.8}
                        />
                      )}
                      <div>
                        <span className="block text-sm font-bold text-[#1C1E21]">
                          {item.label}
                        </span>
                        <span className="mt-0.5 block text-xs text-[#4B5563]">
                          {item.detail}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Straightforward FAQ Accordion */}
            <section aria-labelledby="academy-faq-heading">
              <p className="text-xs font-bold tracking-[0.16em] text-[#FE5000] uppercase">
                04 — Questions From Learners &amp; Parents
              </p>
              <h2
                id="academy-faq-heading"
                className="mt-1 font-display text-2xl font-extrabold text-[#1C1E21] sm:text-3xl"
              >
                Frequently Asked Questions
              </h2>

              <div className="mt-4 divide-y divide-[#E2DDD5] border border-[#E2DDD5] bg-white">
                {ACADEMY_FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.q}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex min-h-13 w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#1C1E21] hover:bg-[#F8F5F0] cursor-pointer sm:text-base"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#653819] transition-transform ${
                            isOpen ? "rotate-180 text-[#FE5000]" : ""
                          }`}
                          strokeWidth={2}
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-[#E2DDD5]/70 bg-[#F8F5F0]/60 px-5 py-4 text-sm leading-relaxed text-[#4B5563]">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Right Column: Sticky Low-Friction Mobile-First Application Panel */}
          <section
            id="apply"
            aria-labelledby="apply-form-heading"
            className="scroll-mt-24 lg:col-span-5"
          >
            <div className="border-2 border-[#FE5000] bg-white p-6 sm:p-8 lg:sticky lg:top-24">
              <div className="flex items-center justify-between gap-2 border-b border-[#E2DDD5] pb-4">
                <span className="bg-[#FFF1EA] px-3 py-1 text-xs font-bold tracking-[0.1em] text-[#FE5000] uppercase">
                  Learner Intake Form
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#006747]">
                  <MapPin className="h-3.5 w-3.5" strokeWidth={2} />
                  Cape Town
                </span>
              </div>

              <h2
                id="apply-form-heading"
                className="mt-4 font-display text-2xl font-extrabold text-[#1C1E21] sm:text-3xl"
              >
                Apply for the Next Intake
              </h2>
              <p className="mt-1.5 text-sm text-[#4B5563]">
                Takes two minutes on your phone. No CV needed — our team will
                contact you via WhatsApp or phone.
              </p>

              <div className="mt-6">
                <LearnerApplicationForm compact />
              </div>

              <div className="mt-5 border-t border-[#E2DDD5] pt-4 text-center">
                <p className="text-xs text-[#4B5563]">
                  Prefer to ask a question first?
                </p>
                <a
                  href={SITE_CONFIG.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("whatsapp_cta_click", {
                      sourcePage: "/academy#apply",
                    })
                  }
                  className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md border border-[#006747] bg-[#E6F2EE] px-4 py-2 text-sm font-bold text-[#006747] hover:bg-[#006747] hover:text-white transition-colors"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={2} />
                  <span>WhatsApp Us Directly</span>
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
