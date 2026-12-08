"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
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
  MessageCircle,
} from "lucide-react";
import { COURSES, type CourseTrack } from "@/data/courses";
import { SITE_CONFIG } from "@/data/site-config";
import { trackEvent } from "@/lib/analytics";
import { LearnerApplicationForm } from "@/components/forms/IntakeForms";
import {
  EDITORIAL_EASE,
  MaskedTextLines,
  SPRING_PHYSICS,
  ScrollParallaxMedia,
} from "@/components/motion/MotionPrimitives";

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
    title: "Eligibility & Enrolment Requirements",
    detail:
      "Open to motivated local learners from Grade 10 upwards (including Grade 11, Matric, and post-school youth). No CV is required online; parent or legal guardian details and verified consent are required before enrolment for applicants under 18.",
  },
  {
    icon: Calendar,
    title: "Duration, Schedules & Intakes",
    detail:
      "Individual practical modules run over 2 to 4 weeks across workshops and supervised site rotations in Cape Town. Exact upcoming intake dates and daily training schedules are confirmed directly by our coordinator upon application.",
  },
  {
    icon: Award,
    title: "Fees, Sponsorships & Completion",
    detail:
      "Programme fee structures and available corporate CSI-sponsored seats are confirmed per intake cycle before enrolment. Learners receive Old School completion documentation reflecting completed modules and practical hours (confirm any formal accreditation requirements directly with our team).",
  },
  {
    icon: Briefcase,
    title: "Training vs. Placement & Employment",
    detail:
      "Structured training and practical assessment prepare learners for supervised workplace exposure inside Old School subsidiaries (subject to attendance, conduct, assessment readiness, and active project schedules). Training and supervised placement build experience and references, but do not constitute guaranteed permanent employment.",
  },
];

