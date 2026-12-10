"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

export type BrandLogoVariant =
  | "main"
  | "reach"
  | "greenery"
  | "hopndrop"
  | "cleaning";

interface BrandLogoProps {
  variant: BrandLogoVariant;
  className?: string;
  imgClassName?: string;
  /** Wrap light-ground logos cleanly when rendered on dark surfaces without altering the logo */
  onDarkSurface?: boolean;
  priority?: boolean;
}

const LOGO_META: Record<
  BrandLogoVariant,
  {
    src: string;
    alt: string;
    width: number;
    height: number;
    fallbackTitle: string;
    fallbackSub: string;
    accent: string;
    needsLightPlateOnDark: boolean;
  }
> = {
  main: {
    src: "/logos/main-logo.png",
    alt: "Old School — A business development company",
    width: 427,
    height: 346,
    fallbackTitle: "Old School",
    fallbackSub: "A business development company",
    accent: "#653819",
    needsLightPlateOnDark: true,
  },
  reach: {
    src: "/logos/reach-logo.png",
    alt: "R.E.A.C.H. — Empowering People, Strengthening Communities",
    width: 812,
    height: 812,
    fallbackTitle: "R.E.A.C.H.",
    fallbackSub: "Empowering People",
    accent: "#FE5000",
    needsLightPlateOnDark: false,
  },
  greenery: {
    src: "/logos/os-greenery-logo.png",
    alt: "Old School Greenery & Maintenance — Nature's Balance, Crafted with Care",
    width: 998,
    height: 357,
    fallbackTitle: "Old S Green",
    fallbackSub: "Greenery & Maintenance",
    accent: "#006747",
    needsLightPlateOnDark: true,
  },
  hopndrop: {
    src: "/logos/hop-n-drop-logo.png",
    alt: "Hop & Drop — Fast, Friendly, Reliable Movers",
    width: 787,
    height: 786,
    fallbackTitle: "Hop & Drop",
    fallbackSub: "Make Your Move",
    accent: "#FE5000",
    needsLightPlateOnDark: false,
  },
  cleaning: {
    src: "/logos/gcwr-logo.png",
    alt: "Old School GCWR — Garage Cleaning & Waste Recycling",
    width: 1000,
    height: 323,
    fallbackTitle: "Old School GCWR",
    fallbackSub: "Garage & Waste Recycling",
    accent: "#006747",
    needsLightPlateOnDark: false,
  },
};

export function BrandLogo({
  variant,
  className,
  imgClassName,
  onDarkSurface = false,
  priority = false,
}: BrandLogoProps) {
  const [hasError, setHasError] = useState(false);
  const meta = LOGO_META[variant];

  const plateClass =
    onDarkSurface && meta.needsLightPlateOnDark
      ? "rounded-xl bg-[#FDFBF7] px-3.5 py-2.5 shadow-sm ring-1 ring-border/50"
      : "";

  if (hasError) {
    return (
      <div
        className={cn(
          "inline-flex shrink-0 items-center gap-2.5 rounded-xl border border-border bg-white px-3.5 py-2",
          className
        )}
        role="img"
        aria-label={meta.alt}
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="16" cy="16" r="15" fill={meta.accent} fillOpacity="0.12" />
          <circle cx="16" cy="16" r="14" stroke={meta.accent} strokeWidth="1.75" />
          <text
            x="16"
            y="20"
            textAnchor="middle"
            fill={meta.accent}
            fontSize="11"
            fontWeight="700"
            fontFamily="Georgia, serif"
          >
            OS
          </text>
        </svg>
        <div className="leading-tight">
          <div className="font-display text-sm font-bold text-ink">
            {meta.fallbackTitle}
          </div>
          <div className="text-[10px] font-medium tracking-wide text-muted uppercase">
            {meta.fallbackSub}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "inline-flex shrink-0 items-center justify-center select-none",
        plateClass,
        className
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={meta.src}
        alt={meta.alt}
        width={meta.width}
        height={meta.height}
        style={{ aspectRatio: `${meta.width} / ${meta.height}` }}
        fetchPriority={priority ? "high" : "auto"}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        onError={() => setHasError(true)}
        className={cn(
          "block h-full w-auto max-w-full object-contain [image-rendering:-webkit-optimize-contrast]",
          imgClassName
        )}
      />
    </div>
  );
}
