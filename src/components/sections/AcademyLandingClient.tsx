"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Circle,
  Clock,
  GraduationCap,
  Handshake,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { COURSES, type CourseTrack } from "@/data/courses";
import { SITE_CONFIG } from "@/data/site-config";
import { trackEvent } from "@/lib/analytics";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { LearnerApplicationForm } from "@/components/forms/IntakeForms";
import { SPRING_PHYSICS } from "@/components/motion/MotionPrimitives";

const VALUE_PILLARS = [
  {
    tag: "Commercial Discipline",
    title: "Business-Backed Training, Not Just Theory",
    description:
      "Learners build quoting discipline, punctuality, client communication, and workplace professionalism rooted in real South African SME operations.",
    image: "/images/it-partnerships-hero.jpg",
    imageAlt: "Business strategy and work-readiness coaching session",
    accent: "#FE5000",
  },
  {
    tag: "Live Field Activation",
    title: "Supervised Placements Inside Active Crews",
    description:
      "Skills are applied directly on real Cape Town client sites across Old S Green, HOP n Drop Logistics, GCWR, and SME IT support teams.",
    image: "/images/greenery-team.jpg",
    imageAlt: "Supervised team delivering outdoor property maintenance in Cape Town",
    accent: "#006747",
  },
  {
    tag: "Measurable Impact",
    title: "Built for Youth Earning & Corporate CSI",
    description:
      "Powered by the 5-stage R.E.A.C.H. framework, creating clear pathways from local recruitment to sustainable earning and community mentorship.",
    image: "/images/hopndrop-team.jpg",
    imageAlt: "Old School logistics crew preparing a commercial move",
    accent: "#653819",
  },
];

const PROGRAMME_OVERVIEW = [
  {
    icon: GraduationCap,
    title: "Eligibility & Entry",
    detail:
      "Open to motivated local learners from Std 8 / Grade 10 upwards (including Grade 11, Matric, and post-school youth). Parent or guardian consent is required for applicants under 18.",
  },
  {
    icon: Calendar,
    title: "Delivery & Intake Dates",
    detail:
      "Delivered in Cape Town through structured practical workshops combined with supervised field exposure. Upcoming cohort dates and daily schedules are confirmed upon application.",
  },
  {
    icon: Award,
    title: "Fees, Sponsorships & Completion",
    detail:
      "Programme fee structures, sponsored cohort seats, and completion documentation are confirmed per intake cycle. Speak with our team regarding corporate CSI seat sponsorships.",
  },
  {
    icon: Briefcase,
    title: "Practical Work Placements",
    detail:
      "Eligible learners gain supervised real-world experience inside Old School subsidiaries. Placements are conditional on attendance, conduct, assessment readiness, and active project schedules.",
  },
];

