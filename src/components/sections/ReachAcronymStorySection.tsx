"use client";

import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Check } from "lucide-react";
import { REACH_STEPS, type ReachStep } from "@/data/reach";

const ACCENT_HEX: Record<ReachStep["accent"], string> = {
  brown: "#653819",
  orange: "#C43B00",
  green: "#006747",
};

function ScrollRevealWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  const y = useTransform(progress, range, [6, 0]);

  return (
    <motion.span style={{ opacity, y }} className="inline-block">
      {word}&nbsp;
    </motion.span>
  );
}

function ScrollRevealDetailCard({
  detail,
  accentColor,
  progress,
  index,
  prefersReduced,
}: {
  detail: string;
  accentColor: string;
  progress: MotionValue<number>;
  index: number;
  prefersReduced: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const start = 0.34 + index * 0.1;
  const end = Math.min(start + 0.28, 0.96);
  const opacity = useTransform(progress, [start, end], [0.15, 1]);
  const y = useTransform(progress, [start, end], [24, 0]);
  const scale = useTransform(progress, [start, end], [0.97, 1]);

  const handleMouseMove = (event: React.MouseEvent<HTMLLIElement>) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    cardRef.current.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    cardRef.current.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <motion.li
      style={prefersReduced ? undefined : { opacity, y, scale }}
      onMouseMove={handleMouseMove}
      className="group"
    >
      <div
        ref={cardRef}
        style={
          {
            "--card-accent": accentColor,
            "--card-accent-soft": `${accentColor}16`,
          } as React.CSSProperties
        }
        className="relative h-full overflow-hidden rounded-xl border border-[#E2DDD5] bg-white/90 px-4 py-4 text-sm leading-relaxed font-medium text-[#1C1E21] shadow-[0_1px_2px_rgba(44,24,11,0.04)] transition-[transform,border-color,box-shadow,background-color] duration-300 ease-out will-change-transform group-hover:-translate-y-1 group-hover:border-[#653819]/35 group-hover:bg-white group-hover:shadow-[0_14px_32px_-16px_rgba(44,24,11,0.22)] motion-reduce:group-hover:translate-y-0"
      >
        {/* Zero-rerender pointer-tracking accent spotlight */}
        {!prefersReduced && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(220px circle at var(--mx, 50%) var(--my, 50%), var(--card-accent-soft), transparent 72%)",
            }}
          />
        )}

        {/* Expanding left accent hairline */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[3px] origin-center scale-y-0 transition-transform duration-300 ease-out group-hover:scale-y-100"
          style={{ backgroundColor: accentColor }}
        />

        <div className="relative z-10 flex items-start gap-3">
          <span
            className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-(--card-accent-soft) text-(--card-accent) transition-[transform,background-color,color] duration-300 ease-out group-hover:scale-105 group-hover:bg-(--card-accent) group-hover:text-white"
          >
            <Check className="h-3.5 w-3.5" strokeWidth={2.8} />
          </span>
          <span className="transition-transform duration-300 ease-out group-hover:translate-x-0.5">
            {detail}
          </span>
        </div>
      </div>
    </motion.li>
  );
}

interface AcronymStoryRowProps {
  step: ReachStep;
  index: number;
}

