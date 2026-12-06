"use client";

import React, { useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { ArrowDown } from "lucide-react";
import { REACH_STEPS, type ReachStep } from "@/data/reach";
import { EDITORIAL_EASE } from "@/components/motion/MotionPrimitives";

const ACCENT_HEX: Record<ReachStep["accent"], string> = {
  brown: "#653819",
  orange: "#FE5000",
  green: "#006747",
};

const STAGE_ID_BY_LETTER: Record<ReachStep["letter"], string> = {
  R: "stage-r",
  E: "stage-e",
  A: "stage-a",
  C: "stage-c",
  H: "stage-h",
};

interface AcronymStoryRowProps {
  step: ReachStep;
  index: number;
  total: number;
  onJumpToStage?: (stageId: string, letter: string) => void;
}

function AcronymStoryRow({
  step,
  index,
  total,
  onJumpToStage,
}: AcronymStoryRowProps) {
  const rowRef = useRef<HTMLLIElement>(null);
  const prefersReduced = useReducedMotion();
  // Observe the non-clipped row wrapper so masked inner text always triggers reliably
  const isInView = useInView(rowRef, {
    once: true,
    amount: 0.28,
    margin: "0px 0px -48px 0px",
  });

  const accentColor = ACCENT_HEX[step.accent];
  const stageId = STAGE_ID_BY_LETTER[step.letter];
  const revealed = Boolean(prefersReduced || isInView);

  return (
    <li
      ref={rowRef}
      id={`acronym-story-${step.letter.toLowerCase()}`}
      className={`scroll-mt-32 py-10 sm:py-14 lg:py-16 ${
        index > 0 ? "border-t border-[#653819]/12" : ""
      }`}
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-12 sm:items-start sm:gap-8">
        {/* Left Monumental Acronym Letter + Thread Node */}
        <div className="flex items-baseline gap-4 sm:col-span-3 sm:flex-col sm:gap-2">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="hidden h-2.5 w-2.5 -ml-[29px] shrink-0 rounded-full ring-4 ring-[#F7F3EC] transition-colors duration-500 sm:inline-block"
              style={{
                backgroundColor: revealed ? accentColor : "#D8CFC3",
              }}
            />
            <motion.span
              aria-hidden="true"
              initial={prefersReduced ? false : { opacity: 0.22, y: 8 }}
              animate={
                revealed ? { opacity: 1, y: 0 } : { opacity: 0.22, y: 8 }
              }
              transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
              className="font-display text-6xl leading-none font-extrabold tracking-tight sm:text-7xl lg:text-[5.5rem]"
              style={{ color: accentColor }}
            >
              {step.letter}
            </motion.span>
          </div>

          <span className="text-[11px] font-bold tracking-[0.16em] text-[#653819]/75 uppercase tabular-nums sm:pl-1">
            {step.number} / 0{total}
          </span>
        </div>

        {/* Right Editorial Masked-Word Reveal + Existing Supporting Copy */}
        <div className="sm:col-span-9">
          <h3 className="font-display text-3xl leading-[1.08] font-extrabold text-[#1C1E21] sm:text-4xl lg:text-[2.65rem]">
            <span className="sr-only">
              {step.letter} stands for {step.title}
            </span>
            <span
              aria-hidden="true"
              className="block overflow-hidden pb-[0.1em]"
            >
              <motion.span
                className="block"
                initial={
                  prefersReduced
                    ? false
                    : {
                        y: "105%",
                        clipPath: "inset(0 0 100% 0)",
                        opacity: 0.01,
                      }
                }
                animate={
                  revealed
                    ? {
                        y: "0%",
                        clipPath: "inset(0 0 0% 0)",
                        opacity: 1,
                      }
                    : {
                        y: "105%",
                        clipPath: "inset(0 0 100% 0)",
                        opacity: 0.01,
                      }
                }
                transition={{
                  duration: 0.72,
                  delay: 0.06,
                  ease: EDITORIAL_EASE,
                }}
              >
                {step.title}
              </motion.span>
            </span>
          </h3>

          {/* Existing Supporting Summary Copy */}
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{
              duration: 0.62,
              delay: 0.2,
              ease: EDITORIAL_EASE,
            }}
            className="mt-4 max-w-2xl text-base leading-relaxed text-[#4B5563] sm:text-[1.125rem] sm:leading-[1.7]"
          >
            {step.summary}
          </motion.p>

          {/* Existing Impact Line + Calm Stage Link */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{
              duration: 0.58,
              delay: 0.3,
              ease: EDITORIAL_EASE,
            }}
            className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-1"
          >
            <p
              className="font-display text-base font-medium italic sm:text-lg"
              style={{ color: accentColor }}
            >
              &ldquo;{step.impactLine}&rdquo;
            </p>

            {onJumpToStage && (
              <button
                type="button"
                onClick={() => onJumpToStage(stageId, step.letter)}
                className="inline-flex min-h-10 items-center gap-1.5 text-xs font-bold tracking-[0.06em] text-[#653819] underline decoration-[#653819]/35 underline-offset-4 transition-colors hover:text-[#FE5000] hover:decoration-[#FE5000] cursor-pointer"
              >
                <span>Stage {step.number} details</span>
                <ArrowDown className="h-3.5 w-3.5" strokeWidth={2} />
              </button>
            )}
          </motion.div>
        </div>
      </div>
    </li>
  );
}

