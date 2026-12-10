"use client";

import React from "react";
import { PARTNER_COMPANIES } from "@/data/experience";

interface PartnerMarqueeProps {
  heading?: string;
}

const BRAND_HOVER_COLORS: Record<string, string> = {
  rlabs: "group-hover:border-brand-orange group-hover:text-brand-orange group-hover:bg-brand-orange-soft",
  "soar-soak": "group-hover:border-brand-green group-hover:text-brand-green group-hover:bg-brand-green-soft",
  "jonathan-baartman": "group-hover:border-brand-brown group-hover:text-brand-brown group-hover:bg-brand-brown-soft",
  gearmaxbfn: "group-hover:border-brand-orange group-hover:text-brand-orange group-hover:bg-brand-orange-soft",
  "essence-hair": "group-hover:border-brand-green group-hover:text-brand-green group-hover:bg-brand-green-soft",
  "sa-lending-network": "group-hover:border-brand-brown group-hover:text-brand-brown group-hover:bg-brand-brown-soft",
  "cape-estates": "group-hover:border-brand-green group-hover:text-brand-green group-hover:bg-brand-green-soft",
  "western-cape-supply": "group-hover:border-brand-orange group-hover:text-brand-orange group-hover:bg-brand-orange-soft",
};

function PartnerPill({
  partner,
}: {
  partner: (typeof PARTNER_COMPANIES)[number];
}) {
  const hoverStyle =
    BRAND_HOVER_COLORS[partner.id] ??
    "group-hover:border-brand-orange group-hover:text-brand-orange group-hover:bg-brand-orange-soft";

  return (
    <div
      className={`group mx-2.5 flex shrink-0 items-center gap-3 rounded-2xl border border-border bg-white px-5 py-3 text-muted grayscale transition-all duration-300 hover:grayscale-0 hover:-translate-y-0.5 hover:shadow-md ${hoverStyle}`}
    >
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-xl font-mono-accent text-xs font-bold transition-colors ${
          partner.featured
            ? "bg-ink text-white group-hover:bg-brand-orange"
            : "bg-brand-brown-soft text-brand-brown group-hover:bg-brand-green group-hover:text-white"
        }`}
      >
        {partner.name
          .split(/[\s/]+/)
          .slice(0, 2)
          .map((w) => w[0])
          .join("")
          .toUpperCase()}
      </span>
      <div className="leading-tight">
        <div className="font-display text-sm font-bold text-ink transition-colors group-hover:text-current">
          {partner.name}
        </div>
        <div className="font-mono-accent text-[10px] font-semibold tracking-wider text-muted/80 uppercase">
          {partner.featured ? "Ecosystem Partner" : partner.sector}
        </div>
      </div>
    </div>
  );
}

export function PartnerMarquee({
  heading = "Companies Worked With & Ecosystem Partners",
}: PartnerMarqueeProps) {
  return (
    <section
      aria-label={heading}
      className="border-y border-border bg-white/70 py-8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
          <p className="font-mono-accent text-xs font-bold tracking-[0.14em] text-brand-brown uppercase">
            {heading}
          </p>
          <p className="text-xs text-muted">
            Hover any partner to pause &amp; reveal colour
          </p>
        </div>
      </div>

      <div className="marquee-wrapper relative mt-5 overflow-hidden">
        {/* Soft edge fade gradients */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-[#FBF9F6] to-transparent sm:w-24"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-[#FBF9F6] to-transparent sm:w-24"
        />

        <div className="animate-marquee py-1">
          {/* Track 1 */}
          <div className="flex items-center">
            {PARTNER_COMPANIES.map((partner) => (
              <PartnerPill key={`t1-${partner.id}`} partner={partner} />
            ))}
          </div>
          {/* Track 2 (seamless duplicate) */}
          <div className="flex items-center" aria-hidden="true">
            {PARTNER_COMPANIES.map((partner) => (
              <PartnerPill key={`t2-${partner.id}`} partner={partner} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