const ELIGIBILITY_ITEMS = [
  {
    id: "grade",
    label: "Completed Std 8 / Grade 10, Grade 11, Matric, or post-school",
    detail: "No university degree or expensive prior qualification required to begin.",
  },
  {
    id: "local",
    label: "Living in Cape Town or surrounding Western Cape neighbourhoods",
    detail: "We recruit locally so training and practical work stay accessible.",
  },
  {
    id: "attitude",
    label: "Committed to punctuality, teamwork, and professional client standards",
    detail: "Reliability, integrity, and willingness to learn count more than a CV.",
  },
  {
    id: "mobile",
    label: "Access to a phone or WhatsApp for intake updates and schedules",
    detail: "Allows quick coordination with mentors, supervisors, and guardians.",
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
      "Build work readiness, quoting discipline, client communication, and the commercial habits that help small businesses retain customers.",
    whereItLeads: "Sales / Admin Trainee → Client Coordinator → Business Builder",
    image: "/images/it-partnerships-hero.jpg",
  },
  {
    track: "Agriculture (Old S Green)",
    short: "Greenery & Home",
    division: "Old S Green",
    accent: "#006747",
    whatYouDo:
      "Operate landscaping equipment safely, maintain irrigation, prune gardens, and support residential and estate property maintenance.",
    whereItLeads: "Garden Technician → Crew Lead → Property Maintenance Specialist",
    image: "/images/greenery-team.jpg",
  },
  {
    track: "Logistics (HOP n Drop)",
    short: "Logistics & Moves",
    division: "HOP n Drop",
    accent: "#FE5000",
    whatYouDo:
      "Pack household and commercial assets safely, balance loads, coordinate Cape Town delivery routes, and run professional handovers.",
    whereItLeads: "Move Crew → Load Coordinator → Fleet & Dispatch Support",
    image: "/images/hopndrop-team.jpg",
  },
  {
    track: "Cleaning Operations",
    short: "Cleaning & Recycling",
    division: "Old School GCWR",
    accent: "#653819",
    whatYouDo:
      "Execute systematic garage clear-outs, degrease floors, sort reusable items for refurbishment, and manage responsible recycling & e-waste streams.",
    whereItLeads: "Site Operator → Sorting Specialist → Operations Team Lead",
    image: "/images/gcwr-team.jpg",
  },
  {
    track: "IT Basics",
    short: "IT & Digital",
    division: "Old School IT",
    accent: "#2C180B",
    whatYouDo:
      "Work with cloud spreadsheets, client trackers, email and Wi-Fi troubleshooting, and digital job administration for SMEs.",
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
    q: "Is training classroom-only or will learners do practical work?",
    a: "Training is built around practical execution. Tracks connect to supervised, real-world exposure inside Old School's active operating crews — Old S Green, HOP n Drop, GCWR Cleaning, and SME IT teams — subject to attendance and project availability.",
  },
  {
    q: "How does the Academy connect to R.E.A.C.H.?",
    a: "The Academy is the practical skills engine inside our five-stage R.E.A.C.H. programme: Recruit Locally, Equip with Skills, Activate through Real Work, Create Sustainable Earning, and Hand Value Back.",
  },
  {
    q: "Can a parent or guardian apply on behalf of an under-18 learner?",
    a: "Yes. Parents and guardians are encouraged to get involved. For applicants under 18, parent or guardian contact details and consent are collected as part of the application process.",
  },
  {
    q: "How can a business sponsor learners or partner with the Academy?",
    a: "Businesses and CSI teams can fund learner seats, co-deliver skills workshops, or book our operating subsidiaries to generate live work hours. Visit our IT & Partnerships page or contact Charles Carstens directly.",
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
      {/* 1. BUSINESS-ORIENTED, MARKETING-FOCUSED HERO WITH AUTHENTIC PHOTOGRAPHY */}
      <section className="relative overflow-hidden border-b border-[#653819]/20 bg-[#1E1108] text-[#F8F5F0]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            background:
              "radial-gradient(circle at 78% 22%, rgba(254,80,0,0.42) 0%, rgba(30,17,8,0) 58%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#FE5000]/45 bg-[#FE5000]/15 px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-[#FFB88C] uppercase">
                <span>Old School Business Development Academy · Cape Town</span>
              </div>

              <h1 className="mt-5 font-display text-4xl leading-[1.06] font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
                Developing practical talent.{" "}
                <span className="text-[#FE5000]">Building sustainable businesses.</span>
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F8F5F0]/80 sm:text-lg">
                Bridging the gap between local potential and real workplace readiness. Our Academy
                equips Cape Town youth from{" "}
                <strong className="font-semibold text-white">Std 8 / Grade 10+</strong> with
                industry-aligned business, trade, logistics, and digital skills — backed by live
                operational crews and corporate R.E.A.C.H. partnerships.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#apply"
                  className="btn-sheen inline-flex min-h-12 items-center gap-2 rounded-full bg-[#FE5000] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#FE5000]/25 transition-colors hover:bg-[#DC4400] sm:text-base"
                >
                  <span>Apply for Next Intake</span>
                  <ArrowDown className="h-4 w-4" strokeWidth={2.2} />
                </a>

                <Link
                  href="/it-partnerships"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-[#1E1108]"
                >
                  <Handshake className="h-4 w-4" strokeWidth={2} />
                  <span>Sponsor a Cohort</span>
                </Link>

                <Link
                  href="/courses"
                  onClick={() =>
                    trackEvent("course_platform_entry", {
                      sourcePage: "/academy",
                      trackFilter: "All Tracks",
                    })
                  }
                  className="inline-flex min-h-11 items-center gap-1.5 px-2 text-sm font-semibold text-[#FFB88C] underline underline-offset-4 hover:text-white"
                >
                  <span>Browse {COURSES.length} Modules</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                </Link>
              </div>

              {/* 4 Key Credibility Facts */}
              <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { k: "Entry Point", v: "Std 8 / Grade 10+" },
                  { k: "Curriculum", v: "5 Career Tracks" },
                  { k: "Live Exposure", v: "4 Operating Crews" },
                  { k: "Framework", v: "5-Stage R.E.A.C.H." },
                ].map((item) => (
                  <div
                    key={item.k}
                    className="rounded-2xl border border-white/12 bg-white/[0.06] px-4 py-3 backdrop-blur-xs"
                  >
                    <p className="text-[10px] font-bold tracking-[0.12em] text-[#FFB88C] uppercase">
                      {item.k}
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-white">{item.v}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Editorial Photo Showcase */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-white/15 bg-white/[0.06] p-3 shadow-2xl">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                  <Image
                    src="/images/reach-community.jpg"
                    alt="Old School Business Development Academy learners and community training in Cape Town"
                    fill
                    priority
                    sizes="(min-width: 1024px) 480px, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E1108]/70 via-transparent to-transparent" />
                  <div className="absolute top-3 right-3 rounded-xl bg-white px-2.5 py-1.5 shadow-md">
                    <BrandLogo
                      variant="reach"
                      className="h-9 w-auto"
                      imgClassName="h-9 w-auto"
                    />
                  </div>
                  <div className="absolute right-4 bottom-3.5 left-4">
                    <p className="text-[11px] font-bold tracking-[0.12em] text-[#FFB88C] uppercase">
                      R.E.A.C.H. Empowerment Engine
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-white/95">
                      Recruit Locally · Equip · Activate · Create Earning · Hand Value Back
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3 text-[#1C1E21]">
                  <div>
                    <p className="font-display text-sm font-bold text-[#1C1E21]">
                      Real Skills. Real Supervision. Real Pathways.
                    </p>
                    <p className="text-xs text-[#4B5563]">
                      Serving learners, families &amp; CSI partners in Cape Town
                    </p>
                  </div>
                  <Link
                    href="/reach"
                    className="shrink-0 rounded-full bg-[#FFF1EA] px-3 py-1.5 text-xs font-bold text-[#FE5000] transition-colors hover:bg-[#FE5000] hover:text-white"
                  >
                    R.E.A.C.H. →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY THE ACADEMY WORKS — 3-COLUMN MARKETING & PHOTO SHOWCASE */}
      <section
        aria-labelledby="academy-advantage-heading"
        className="border-b border-[#E2DDD5] bg-white py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.16em] text-[#FE5000] uppercase">
              Why Old School Academy
            </p>
            <h2
              id="academy-advantage-heading"
              className="mt-2 font-display text-3xl font-extrabold text-[#1C1E21] sm:text-4xl"
            >
              Training grounded in real South African business operations.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
              Unlike disconnected classroom programmes, Old School runs active operating
              subsidiaries — giving learners genuine workplace expectations, mentorship, and
              commercial standards from day one.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3">
            {VALUE_PILLARS.map((pillar) => (
              <article
                key={pillar.title}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#E2DDD5] bg-[#F8F5F0]/60 transition-all hover:-translate-y-1 hover:bg-white hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    className="absolute top-3 left-3 rounded-full px-3 py-1 text-[11px] font-bold tracking-wider text-white uppercase shadow-xs"
                    style={{ backgroundColor: pillar.accent }}
                  >
                    {pillar.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-bold text-[#1C1E21]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    {pillar.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE 5-TRACK CURRICULUM & CAREER EXPLORER */}
      <section
        aria-labelledby="academy-tracks-heading"
        className="border-b border-[#E2DDD5] bg-[#F8F5F0] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E2DDD5] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-[#FE5000] uppercase">
                01 — Five Practical Learning Tracks
              </p>
              <h2
                id="academy-tracks-heading"
                className="mt-2 font-display text-3xl font-extrabold text-[#1C1E21] sm:text-4xl"
              >
                Explore the curriculum and career pathways.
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
                  className={`min-h-11 shrink-0 rounded-full border px-5 py-2 text-sm font-bold transition-colors cursor-pointer ${
                    active
                      ? "border-[#2C180B] bg-[#2C180B] text-white shadow-sm"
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
              className="mt-6 grid grid-cols-1 overflow-hidden rounded-3xl border border-[#E2DDD5] bg-white shadow-xs lg:grid-cols-12"
            >
              {/* Left Practical Context + Photo */}
              <div className="border-b border-[#E2DDD5] lg:col-span-5 lg:border-r lg:border-b-0">
                <div className="relative h-56 w-full overflow-hidden border-b border-[#E2DDD5]">
                  <Image
                    src={activeTrackMeta.image}
                    alt={`${activeTrackMeta.track} practical learning environment`}
                    fill
                    sizes="(min-width: 1024px) 460px, 100vw"
                    className="object-cover"
                  />
                  <span
                    className="absolute bottom-3 left-3 rounded-full px-3 py-1 text-[11px] font-bold tracking-[0.08em] text-white uppercase shadow-sm"
                    style={{ backgroundColor: activeTrackMeta.accent }}
                  >
                    Placement: {activeTrackMeta.division}
                  </span>
                </div>

                <div className="p-6 sm:p-7">
                  <h3 className="font-display text-2xl font-bold text-[#1C1E21]">
                    {activeTrackMeta.track}
                  </h3>

                  <div className="mt-4 space-y-4">
                    <div>
                      <p className="text-[11px] font-bold tracking-[0.14em] text-[#653819] uppercase">
                        What learners practice
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">
                        {activeTrackMeta.whatYouDo}
                      </p>
                    </div>
                    <div className="border-t border-[#E2DDD5] pt-4">
                      <p className="text-[11px] font-bold tracking-[0.14em] text-[#006747] uppercase">
                        Progression Pathway
                      </p>
                      <p className="mt-1 text-sm font-bold text-[#1C1E21]">
                        {activeTrackMeta.whereItLeads}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Actual Course Modules */}
              <div className="flex flex-col justify-between p-6 sm:p-7 lg:col-span-7">
                <div>
                  <p className="text-[11px] font-bold tracking-[0.14em] text-[#FE5000] uppercase">
                    Included Modules ({trackCourses.length})
                  </p>
                  <div className="mt-4 space-y-4">
                    {trackCourses.map((course) => (
                      <article
                        key={course.id}
                        className="rounded-2xl border border-[#E2DDD5] bg-[#F8F5F0]/75 p-4 sm:p-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-bold tracking-wider text-[#653819] uppercase">
                            {course.code} · {course.entryLevel}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F2EE] px-2.5 py-0.5 text-xs font-semibold text-[#006747]">
                            <Clock className="h-3.5 w-3.5" strokeWidth={2} />
                            {course.duration}
                          </span>
                        </div>
                        <h4 className="mt-2 font-display text-lg font-bold text-[#1C1E21]">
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

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2DDD5] pt-5">
                  <a
                    href="#apply"
                    className="btn-sheen inline-flex min-h-11 items-center gap-2 rounded-full bg-[#C43B00] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#A63100]"
                  >
                    <span>Apply for {activeTrackMeta.short}</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2} />
                  </a>
                  <Link
                    href="/reach"
                    className="text-xs font-bold text-[#653819] underline underline-offset-4 hover:text-[#FE5000]"
                  >
                    See the 5-stage R.E.A.C.H. model →
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 4. PROGRAMME INFORMATION AT A GLANCE + CORPORATE SPONSORSHIP BANNER */}
      <section className="border-b border-[#E2DDD5] bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.16em] text-[#006747] uppercase">
              02 — Programme Details &amp; Transparency
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#1C1E21] sm:text-4xl">
              Clear expectations for learners, parents &amp; sponsors.
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROGRAMME_OVERVIEW.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#E2DDD5] bg-[#F8F5F0]/70 p-6"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#2C180B] text-[#FFB88C]">
                    <Icon className="h-5 w-5" strokeWidth={1.85} />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#1C1E21]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Corporate CSI & Business Partnership Callout */}
          <div className="mt-10 overflow-hidden rounded-3xl border border-[#006747]/25 bg-[#00422D] text-white shadow-lg">
            <div className="grid grid-cols-1 items-center lg:grid-cols-12">
              <div className="p-7 sm:p-10 lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold tracking-[0.12em] text-[#BCE6D3] uppercase">
                  <Building2 className="h-3.5 w-3.5" />
                  <span>For Businesses &amp; CSI Partners</span>
                </span>
                <h3 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">
                  Turn your CSI or skills budget into visible Cape Town employment pathways.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#E6F2EE]/90 sm:text-base">
                  Sponsor local Grade 10+ learner cohorts, co-deliver practical workshops, or hire
                  our operating crews (Old S Green, HOP n Drop, GCWR) so commercial revenue directly
                  funds youth training.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    href="/it-partnerships"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#00422D] transition-colors hover:bg-[#FFF1EA]"
                  >
                    <span>Explore Sponsorship Options</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/10"
                  >
                    <span>Speak With Charles Carstens</span>
                  </Link>
                </div>
              </div>

              <div className="relative h-64 w-full lg:col-span-5 lg:h-full lg:min-h-[300px]">
                <Image
                  src="/images/hopndrop-office.jpg"
                  alt="Old School corporate partnership and commercial office environment"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. LEARNER JOURNEY + ELIGIBILITY + FAQ + STANDARD APPLICATION PANEL */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: 3-Step Learner Journey, Eligibility Self-Check & FAQ */}
          <div className="space-y-12 lg:col-span-7">
            {/* 3-Step Learner Journey */}
            <section aria-labelledby="learner-journey-heading">
              <p className="text-xs font-bold tracking-[0.16em] text-[#006747] uppercase">
                03 — How Enrolment Works
              </p>
              <h2
                id="learner-journey-heading"
                className="mt-2 font-display text-3xl font-extrabold text-[#1C1E21]"
              >
                From application to live work in three clear steps.
              </h2>

              <ol className="mt-6 space-y-3.5">
                {[
                  {
                    step: "01",
                    title: "Submit Your Application & Friendly Check-In",
                    desc: "Complete the short application form on this page (no CV required). Our coordinator contacts you via WhatsApp or phone to confirm upcoming intake dates and guardian details where needed.",
                    accent: "#653819",
                  },
                  {
                    step: "02",
                    title: "Hands-On Skills & Commercial Readiness",
                    desc: "Develop practical trade, logistics, cleaning, business, or IT foundations alongside supportive mentors focused on safety, reliability, and client care.",
                    accent: "#FE5000",
                  },
                  {
                    step: "03",
                    title: "Supervised Activation on Real Client Jobs",
                    desc: "Apply your skills on live Cape Town projects with Old S Green, HOP n Drop, GCWR, or IT teams — building real references and earning pathways.",
                    accent: "#006747",
                  },
                ].map((item) => (
                  <li
                    key={item.step}
                    className="flex items-start gap-4 rounded-2xl border border-[#E2DDD5] bg-white p-5 shadow-2xs"
                  >
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-display text-lg font-extrabold text-white"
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
                    04 — Quick Self-Check
                  </p>
                  <h2
                    id="eligibility-heading"
                    className="mt-1 font-display text-2xl font-extrabold text-[#1C1E21] sm:text-3xl"
                  >
                    Are you ready to apply?
                  </h2>
                </div>
                <span className="rounded-full border border-[#006747] bg-[#E6F2EE] px-3.5 py-1 text-xs font-bold text-[#006747]">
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
                      className={`flex min-h-14 w-full items-start gap-3 rounded-2xl border p-4 text-left transition-colors cursor-pointer ${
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
                05 — Common Questions
              </p>
              <h2
                id="academy-faq-heading"
                className="mt-1 font-display text-2xl font-extrabold text-[#1C1E21] sm:text-3xl"
              >
                Frequently Asked Questions
              </h2>

              <div className="mt-4 divide-y divide-[#E2DDD5] overflow-hidden rounded-2xl border border-[#E2DDD5] bg-white">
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

          {/* Right Column: Clean Standard Application Panel */}
          <section
            id="apply"
            aria-labelledby="apply-form-heading"
            className="scroll-mt-28 lg:col-span-5"
          >
            <div className="overflow-hidden rounded-3xl border-2 border-[#FE5000] bg-white shadow-lg lg:sticky lg:top-28">
              <div className="flex items-center justify-between gap-2 bg-[#2C180B] px-6 py-4 text-white">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.12em] text-[#FFB88C] uppercase">
                  <ShieldCheck className="h-4 w-4 text-[#FE5000]" />
                  <span>Learner Application</span>
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-white/85">
                  <MapPin className="h-3.5 w-3.5 text-[#FE5000]" strokeWidth={2} />
                  Cape Town
                </span>
              </div>

              <div className="p-6 sm:p-8">
                <h2
                  id="apply-form-heading"
                  className="font-display text-2xl font-extrabold text-[#1C1E21] sm:text-3xl"
                >
                  Apply for the Next Intake
                </h2>
                <p className="mt-1.5 text-sm text-[#4B5563]">
                  Takes two minutes. No CV needed — our R.E.A.C.H. coordinator will reach out via
                  WhatsApp or phone.
                </p>

                <div className="mt-6">
                  <LearnerApplicationForm compact />
                </div>

                <div className="mt-5 border-t border-[#E2DDD5] pt-4 text-center">
                  <p className="text-xs text-[#4B5563]">
                    Have a question before applying?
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
                    className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[#006747] bg-[#E6F2EE] px-4 py-2 text-sm font-bold text-[#006747] transition-colors hover:bg-[#006747] hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={2} />
                    <span>WhatsApp Our Coordinator</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
