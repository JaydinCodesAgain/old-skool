"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  BookOpen,
  Clock,
  CheckCircle2,
  ChevronDown,
  LogIn,
  X,
  UserCheck,
  MessageCircle,
  ArrowRight,
  GraduationCap,
  Briefcase,
} from "lucide-react";
import { COURSES, COURSE_TRACKS, type CourseTrack } from "@/data/courses";
import { SITE_CONFIG } from "@/data/site-config";
import { trackEvent } from "@/lib/analytics";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  KineticReveal,
  SPRING_PHYSICS,
} from "@/components/motion/MotionPrimitives";

export function CoursesHubClient() {
  const [activeTrack, setActiveTrack] = useState<CourseTrack>("All Tracks");
  const [expandedSyllabusId, setExpandedSyllabusId] = useState<string | null>(
    null
  );
  const [portalOpen, setPortalOpen] = useState(false);
  const [portalEmail, setPortalEmail] = useState("");
  const [portalCode, setPortalCode] = useState("");
  const [signedInLearner, setSignedInLearner] = useState<string | null>(null);

  const filteredCourses =
    activeTrack === "All Tracks"
      ? COURSES
      : COURSES.filter((c) => c.track === activeTrack);

  const handleTrackChange = (track: CourseTrack) => {
    setActiveTrack(track);
    trackEvent("course_platform_entry", {
      sourcePage: "/courses",
      trackFilter: track,
    });
  };

  const handlePortalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const displayName = portalEmail.trim()
      ? portalEmail.split("@")[0].replace(/[._-]/g, " ")
      : "R.E.A.C.H. Learner";
    setSignedInLearner(displayName);
  };

  return (
    <div className="pb-20">
      {/* 1. PORTAL HEADER */}
      <section className="border-b border-[#E2DDD5] bg-[#F8F5F0] bg-heritage-grid pt-12 pb-14 sm:pt-16 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 border border-[#E2DDD5] border-l-3 border-l-[#FE5000] bg-white px-3.5 py-1.5 text-xs font-bold tracking-[0.12em] text-[#FE5000] uppercase">
                <BookOpen className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Old School Course Platform Hub</span>
              </div>
              <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#1C1E21] sm:text-5xl">
                Practical Training Modules Built for{" "}
                <span className="text-[#006747]">Real Work</span>
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#4B5563] sm:text-lg">
                Browse our open public catalogue of Std 8 / Grade 10+ friendly
                modules across Business Dev, Agriculture, Logistics, Cleaning
                Operations, and IT Basics. Every track connects directly to live
                on-the-job placement.
              </p>
            </div>

            {/* Learner Sign-In / Student Portal CTA Card */}
            <div className="w-full border border-[#E2DDD5] bg-white p-5 lg:w-auto lg:min-w-[320px]">
              {signedInLearner ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-10 w-10 items-center justify-center bg-[#E6F2EE] text-[#006747]">
                        <UserCheck className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <div>
                        <p className="text-[10px] font-bold tracking-[0.12em] text-[#006747] uppercase">
                          Learner Access Requested
                        </p>
                        <p className="font-display text-base font-bold capitalize text-[#1C1E21]">
                          Welcome, {signedInLearner}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSignedInLearner(null)}
                      className="text-xs font-semibold text-[#653819] underline hover:text-[#FE5000] cursor-pointer"
                    >
                      Sign out
                    </button>
                  </div>
                  <div className="border border-[#E2DDD5] bg-[#F8F5F0] px-3.5 py-2.5 text-xs text-[#4B5563]">
                    Your cohort schedule and module workbook links are issued directly by your R.E.A.C.H. coordinator upon intake confirmation.
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-stretch">
                  <div>
                    <p className="text-[11px] font-bold tracking-wider text-[#653819] uppercase">
                      Already Enrolled?
                    </p>
                    <p className="text-sm font-semibold text-[#1C1E21]">
                      Access your cohort schedule &amp; field check-ins.
                    </p>
                  </div>
                  <MagneticButton
                    type="button"
                    variant="brown"
                    size="sm"
                    onClick={() => setPortalOpen(true)}
                  >
                    <LogIn className="h-4 w-4" strokeWidth={1.75} />
                    <span>Learner Sign-In / Student Portal</span>
                  </MagneticButton>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. ANIMATED TRACK FILTER BAR */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div
          role="tablist"
          aria-label="Filter courses by training track"
          className="flex flex-wrap items-center gap-1.5 border border-[#E2DDD5] bg-white p-1.5"
        >
          {COURSE_TRACKS.map((track) => {
            const isActive = activeTrack === track;
            return (
              <button
                key={track}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleTrackChange(track)}
                className={`relative min-h-10 px-4 py-2 text-xs font-bold transition-colors sm:text-sm cursor-pointer ${
                  isActive
                    ? "text-white"
                    : "text-[#1C1E21] hover:bg-[#F8F5F0]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="course-track-pill"
                    transition={SPRING_PHYSICS}
                    className="absolute inset-0 bg-[#FE5000]"
                  />
                )}
                <span className="relative z-10">{track}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-between text-xs text-[#4B5563]">
          <span>
            Showing{" "}
            <strong className="font-semibold text-[#1C1E21]">
              {filteredCourses.length}
            </strong>{" "}
            practical modules in{" "}
            <strong className="font-semibold text-[#FE5000]">
              {activeTrack}
            </strong>
          </span>
          <span className="hidden sm:inline">
            Click &ldquo;Syllabus Preview&rdquo; on any card to inspect weekly
            topics
          </span>
        </div>

        {/* 3. RICH COURSE CARDS GRID */}
        <motion.div
          layout
          className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredCourses.map((course) => {
              const isExpanded = expandedSyllabusId === course.id;
              return (
                <motion.article
                  layout
                  key={course.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={SPRING_PHYSICS}
                  className="card-editorial flex flex-col border border-[#E2DDD5] bg-white"
                >
                  {/* Track Colour Accent Strip */}
                  <div
                    className="h-1.5 w-full"
                    style={{ backgroundColor: course.accentHex }}
                  />

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className="px-2.5 py-1 text-[11px] font-bold text-white"
                        style={{ backgroundColor: course.accentHex }}
                      >
                        {course.code}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#4B5563]">
                        <Clock className="h-3.5 w-3.5" strokeWidth={1.75} />
                        {course.duration}
                      </span>
                    </div>

                    <p className="mt-3 text-[11px] font-bold tracking-wider text-[#653819] uppercase">
                      {course.track}
                    </p>
                    <h2 className="mt-1 font-display text-xl font-bold leading-snug text-[#1C1E21]">
                      {course.title}
                    </h2>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                      {course.summary}
                    </p>

                    {/* Tags */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1 border border-[#FE5000]/30 bg-[#FFF1EA] px-2.5 py-1 text-[11px] font-bold text-[#FE5000]">
                        <GraduationCap className="h-3.5 w-3.5" strokeWidth={1.75} />
                        {course.entryLevel}
                      </span>
                      {course.includesPlacement && (
                        <span className="inline-flex items-center gap-1 border border-[#006747]/30 bg-[#E6F2EE] px-2.5 py-1 text-[11px] font-bold text-[#006747]">
                          <Briefcase className="h-3.5 w-3.5" strokeWidth={1.75} />
                          Includes On-the-Job Placement
                        </span>
                      )}
                    </div>

                    {/* Expandable Syllabus Preview Drawer */}
                    <div className="mt-5 border-t border-[#E2DDD5] pt-4">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedSyllabusId(isExpanded ? null : course.id)
                        }
                        aria-expanded={isExpanded}
                        className="flex min-h-10 w-full items-center justify-between text-xs font-bold tracking-wider text-[#1C1E21] uppercase hover:text-[#FE5000] cursor-pointer"
                      >
                        <span>Syllabus Preview &amp; Placement</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isExpanded ? "rotate-180 text-[#FE5000]" : ""
                          }`}
                          strokeWidth={2}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-3 space-y-3 border border-[#E2DDD5] bg-[#F8F5F0] p-4 text-xs">
                              <ul className="space-y-2">
                                {course.syllabus.map((line) => (
                                  <li
                                    key={line}
                                    className="flex items-start gap-2 text-[#1C1E21]"
                                  >
                                    <CheckCircle2
                                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#006747]"
                                      strokeWidth={2}
                                    />
                                    <span>{line}</span>
                                  </li>
                                ))}
                              </ul>
                              <p className="border-t border-[#E2DDD5] pt-2.5 text-[11px] text-[#653819]">
                                <strong>Field Placement Partner:</strong>{" "}
                                {course.placementPartner}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="mt-auto pt-5">
                      <Link
                        href="/academy#apply"
                        className="btn-tactile inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-sm border border-[#E2DDD5] bg-[#F8F5F0] px-4 py-2.5 text-sm font-bold text-[#1C1E21] hover:border-[#C43B00] hover:bg-[#C43B00] hover:text-white"
                      >
                        <span>Apply for this Track</span>
                        <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* 4. HOW TO ACCESS & LEARNER SUPPORT STRIP */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <KineticReveal>
          <div className="border-t-4 border-[#FE5000] bg-[#2C180B] p-7 text-[#F5EFEA] sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="text-xs font-bold tracking-[0.14em] text-[#FE5000] uppercase">
                  How To Access &amp; Learner Support
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                  First Time Applying? Getting Started Takes 3 Easy Steps.
                </h2>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {[
                    {
                      num: "01",
                      title: "Apply Online or WhatsApp",
                      text: "Submit your name, area, Grade 10+ level & preferred track.",
                    },
                    {
                      num: "02",
                      title: "Receive Cohort Details",
                      text: "Get your learner code & intake schedule straight on WhatsApp.",
                    },
                    {
                      num: "03",
                      title: "Learn & Step Onto Site",
                      text: "Complete your first modules and activate with a live field crew.",
                    },
                  ].map((s) => (
                    <div
                      key={s.num}
                      className="border border-white/15 bg-white/5 p-4"
                    >
                      <span className="text-sm font-bold text-[#FE5000]">
                        {s.num}
                      </span>
                      <h3 className="mt-1 font-display text-base font-bold text-white">
                        {s.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#F5EFEA]/75">
                        {s.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3 border border-white/15 bg-white/5 p-5 lg:col-span-4">
                <p className="font-display text-lg font-bold text-white">
                  Need WhatsApp Help?
                </p>
                <p className="text-xs leading-relaxed text-[#F5EFEA]/80">
                  Unsure which track fits your strengths or need help signing
                  in? Message Charles directly on WhatsApp.
                </p>
                <MagneticButton
                  href={SITE_CONFIG.contact.whatsappHref}
                  external
                  variant="green"
                  size="md"
                  onClick={() =>
                    trackEvent("whatsapp_cta_click", {
                      sourcePage: "/courses#support-strip",
                    })
                  }
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                  <span>WhatsApp Learner Support</span>
                </MagneticButton>
              </div>
            </div>
          </div>
        </KineticReveal>
      </section>

      {/* STUDENT PORTAL SIGN-IN MODAL */}
      <AnimatePresence>
        {portalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPortalOpen(false)}
              className="absolute inset-0 bg-[#2C180B]/60"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="portal-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={SPRING_PHYSICS}
              className="relative z-10 w-full max-w-md border-2 border-[#2C180B] bg-white p-6 shadow-2xl sm:p-7"
            >
              <button
                type="button"
                onClick={() => setPortalOpen(false)}
                aria-label="Close portal sign-in"
                className="absolute top-4 right-4 p-1.5 text-[#4B5563] hover:bg-[#F8F5F0] hover:text-[#1C1E21] cursor-pointer"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>

              <span className="inline-block bg-[#FFF1EA] px-3 py-1 text-[11px] font-bold text-[#FE5000] uppercase">
                Student Portal Access
              </span>
              <h2
                id="portal-modal-title"
                className="mt-3 font-display text-2xl font-bold text-[#1C1E21]"
              >
                Sign In to Your Learner Hub
              </h2>
              <p className="mt-1.5 text-sm text-[#4B5563]">
                Enter your email or learner code to view your intake coordination details.
              </p>

              <form
                onSubmit={(e) => {
                  handlePortalSubmit(e);
                  setPortalOpen(false);
                }}
                className="mt-5 space-y-4"
              >
                <div>
                  <label
                    htmlFor="portal-email"
                    className="mb-1.5 block text-xs font-bold text-[#1C1E21] uppercase"
                  >
                    Learner Email or Phone
                  </label>
                  <input
                    id="portal-email"
                    type="text"
                    required
                    value={portalEmail}
                    onChange={(e) => setPortalEmail(e.target.value)}
                    placeholder="e.g. lerato@learner.co.za"
                    className="w-full rounded-xl border border-[#E2DDD5] bg-[#F8F5F0]/60 px-4 py-3 text-sm focus:border-[#FE5000] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="portal-code"
                    className="mb-1.5 block text-xs font-bold text-[#1C1E21] uppercase"
                  >
                    Cohort Access Code
                  </label>
                  <input
                    id="portal-code"
                    type="password"
                    required
                    value={portalCode}
                    onChange={(e) => setPortalCode(e.target.value)}
                    placeholder="e.g. REACH-2026"
                    className="w-full rounded-xl border border-[#E2DDD5] bg-[#F8F5F0]/60 px-4 py-3 text-sm focus:border-[#FE5000] focus:bg-white focus:outline-none"
                  />
                </div>

                <MagneticButton
                  type="submit"
                  variant="primary"
                  size="md"
                  className="w-full"
                >
                  <span>Enter Student Portal</span>
                </MagneticButton>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