function AcronymStoryRow({ step, index }: AcronymStoryRowProps) {
  const rowRef = useRef<HTMLLIElement>(null);
  const prefersReduced = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start 0.94", "center 0.45"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 105,
    damping: 24,
    mass: 0.38,
  });

  // 1. Monumental letter fluid glide & illumination
  const letterOpacity = useTransform(smooth, [0, 0.48], [0.2, 1]);
  const letterScale = useTransform(smooth, [0, 0.5], [0.86, 1]);
  const letterY = useTransform(smooth, [0, 0.5], [32, 0]);

  // 2. Title rise
  const titleOpacity = useTransform(smooth, [0.04, 0.42], [0.15, 1]);
  const titleY = useTransform(smooth, [0.04, 0.46], [28, 0]);

  // 3. Body paragraph glide & clarify
  const bodyOpacity = useTransform(smooth, [0.24, 0.68], [0.18, 1]);
  const bodyY = useTransform(smooth, [0.24, 0.68], [26, 0]);

  // 4. Closing impact quote glide
  const impactOpacity = useTransform(smooth, [0.56, 0.96], [0.15, 1]);
  const impactY = useTransform(smooth, [0.56, 0.96], [20, 0]);

  const accentColor = ACCENT_HEX[step.accent];
  const summaryWords = step.summary.split(" ");

  return (
    <li
      ref={rowRef}
      id={`acronym-story-${step.letter.toLowerCase()}`}
      className={`scroll-mt-28 py-16 sm:py-24 lg:py-28 ${
        index > 0 ? "border-t border-[#653819]/15" : ""
      }`}
    >
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-12 sm:items-start sm:gap-10">
        {/* Left: Monumental Fluid Letter */}
        <div className="sm:col-span-3 sm:sticky sm:top-32">
          <div className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className="hidden h-3 w-3 -ml-[34px] shrink-0 rounded-full ring-4 ring-[#F7F3EC] sm:inline-block"
              style={{ backgroundColor: accentColor }}
            />
            <motion.span
              aria-hidden="true"
              style={
                prefersReduced
                  ? { color: accentColor }
                  : {
                      color: accentColor,
                      opacity: letterOpacity,
                      scale: letterScale,
                      y: letterY,
                      transformOrigin: "left center",
                    }
              }
              className="block font-display text-[5.5rem] leading-[0.88] font-extrabold tracking-tight sm:text-[7.5rem] lg:text-[9rem]"
            >
              {step.letter}
            </motion.span>
          </div>
        </div>

        {/* Right: Layered Scroll-Animated Narrative & Practical Details */}
        <div className="sm:col-span-9">
          <motion.h2
            style={
              prefersReduced
                ? undefined
                : { opacity: titleOpacity, y: titleY }
            }
            className="font-display text-3xl leading-[1.06] font-extrabold text-[#1C1E21] sm:text-4xl lg:text-[3rem]"
          >
            <span className="sr-only">
              {step.letter} stands for {step.title}
            </span>
            <span aria-hidden="true">{step.title}</span>
          </motion.h2>

          {/* Word-by-word scroll-scrubbed lead paragraph */}
          <p className="mt-5 max-w-2xl font-display text-xl leading-snug font-semibold text-[#2C180B] sm:text-2xl">
            {prefersReduced
              ? step.summary
              : summaryWords.map((word, wordIdx) => {
                  const start = 0.12 + (wordIdx / summaryWords.length) * 0.36;
                  const end = Math.min(start + 0.16, 0.72);
                  return (
                    <ScrollRevealWord
                      key={`${step.letter}-w-${wordIdx}`}
                      word={word}
                      progress={smooth}
                      range={[start, end]}
                    />
                  );
                })}
          </p>

          {/* Main narrative paragraph with smooth scroll glide */}
          <motion.p
            style={
              prefersReduced ? undefined : { opacity: bodyOpacity, y: bodyY }
            }
            className="mt-4 max-w-2xl text-base leading-relaxed text-[#4B5563] sm:text-lg sm:leading-[1.75]"
          >
            {step.body}
          </motion.p>

          {/* Progressively staggered practical detail cards */}
          <ul className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {step.details.map((detail, detailIdx) => (
              <ScrollRevealDetailCard
                key={detail}
                detail={detail}
                accentColor={accentColor}
                progress={smooth}
                index={detailIdx}
                prefersReduced={prefersReduced}
              />
            ))}
          </ul>

          {/* Closing italic impact line */}
          <motion.p
            style={
              prefersReduced
                ? { color: accentColor }
                : { color: accentColor, opacity: impactOpacity, y: impactY }
            }
            className="mt-6 font-display text-lg font-medium italic sm:text-xl"
          >
            &ldquo;{step.impactLine}&rdquo;
          </motion.p>
        </div>
      </div>
    </li>
  );
}

export function ReachAcronymStorySection() {
  const storyListRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: storyListRef,
    offset: ["start 0.78", "end 0.72"],
  });

  const threadProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      aria-label="How the five stages work"
      className="paper-grain relative border-b border-[#653819]/15 bg-[#F7F3EC] text-[#1C1E21]"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div ref={storyListRef} className="relative sm:pl-9">
          {/* Smooth Vertical Progress Spine */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-20 bottom-20 left-2 hidden w-[2px] bg-[#653819]/15 sm:block"
          >
            <motion.div
              style={
                prefersReduced
                  ? { scaleY: 1, transformOrigin: "top" }
                  : { scaleY: threadProgress, transformOrigin: "top" }
              }
              className="h-full w-full bg-gradient-to-b from-[#653819] via-[#C43B00] to-[#006747]"
            />
          </div>

          <ol className="m-0 list-none p-0">
            {REACH_STEPS.map((step, index) => (
              <AcronymStoryRow key={step.letter} step={step} index={index} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
