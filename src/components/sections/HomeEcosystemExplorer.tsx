"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import {
  ECOSYSTEM_ITEMS,
  type EcosystemCategory,
} from "@/data/ecosystem";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { trackEvent } from "@/lib/analytics";
import {
  EDITORIAL_EASE,
  MaskedTextLines,
  POP_SPRING,
  PopUpItem,
  SPRING_PHYSICS,
  ScrollPhaseSection,
} from "@/components/motion/MotionPrimitives";

const CATEGORIES: EcosystemCategory[] = [
  "All",
  "Business & Capital",
  "People & Skills",
  "Operating Services",
];

export function HomeEcosystemExplorer() {
  const [category, setCategory] = useState<EcosystemCategory>("All");
  const [selectedId, setSelectedId] = useState<string>(ECOSYSTEM_ITEMS[0].id);

  const visibleItems =
    category === "All"
      ? ECOSYSTEM_ITEMS
      : ECOSYSTEM_ITEMS.filter((item) => item.category === category);

  const activeItem =
    visibleItems.find((item) => item.id === selectedId) ?? visibleItems[0];
  const isPortraitPhoto = activeItem.image.includes("hopndrop-office");

  const handleCategoryChange = (nextCategory: EcosystemCategory) => {
    setCategory(nextCategory);
    const nextList =
      nextCategory === "All"
        ? ECOSYSTEM_ITEMS
        : ECOSYSTEM_ITEMS.filter((item) => item.category === nextCategory);
    if (!nextList.some((item) => item.id === selectedId) && nextList[0]) {
      setSelectedId(nextList[0].id);
    }
  };

  return (
    <ScrollPhaseSection
      id="ecosystem"
      ariaLabelledBy="ecosystem-heading"
      className="paper-grain scroll-mt-24 border-b border-[#653819]/12 bg-[#F7F3EC] py-18 sm:py-24"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header + Single-Row Gliding Filter Bar */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#653819]/15 pb-9 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[#FE5000] uppercase">
              <span className="h-[2px] w-6 bg-[#FE5000]" />
              <span>The Seven-Pillar Ecosystem</span>
            </p>
            <h2
              id="ecosystem-heading"
              className="mt-3 font-display text-3xl leading-[1.06] font-extrabold text-[#1C1E21] sm:text-4xl lg:text-[2.75rem]"
            >
              <MaskedTextLines
                lines={[
                  <span key="e1">Seven connected pillars</span>,
                  <span key="e2" className="font-semibold italic text-[#653819]">
                    under one business house.
                  </span>,
                ]}
              />
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Select any operating arm, training division, or commercial service
              below to explore what it does, who it serves, and your next step.
            </p>
          </div>

          {/* Smooth Gliding Single-Row Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter ecosystem divisions"
            className="no-scrollbar inline-flex max-w-full shrink-0 items-center gap-1 overflow-x-auto rounded-2xl border border-[#653819]/15 bg-white/90 p-1.5 shadow-xs backdrop-blur-xs lg:flex-nowrap"
          >
            {CATEGORIES.map((cat) => {
              const isSelected = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryChange(cat)}
                  className={`relative min-h-10 shrink-0 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer xl:px-4 xl:text-sm ${
                    isSelected
                      ? "text-white"
                      : "text-[#1C1E21] hover:text-[#FE5000]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="ecosystem-filter-pill"
                      transition={SPRING_PHYSICS}
                      className="absolute inset-0 rounded-xl bg-[#2C180B] shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Master / Detail Interactive Portfolio */}
        <div className="mt-9 grid grid-cols-1 gap-7 lg:grid-cols-12">
          {/* MASTER LIST — Pop-up-one-by-one Index Rail */}
          <div
            role="tablist"
            aria-label="Old School Products and Services"
            className="no-scrollbar flex gap-2.5 overflow-x-auto pb-2 lg:col-span-5 lg:flex-col lg:gap-2 lg:overflow-visible lg:pb-0"
          >
            {visibleItems.map((item, idx) => {
              const isActive = item.id === activeItem.id;
              return (
                <PopUpItem
                  key={item.id}
                  index={idx}
                  staggerSec={0.055}
                  className="shrink-0 lg:shrink"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setSelectedId(item.id);
                      trackEvent("subsidiary_click", {
                        subsidiaryName: item.shortName,
                        sourceSection: "homepage_ecosystem_explorer",
                      });
                    }}
                    className={`group relative flex min-h-[68px] w-[225px] items-center justify-between gap-3 overflow-hidden rounded-2xl border px-4 py-3.5 text-left transition-all duration-300 cursor-pointer lg:w-full ${
                      isActive
                        ? "border-transparent text-white shadow-[0_14px_30px_-14px_rgba(30,17,8,0.55)]"
                        : "border-[#653819]/12 bg-white/90 text-[#1C1E21] hover:border-[#653819]/35 hover:bg-white hover:shadow-xs"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="ecosystem-active-rail"
                        transition={SPRING_PHYSICS}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-2xl bg-[#1E1108]"
                      />
                    )}

                    <span
                      aria-hidden="true"
                      className="relative z-10 h-9 w-1 shrink-0 rounded-full transition-opacity"
                      style={{
                        backgroundColor: item.accentColor,
                        opacity: isActive ? 1 : 0.45,
                      }}
                    />

                    <div className="relative z-10 flex flex-1 items-start gap-3">
                      <span
                        className={`mt-0.5 text-xs font-bold tabular-nums ${
                          isActive ? "text-[#FE5000]" : "text-[#653819]"
                        }`}
                      >
                        {item.index}
                      </span>
                      <div>
                        <span className="block font-display text-sm font-bold sm:text-base">
                          {item.shortName}
                        </span>
                        <span
                          className={`mt-0.5 block text-xs ${
                            isActive ? "text-[#F7F3EC]/75" : "text-[#4B5563]"
                          }`}
                        >
                          {item.category}
                        </span>
                      </div>
                    </div>

                    <ArrowRight
                      className={`relative z-10 h-4 w-4 shrink-0 transition-transform duration-300 ${
                        isActive
                          ? "translate-x-1 text-[#FE5000]"
                          : "text-[#653819]/45 group-hover:translate-x-1 group-hover:text-[#1C1E21]"
                      }`}
                      strokeWidth={2}
                    />
                  </button>
                </PopUpItem>
              );
            })}
          </div>

          {/* DETAIL DOSSIER PANEL */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeItem.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 16, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.985 }}
                transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
                className="card-editorial flex h-full flex-col overflow-hidden rounded-3xl border border-[#653819]/15 bg-white"
              >
                {/* Visual Top Stage */}
                <div className="relative h-60 w-full overflow-hidden bg-[#1E1108] sm:h-68">
                  <motion.div
                    initial={{ scale: 1.07 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={activeItem.image}
                      alt={activeItem.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 680px, 100vw"
                      className={`object-cover ${
                        isPortraitPhoto ? "object-[50%_18%]" : "object-center"
                      }`}
                    />
                  </motion.div>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1E1108]/92 via-[#1E1108]/32 to-transparent"
                  />

                  <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-end justify-between gap-4">
                    <div className="max-w-md">
                      <span
                        className="inline-flex items-center rounded-full px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-white uppercase"
                        style={{ backgroundColor: activeItem.accentColor }}
                      >
                        {activeItem.index} · {activeItem.category}
                      </span>
                      <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                        {activeItem.name}
                      </h3>
                    </div>

                    {activeItem.logoVariant && (
                      <div className="rounded-2xl bg-white/97 px-3.5 py-2.5 shadow-xl ring-1 ring-black/5">
                        <BrandLogo
                          variant={activeItem.logoVariant}
                          className="h-14 sm:h-16 w-auto"
                          imgClassName="h-14 sm:h-16 w-auto"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Structured Editorial Dossier Content */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <p className="font-display text-lg font-medium italic text-[#653819]">
                      &ldquo;{activeItem.tagline}&rdquo;
                    </p>

                    <dl className="mt-6 grid grid-cols-1 gap-5 border-t border-[#E2DDD5] pt-6 sm:grid-cols-3">
                      <div>
                        <dt className="text-[11px] font-bold tracking-[0.14em] text-[#653819] uppercase">
                          What it is
                        </dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-[#1C1E21]">
                          {activeItem.whatItIs}
                        </dd>
                      </div>

                      <div className="sm:border-l sm:border-[#E2DDD5] sm:pl-5">
                        <dt className="text-[11px] font-bold tracking-[0.14em] text-[#653819] uppercase">
                          Who it is for
                        </dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                          {activeItem.whoItIsFor}
                        </dd>
                      </div>

                      <div className="sm:border-l sm:border-[#E2DDD5] sm:pl-5">
                        <dt className="text-[11px] font-bold tracking-[0.14em] text-[#653819] uppercase">
                          Problem it solves
                        </dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                          {activeItem.problemSolved}
                        </dd>
                      </div>
                    </dl>

                    {/* Staggered Key Highlights */}
                    <ul className="mt-6 grid grid-cols-1 gap-2.5 border-t border-[#E2DDD5] pt-6 sm:grid-cols-3">
                      {activeItem.highlights.map((point, idx) => (
                        <motion.li
                          key={point}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ ...POP_SPRING, delay: 0.12 + idx * 0.07 }}
                          className="flex items-start gap-2 rounded-xl bg-[#F7F3EC]/75 p-3 text-xs font-medium leading-relaxed text-[#1C1E21]"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0"
                            style={{ color: activeItem.accentColor }}
                            strokeWidth={2.6}
                          />
                          <span>{point}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Next Action Bar */}
                  <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#E2DDD5] pt-5">
                    <motion.div
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      transition={SPRING_PHYSICS}
                    >
                      <Link
                        href={activeItem.nextActionHref}
                        className="btn-sheen inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-opacity hover:opacity-95"
                        style={{ backgroundColor: activeItem.accentColor }}
                      >
                        <span>{activeItem.nextActionLabel}</span>
                        <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                      </Link>
                    </motion.div>

                    {activeItem.secondaryHref && activeItem.secondaryLabel && (
                      <Link
                        href={activeItem.secondaryHref}
                        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#653819]/20 bg-[#F7F3EC] px-5 py-2.5 text-sm font-semibold text-[#1C1E21] transition-colors hover:border-[#2C180B] hover:bg-[#2C180B] hover:text-white"
                      >
                        <span>{activeItem.secondaryLabel}</span>
                      </Link>
                    )}
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </ScrollPhaseSection>
  );
}
