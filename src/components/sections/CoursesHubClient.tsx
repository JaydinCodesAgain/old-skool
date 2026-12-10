"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  BookOpen,
  Clock,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  ArrowRight,
  GraduationCap,
  Briefcase,
  Info,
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

  return (
    <div className="pb-20">
      {/* 1. PORTAL HEADER */}
      <section className="border-b border-border bg-[#F8F5F0] bg-heritage-grid pt-12 pb-14 sm:pt-16 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 border border-border border-l-3 border-l-[#FE5000] bg-white px-3.5 py-1.5 text-xs font-bold tracking-[0.12em] text-brand-orange-cta uppercase">
                <BookOpen className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Old School Course Platform Hub</span>
              </div>
              <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
                Practical Training Modules Built for{" "}
                <span className="text-brand-green">Real Work</span>
              </h1>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                Browse our open public catalogue of Grade 10+ friendly
                modules across Business Dev, Agriculture, Logistics, Cleaning
                Operations, and IT Basics. Modules combine practical training
                and assessment with supervised workplace exposure where active
                project schedules allow.
              </p>
            </div>

            {/* Honest Enrolled Learner Coordination Card */}
            <div className="w-full rounded-xl border border-border bg-white p-5 lg:w-auto lg:max-w-[360px]">
              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-green-soft text-brand-green">
                    <Info className="h-4 w-4" strokeWidth={2} />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold tracking-wider text-brand-brown uppercase">
                      Already Enrolled?
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-ink">
                      Cohort schedules &amp; workbooks
                    </p>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-muted">
                  Active cohort timetables, site check-in instructions, and
                  module materials are issued directly by your R.E.A.C.H.
                  coordinator via WhatsApp once your intake is confirmed.
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <MagneticButton
                    href={SITE_CONFIG.contact.whatsappHref}
                    external
                    variant="green"
                    size="sm"
                    onClick={() =>
                      trackEvent("whatsapp_cta_click", {
                        sourcePage: "/courses#enrolled-access",
                      })
                    }
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                    <span>Message Coordinator</span>
                  </MagneticButton>
                  <Link
                    href="/academy#apply"
                    className="inline-flex min-h-10 items-center px-2 text-xs font-bold text-brand-brown underline underline-offset-4 hover:text-brand-orange-cta"
                  >
                    Apply for next intake →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ANIMATED TRACK FILTER BAR */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div
          role="tablist"
          aria-label="Filter courses by training track"
          className="flex flex-wrap items-center gap-1.5 border border-border bg-white p-1.5"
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
                    : "text-ink hover:bg-[#F8F5F0]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="course-track-pill"
                    transition={SPRING_PHYSICS}
                    className="absolute inset-0 bg-brand-orange"
                  />
                )}
                <span className="relative z-10">{track}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-between text-xs text-muted">
          <span>
            Showing{" "}
            <strong className="font-semibold text-ink">
              {filteredCourses.length}
            </strong>{" "}
            practical modules in{" "}
            <strong className="font-semibold text-brand-orange-cta">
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
                  className="card-editorial flex flex-col border border-border bg-white"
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
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-muted">
                        <Clock className="h-3.5 w-3.5" strokeWidth={1.75} />
                        {course.duration}
                      </span>
                    </div>

                    <p className="mt-3 text-[11px] font-bold tracking-wider text-brand-brown uppercase">
                      {course.track}
                    </p>
                    <h2 className="mt-1 font-display text-xl font-bold leading-snug text-ink">
                      {course.title}
                    </h2>

                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {course.summary}
                    </p>

                    {/* Tags */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1 border border-brand-orange-cta/30 bg-brand-orange-soft px-2.5 py-1 text-[11px] font-bold text-brand-orange-hover">
                        <GraduationCap className="h-3.5 w-3.5" strokeWidth={1.75} />
                        {course.entryLevel}
                      </span>
                      {course.includesPlacement && (
                        <span className="inline-flex items-center gap-1 border border-brand-green/30 bg-brand-green-soft px-2.5 py-1 text-[11px] font-bold text-brand-green">
                          <Briefcase className="h-3.5 w-3.5" strokeWidth={1.75} />
                          Supervised Practical Placement*
                        </span>
                      )}
                    </div>

                    {/* Expandable Syllabus Preview Drawer */}
                    <div className="mt-5 border-t border-border pt-4">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedSyllabusId(isExpanded ? null : course.id)
                        }
                        aria-expanded={isExpanded}
                        className="flex min-h-10 w-full items-center justify-between text-xs font-bold tracking-wider text-ink uppercase hover:text-brand-orange-cta cursor-pointer"
                      >
                        <span>Syllabus Preview &amp; Placement</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isExpanded ? "rotate-180 text-brand-orange-cta" : ""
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
                            <div className="mt-3 space-y-3 border border-border bg-[#F8F5F0] p-4 text-xs">
                              <ul className="space-y-2">
                                {course.syllabus.map((line) => (
                                  <li
                                    key={line}
                                    className="flex items-start gap-2 text-ink"
                                  >
                                    <CheckCircle2
                                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-green"
                                      strokeWidth={2}
                                    />
                                    <span>{line}</span>
                                  </li>
                                ))}
                              </ul>
                              <p className="border-t border-border pt-2.5 text-[11px] text-brand-brown">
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
                        href={`/academy?track=${encodeURIComponent(course.track)}#apply`}
                        className="btn-tactile inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-sm border border-border bg-[#F8F5F0] px-4 py-2.5 text-sm font-bold text-ink hover:border-brand-orange-cta hover:bg-brand-orange-cta hover:text-white"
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

        <p className="mt-6 text-xs leading-relaxed text-muted">
          *Supervised practical placement inside Old School operating crews is subject to learner
          attendance, safety compliance, practical assessment readiness, and active project
          schedules. Training and supervised work experience do not guarantee permanent employment.
        </p>
      </section>

      {/* 4. HOW TO ACCESS & LEARNER SUPPORT STRIP */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <KineticReveal>
          <div className="border-t-4 border-brand-orange bg-brand-brown-dark p-7 text-brand-brown-soft sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="text-xs font-bold tracking-[0.14em] text-brand-orange-cta uppercase">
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
                      <span className="text-sm font-bold text-brand-orange-cta">
                        {s.num}
                      </span>
                      <h3 className="mt-1 font-display text-base font-bold text-white">
                        {s.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-brand-brown-soft/75">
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
                <p className="text-xs leading-relaxed text-brand-brown-soft/80">
                  Unsure which track fits your strengths or need your cohort
                  schedule? Message Charles directly on WhatsApp.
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
    </div>
  );
}
