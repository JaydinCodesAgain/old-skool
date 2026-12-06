"use client";

import React from "react";
import { PARTNER_COMPANIES } from "@/data/experience";

interface PartnerMarqueeProps {
  heading?: string;
}

const BRAND_HOVER_COLORS: Record<string, string> = {
  rlabs: "group-hover:border-[#FE5000] group-hover:text-[#FE5000] group-hover:bg-[#FFF1EA]",
  "soar-soak": "group-hover:border-[#006747] group-hover:text-[#006747] group-hover:bg-[#E6F2EE]",
  "jonathan-baartman": "group-hover:border-[#653819] group-hover:text-[#653819] group-hover:bg-[#F5EFEA]",
  gearmaxbfn: "group-hover:border-[#FE5000] group-hover:text-[#FE5000] group-hover:bg-[#FFF1EA]",
  "essence-hair": "group-hover:border-[#006747] group-hover:text-[#006747] group-hover:bg-[#E6F2EE]",
  "sa-lending-network": "group-hover:border-[#653819] group-hover:text-[#653819] group-hover:bg-[#F5EFEA]",
  "cape-estates": "group-hover:border-[#006747] group-hover:text-[#006747] group-hover:bg-[#E6F2EE]",
  "western-cape-supply": "group-hover:border-[#FE5000] group-hover:text-[#FE5000] group-hover:bg-[#FFF1EA]",
};

function PartnerPill({
  partner,
}: {
  partner: (typeof PARTNER_COMPANIES)[number];
}) {
  const hoverStyle =
    BRAND_HOVER_COLORS[partner.id] ??
    "group-hover:border-[#FE5000] group-hover:text-[#FE5000] group-hover:bg-[#FFF1EA]";

  return (
    <div
      className={`group mx-2.5 flex shrink-0 items-center gap-3 rounded-2xl border border-[#E2DDD5] bg-white px-5 py-3 text-[#4B5563] grayscale transition-all duration-300 hover:grayscale-0 hover:-translate-y-0.5 hover:shadow-md ${hoverStyle}`}
    >
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-xl font-mono-accent text-xs font-bold transition-colors ${
          partner.featured
            ? "bg-[#1C1E21] text-white group-hover:bg-[#FE5000]"
            : "bg-[#F5EFEA] text-[#653819] group-hover:bg-[#006747] group-hover:text-white"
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
        <div className="font-display text-sm font-bold text-[#1C1E21] transition-colors group-hover:text-current">
          {partner.name}
        </div>
        <div className="font-mono-accent text-[10px] font-semibold tracking-wider text-[#4B5563]/80 uppercase">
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
      className="border-y border-[#E2DDD5] bg-white/70 py-8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
          <p className="font-mono-accent text-xs font-bold tracking-[0.14em] text-[#653819] uppercase">
            {heading}
          </p>
          <p className="text-xs text-[#4B5563]">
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