const ELIGIBILITY_ITEMS = [
  {
    id: "grade",
    label: "Completed Grade 10, Grade 11, Matric, or post-school",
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

const TRACK_TO_FORM_OPTION: Record<Exclude<CourseTrack, "All Tracks">, string> = {
  "Business Dev": "Business Dev & Work Readiness",
  "Agriculture (Old S Green)": "Agriculture & Maintenance (Old S Green)",
  "Logistics (HOP n Drop)": "Logistics & Moving (HOP n Drop)",
  "Cleaning Operations": "Cleaning & Recycling Operations (GCWR)",
  "IT Basics": "IT Basics & Digital Support",
};

function resolveInitialTrack(
  raw?: string
): Exclude<CourseTrack, "All Tracks"> {
  const val = (raw || "").trim().toLowerCase();
  if (val.includes("agri") || val.includes("green")) {
    return "Agriculture (Old S Green)";
  }
  if (val.includes("log") || val.includes("hop")) {
    return "Logistics (HOP n Drop)";
  }
  if (val.includes("clean") || val.includes("gcwr") || val.includes("waste")) {
    return "Cleaning Operations";
  }
  if (val.includes("it") || val.includes("digital")) {
    return "IT Basics";
  }
  return "Business Dev";
}

const ACADEMY_FAQS = [
  {
    q: "Do I need Matric to apply for the Old School Academy?",
    a: "No. The Academy welcomes motivated local learners from Grade 10 upwards, including Grade 11, Matric, and post-school youth.",
  },
  {
    q: "What is the difference between training, supervised work experience, and employment?",
    a: "Learners begin with structured practical training and skills assessment. Learners who meet attendance, safety, and assessment standards may be activated into supervised practical work alongside Old School crews (Old S Green, HOP n Drop, GCWR, or IT teams) as client projects allow. While strong performers can build references and progress toward ongoing roles or independent work, enrolment does not guarantee permanent employment.",
  },
  {
    q: "How long do modules run, and what about fees or sponsorships?",
    a: "Individual practical modules typically span 2 to 4 weeks. Upcoming intake dates, daily schedules, any applicable fees, and corporate-sponsored seat availability are confirmed directly by our R.E.A.C.H. coordinator before you commit to enrolment.",
  },
  {
    q: "How does the Academy connect to R.E.A.C.H.?",
    a: "The Academy is the practical skills engine inside our five-stage R.E.A.C.H. programme: Recruit Locally, Equip with Skills, Activate through Real Work, Create Sustainable Earning, and Hand Value Back.",
  },
  {
    q: "Can a parent or guardian apply on behalf of an under-18 learner?",
    a: "Yes. Parents and guardians are encouraged to get involved. For applicants under 18, parent or legal guardian contact details and explicit consent are required, and our coordinator verifies consent directly with the guardian before enrolment proceeds.",
  },
  {
    q: "How can a business sponsor learners or partner with the Academy?",
    a: "Businesses and CSI teams can fund learner seats, co-deliver skills workshops, or book our operating subsidiaries to generate live work hours. Visit our Business Support page or contact Charles Carstens directly.",
  },
];

export function AcademyLandingClient({
  initialTrackParam,
}: {
  initialTrackParam?: string;
}) {
  const prefersReduced = useReducedMotion();
  const initialTrack = resolveInitialTrack(initialTrackParam);
  const [selectedTrack, setSelectedTrack] = useState<
    Exclude<CourseTrack, "All Tracks">
  >(initialTrack);
  const [formTrack, setFormTrack] = useState<string>(
    TRACK_TO_FORM_OPTION[initialTrack]
  );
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
      {/* 1. FULL-WIDTH PHOTOGRAPHIC HERO BANNER WITH PARALLAX */}
      <section
        aria-labelledby="academy-hero-heading"
        className="relative isolate flex min-h-[460px] w-full items-end overflow-hidden border-b border-[#653819]/25 bg-[#1E1108] text-[#F8F5F0] sm:min-h-[520px] lg:min-h-[560px]"
      >
        <ScrollParallaxMedia
          strength={18}
          disableOnMobile
          className="absolute inset-0 z-0 h-full w-full"
        >
          <Image
            src="/images/reach-community.jpg"
            alt="Old School Business Development Academy learners and community training in Cape Town"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[66%_28%] sm:object-[60%_28%]"
          />
        </ScrollParallaxMedia>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#1A0F07]/95 via-[#1A0F07]/76 to-[#1A0F07]/28 md:bg-gradient-to-r md:from-[#1A0F07]/95 md:via-[#1A0F07]/75 md:via-56% md:to-[#1A0F07]/20"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#FFB085] uppercase"
            >
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#FE5000]" />
              <span>Old School Business Development Academy · Cape Town</span>
            </motion.p>

            <h1
              id="academy-hero-heading"
              className="mt-4 font-display text-4xl leading-[1.06] font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.4rem]"
            >
              <MaskedTextLines
                delayStart={0.08}
                lines={[
                  <span key="ac1">Developing practical talent.</span>,
                  <span key="ac2" className="text-[#FF8A4C]">
                    Building sustainable businesses.
                  </span>,
                ]}
              />
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: EDITORIAL_EASE }}
              className="mt-4 max-w-xl text-base leading-relaxed text-[#F8F5F0]/90 sm:text-lg"
            >
              Bridging the gap between local potential and real workplace readiness. Our Academy
              equips Cape Town youth from{" "}
              <strong className="font-semibold text-white">Grade 10+</strong> with
              industry-aligned business, trade, logistics, and digital skills — backed by live
              operational crews and corporate R.E.A.C.H. partnerships.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34, ease: EDITORIAL_EASE }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <a
                href="#apply"
                className="btn-sheen btn-tactile inline-flex min-h-12 items-center gap-2 rounded-full bg-[#C43B00] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-black/25 transition-colors hover:bg-[#A63100] sm:text-base"
              >
                <span>Apply for Next Intake</span>
                <ArrowDown className="h-4 w-4" strokeWidth={2.2} />
              </a>

              <Link
                href="/it-partnerships"
                className="btn-tactile inline-flex min-h-12 items-center gap-2 rounded-full border border-white/40 bg-[#1A0F07]/45 px-6 py-3 text-sm font-bold text-white backdrop-blur-xs transition-colors hover:border-white hover:bg-white hover:text-[#1E1108]"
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
            </motion.div>
          </div>
        </div>
      </section>

      {/* KEY CREDIBILITY STRIP */}
      <section aria-label="Academy highlights" className="border-b border-[#E2DDD5] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:divide-x sm:divide-[#E2DDD5]">
            {[
              { k: "Entry Point", v: "Grade 10+" },
              { k: "Curriculum", v: "5 Career Tracks" },
              { k: "Live Exposure", v: "4 Operating Crews" },
              { k: "Framework", v: "5-Stage R.E.A.C.H." },
            ].map((item, idx) => (
              <div key={item.k} className={idx > 0 ? "sm:pl-5" : ""}>
                <dt className="text-[11px] font-bold tracking-[0.12em] text-[#653819] uppercase">
                  {item.k}
                </dt>
                <dd className="mt-0.5 font-display text-base font-bold text-[#1C1E21]">
                  {item.v}
                </dd>
              </div>
            ))}
          </dl>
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
            {VALUE_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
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
                <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-[#E2DDD5] bg-[#F8F5F0]/60 transition-[transform,box-shadow,background-color] duration-300 ease-out group-hover:-translate-y-1 group-hover:bg-white group-hover:shadow-lg">
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={pillar.image}
                      alt={pillar.imageAlt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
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
              </motion.div>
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
                    onClick={() =>
                      setFormTrack(TRACK_TO_FORM_OPTION[activeTrackMeta.track])
                    }
                    className="btn-sheen inline-flex min-h-11 items-center gap-2 rounded-full bg-[#C43B00] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#A63100]"
                  >
                    <span>Apply for {activeTrackMeta.short}</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2} />
                  </a>
                  <Link
                    href="/reach"
                    className="text-xs font-bold text-[#653819] underline underline-offset-4 hover:text-[#C43B00]"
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

      {/* 5. LEARNER JOURNEY + ELIGIBILITY + FAQ + FULL-WIDTH BOTTOM APPLICATION FORM */}
      <div className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        {/* 3-Step Learner Journey — Clean Full-Width 3-Column Row */}
        <section aria-labelledby="learner-journey-heading">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.16em] text-[#006747] uppercase">
              How Enrolment Works
            </p>
            <h2
              id="learner-journey-heading"
              className="mt-2 font-display text-3xl font-extrabold text-[#1C1E21]"
            >
              From application to live work in three clear steps.
            </h2>
          </div>

          <ol className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Submit Your Application & Friendly Check-In",
                desc: "Complete the short application form below (no CV required). Our coordinator contacts you via WhatsApp or phone to confirm upcoming intake dates and guardian details where needed.",
                accent: "#653819",
              },
              {
                step: "02",
                title: "Hands-On Skills & Commercial Readiness",
                desc: "Develop practical trade, logistics, cleaning, business, or IT foundations alongside supportive mentors focused on safety, reliability, and client care.",
                accent: "#C43B00",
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
                className="flex flex-col rounded-2xl border border-[#E2DDD5] bg-white p-6 shadow-2xs"
              >
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-xl font-display text-base font-extrabold text-white"
                  style={{ backgroundColor: item.accent }}
                >
                  {item.step}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-[#1C1E21]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                  {item.desc}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Eligibility Self-Check + FAQ Side-by-Side */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <section
            aria-labelledby="eligibility-heading"
            className="lg:col-span-5"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold tracking-[0.16em] text-[#653819] uppercase">
                  Quick Self-Check
                </p>
                <h2
                  id="eligibility-heading"
                  className="mt-1 font-display text-2xl font-extrabold text-[#1C1E21]"
                >
                  Are you ready to apply?
                </h2>
              </div>
              <span className="shrink-0 rounded-full border border-[#006747] bg-[#E6F2EE] px-3 py-1 text-xs font-bold text-[#006747]">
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

          <section
            aria-labelledby="academy-faq-heading"
            className="lg:col-span-7"
          >
            <p className="text-xs font-bold tracking-[0.16em] text-[#A63100] uppercase">
              Common Questions
            </p>
            <h2
              id="academy-faq-heading"
              className="mt-1 font-display text-2xl font-extrabold text-[#1C1E21]"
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
                          isOpen ? "rotate-180 text-[#C43B00]" : ""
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

        {/* FULL-WIDTH BOTTOM LEARNER APPLICATION FORM */}
        <section
          id="apply"
          aria-labelledby="apply-form-heading"
          className="scroll-mt-28"
        >
          <div className="rounded-3xl border border-[#E2DDD5] bg-white p-6 shadow-xs sm:p-10 lg:p-12">
            <div className="border-b border-[#E2DDD5] pb-6">
              <p className="text-xs font-bold tracking-[0.14em] text-[#653819] uppercase">
                Learner Application · Cape Town
              </p>
              <h2
                id="apply-form-heading"
                className="mt-1.5 font-display text-2xl font-extrabold text-[#1C1E21] sm:text-3xl"
              >
                Apply for the Next Intake
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5563]">
                Takes two minutes. No CV needed — our R.E.A.C.H. coordinator
                will reach out via WhatsApp or phone within 1 business day.
              </p>
            </div>

            <div className="mt-7">
              <LearnerApplicationForm defaultTrack={formTrack} />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2DDD5] pt-4 text-xs text-[#4B5563]">
              <span>Have a question before applying?</span>
              <a
                href={SITE_CONFIG.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_cta_click", {
                    sourcePage: "/academy#apply",
                  })
                }
                className="inline-flex items-center gap-1.5 font-bold text-[#006747] underline decoration-[#006747]/40 underline-offset-4 hover:text-[#1C1E21]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={2} />
                <span>WhatsApp Our Coordinator</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
