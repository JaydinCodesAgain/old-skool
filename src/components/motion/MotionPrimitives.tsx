"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  MotionConfig,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";

export const SPRING_PHYSICS = {
  type: "spring" as const,
  stiffness: 260,
  damping: 24,
};

export const POP_SPRING = {
  type: "spring" as const,
  stiffness: 320,
  damping: 24,
  mass: 0.85,
};

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT_ONCE = { once: true, amount: 0.15 } as const;

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
    </MotionConfig>
  );
}

/** Crisp top-of-page scroll progress hairline */
export function ScrollProgressBar({ className }: { className?: string }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className={cn(
        "pointer-events-none h-[2.5px] w-full bg-gradient-to-r from-brand-brown via-brand-orange to-brand-green",
        className
      )}
    />
  );
}

/** Readable static sections; keep existing props for route compatibility. */
interface ScrollPhaseSectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  ariaLabelledBy?: string;
  disablePhaseOut?: boolean;
  preserveSticky?: boolean;
}

export function ScrollPhaseSection({ children, className, id, ariaLabelledBy }: ScrollPhaseSectionProps) {
  return (
    <section id={id} aria-labelledby={ariaLabelledBy} className={cn("relative", className)}>
      {children}
    </section>
  );
}

/**
 * Pop-up-one-by-one card/element reveal.
 * Uses crisp spring pop (scale + rise + opacity) with sequential index delay
 * and re-triggers smoothly when scrolling back through sections.
 */
interface PopUpItemProps {
  children: React.ReactNode;
  index?: number;
  staggerSec?: number;
  className?: string;
  once?: boolean;
}

export function PopUpItem({
  children,
  index = 0,
  staggerSec = 0.085,
  className,
  once = false,
}: PopUpItemProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once, amount: 0.12, margin: "0px 0px -32px 0px" }}
      transition={{
        ...POP_SPRING,
        delay: Math.min(index * staggerSec, 0.42),
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Editorial masked line-by-line typography reveal (tracks outer non-clipped wrapper) */
interface MaskedTextLinesProps {
  lines: React.ReactNode[];
  className?: string;
  lineClassName?: string;
  delayStart?: number;
  once?: boolean;
}

export function MaskedTextLines({
  lines,
  className,
  lineClassName,
  delayStart = 0.05,
  once = true,
}: MaskedTextLinesProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const prefersReduced = useReducedMotion();
  const isInView = useInView(containerRef, { once, amount: 0.1 });

  return (
    <span ref={containerRef} className={cn("block", className)}>
      {lines.map((line, i) => (
        <span
          key={i}
          className={cn("block overflow-hidden pb-[0.08em]", lineClassName)}
        >
          <motion.span
            className="block"
            initial={prefersReduced ? false : { y: "105%", opacity: 0.01 }}
            animate={
              prefersReduced || isInView
                ? { y: "0%", opacity: 1 }
                : { y: "105%", opacity: 0.01 }
            }
            transition={{
              duration: 0.68,
              delay: delayStart + i * 0.1,
              ease: EDITORIAL_EASE,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** Scroll-linked subtle vertical parallax frame for photography */
interface ScrollParallaxMediaProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  /** Keep a completely static crop on viewports narrower than 768px */
  disableOnMobile?: boolean;
}

export function ScrollParallaxMedia({
  children,
  className,
  strength = 18,
  disableOnMobile = false,
}: ScrollParallaxMediaProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [isSmallScreen, setIsSmallScreen] = useState(disableOnMobile);

  useEffect(() => {
    if (!disableOnMobile || typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsSmallScreen(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [disableOnMobile]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-strength, strength]);
  const isStatic = Boolean(prefersReduced || (disableOnMobile && isSmallScreen));

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.div
        style={isStatic ? undefined : { y, scale: 1.07 }}
        className="absolute inset-0"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface KineticRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
}

export function KineticReveal({
  children,
  delay = 0,
  className,
  yOffset = 22,
}: KineticRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ ...SPRING_PHYSICS, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxPhotoFrameProps {
  children: React.ReactNode;
  className?: string;
}

export function ParallaxPhotoFrame({
  children,
  className = "",
}: ParallaxPhotoFrameProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [5, -5]), {
    stiffness: 220,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-5, 5]), {
    stiffness: 220,
    damping: 24,
  });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(px);
    y.set(py);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  durationMs?: number;
}

export function AnimatedCounter({
  value,
  suffix = "",
  durationMs = 1400,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    let frameId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, value, durationMs]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}