interface ReachAcronymStorySectionProps {
  onJumpToStage?: (stageId: string, letter: string) => void;
}

export function ReachAcronymStorySection({
  onJumpToStage,
}: ReachAcronymStorySectionProps) {
  const storyListRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: storyListRef,
    offset: ["start 0.72", "end 0.65"],
  });

  const threadProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  const scrollToAcronymLetter = (letter: ReachStep["letter"]) => {
    const el = document.getElementById(
      `acronym-story-${letter.toLowerCase()}`
    );
    if (el) {
      el.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "center",
      });
    }
  };

  return (
    <section
      aria-labelledby="reach-acronym-story-heading"
      className="paper-grain relative border-b border-[#653819]/15 bg-[#F7F3EC] text-[#1C1E21]"
    >
      <div className="relative z-10 mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8 lg:py-26">
        {/* Quiet Editorial Opening */}
        <header className="max-w-3xl">
          <p className="inline-flex items-center gap-2.5 text-[11px] font-bold tracking-[0.18em] text-[#653819] uppercase">
            <span
              aria-hidden="true"
              className="h-[2px] w-7 bg-[#FE5000]"
            />
            <span>The Story Behind the Acronym</span>
          </p>

          <h2
            id="reach-acronym-story-heading"
            className="mt-4 font-display text-3xl leading-[1.08] font-extrabold text-[#1C1E21] sm:text-4xl lg:text-[3rem]"
          >
            Five letters.{" "}
            <span className="font-medium italic text-[#653819]">
              One continuous human story.
            </span>
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4B5563] sm:text-lg">
            Scroll through{" "}
            <strong className="font-semibold text-[#1C1E21]">
              R · E · A · C · H
            </strong>{" "}
            to see how local recruitment grows into practical capability, real
            work, dependable earning, and value handed back to Cape Town
            communities.
          </p>

          {/* Compact Keyboard-Accessible Acronym Anchor Index */}
          <nav
            aria-label="Jump to a letter in the R.E.A.C.H. story"
            className="mt-8 flex flex-wrap items-center gap-2 sm:gap-3"
          >
            {REACH_STEPS.map((step, idx) => (
              <React.Fragment key={step.letter}>
                <button
                  type="button"
                  onClick={() => scrollToAcronymLetter(step.letter)}
                  aria-label={`Jump to ${step.letter}: ${step.title}`}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[#653819]/20 bg-white/80 px-3.5 font-display text-lg font-extrabold text-[#2C180B] transition-colors hover:border-[#FE5000] hover:bg-[#FFF1EA] hover:text-[#FE5000] cursor-pointer"
                >
                  {step.letter}
                </button>
                {idx < REACH_STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="text-sm font-bold text-[#653819]/40"
                  >
                    ·
                  </span>
                )}
              </React.Fragment>
            ))}
          </nav>
        </header>

        {/* Continuous Connected Story Spine */}
        <div
          ref={storyListRef}
          className="relative mt-10 border-t border-[#653819]/15 sm:mt-14 sm:pl-8"
        >
          {/* Quiet Vertical Connecting Thread (Desktop/Tablet) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-14 bottom-16 left-2 hidden w-[1.5px] bg-[#653819]/15 sm:block"
          >
            <motion.div
              style={
                prefersReduced
                  ? { scaleY: 1, transformOrigin: "top" }
                  : { scaleY: threadProgress, transformOrigin: "top" }
              }
              className="h-full w-full bg-gradient-to-b from-[#653819] via-[#FE5000] to-[#006747]"
            />
          </div>

          <ol className="m-0 list-none p-0">
            {REACH_STEPS.map((step, index) => (
              <AcronymStoryRow
                key={step.letter}
                step={step}
                index={index}
                total={REACH_STEPS.length}
                onJumpToStage={onJumpToStage}
              />
            ))}
          </ol>
        </div>

        {/* Calm Editorial Closing Bridge into the Detailed Stages Below */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#653819]/15 pt-8">
          <p className="max-w-xl font-display text-base italic text-[#653819] sm:text-lg">
            Together, R · E · A · C · H turns first-time local opportunity into
            lasting community strength.
          </p>
          {onJumpToStage && (
            <button
              type="button"
              onClick={() => onJumpToStage("stage-r", "R")}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#653819]/25 bg-white px-5 py-2 text-sm font-bold text-[#1C1E21] transition-colors hover:border-[#FE5000] hover:text-[#FE5000] cursor-pointer"
            >
              <span>Explore full stage breakdown</span>
              <ArrowDown className="h-4 w-4" strokeWidth={2} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
