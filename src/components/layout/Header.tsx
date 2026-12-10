"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "motion/react";
import {
  Menu,
  X,
  ArrowRight,
  MessageCircle,
  Phone,
  GraduationCap,
  Wrench,
  Briefcase,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SITE_CONFIG } from "@/data/site-config";
import { trackEvent } from "@/lib/analytics";
import {
  SPRING_PHYSICS,
  ScrollProgressBar,
} from "@/components/motion/MotionPrimitives";

const MOBILE_PATHWAYS = [
  {
    label: "Learners",
    detail: "Academy & R.E.A.C.H. (Gr 10+)",
    href: "/academy",
    accent: "#FE5000",
    icon: GraduationCap,
  },
  {
    label: "Service Clients",
    detail: "Greenery · Hop & Drop · GCWR",
    href: "/subsidiaries",
    accent: "#006747",
    icon: Wrench,
  },
  {
    label: "Business Owners & Partners",
    detail: "Strategy · Sales · IT · Funding",
    href: "/business-development",
    accent: "#653819",
    icon: Briefcase,
  },
];

export function Header() {
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 36);
  });

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  const isNavItemActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    if (href === "/subsidiaries" && pathname.startsWith("/services/")) {
      return true;
    }
    if (href === "/business-development" && pathname === "/it-partnerships") return true;
    if (href === "/academy" && pathname.startsWith("/courses")) {
      return true;
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "glass-parchment border-b border-[#653819]/15 shadow-[0_10px_34px_-16px_rgba(44,24,11,0.18)]"
          : "border-b border-[#E2DDD5]/80 bg-[#F7F3EC]/95 backdrop-blur-md"
      } text-[#1C1E21]`}
      onKeyDown={(event) => {
        if (event.key === "Escape" && mobileOpen) {
          setMobileOpen(false);
          event.currentTarget
            .querySelector<HTMLButtonElement>(
              "[aria-controls='mobile-nav-drawer']"
            )
            ?.focus();
        }
      }}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 transition-all duration-300 sm:px-6 lg:px-8 ${
          isScrolled ? "h-[80px] lg:h-[86px]" : "h-[94px] sm:h-[100px] lg:h-[106px]"
        }`}
      >
        {/* Official Old School Logo — generous padding above & below so text never collides with edges or progress bar */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="group flex shrink-0 items-center rounded-xl bg-white/92 px-3 py-1.5 shadow-[0_2px_10px_-4px_rgba(44,24,11,0.14)] ring-1 ring-[#653819]/12 transition-all duration-300 hover:bg-white hover:ring-[#FE5000]/35 focus-visible:rounded-xl"
          aria-label="Old School — A business development company — Home"
        >
          <BrandLogo
            variant="main"
            className={`w-auto shrink-0 transition-all duration-300 ${
              isScrolled
                ? "h-[54px] sm:h-[58px] lg:h-[62px]"
                : "h-[66px] sm:h-[72px] lg:h-[78px]"
            }`}
            imgClassName="h-full w-auto shrink-0"
            priority
          />
        </Link>

        {/* Desktop Primary Navigation — crisp modern floating pill rail */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-0.5 rounded-full border border-[#653819]/12 bg-white/80 p-1.5 shadow-[0_2px_12px_-6px_rgba(44,24,11,0.12)] backdrop-blur-md xl:flex"
        >
          {SITE_CONFIG.navLinks.map((item) => {
            const active = isNavItemActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative inline-flex min-h-9 items-center whitespace-nowrap rounded-full px-2.5 py-1.5 text-[12.5px] font-semibold tracking-tight transition-colors 2xl:px-3.5 2xl:text-sm ${
                  active
                    ? "text-white"
                    : "text-[#1C1E21] hover:text-[#C43B00]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="header-active-pill"
                    transition={SPRING_PHYSICS}
                    className="absolute inset-0 rounded-full bg-[#2C180B] shadow-xs"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Primary CTA + Mobile Trigger */}
        <div className="flex shrink-0 items-center gap-2.5">
          <motion.div
            whileHover={{ y: -1.5 }}
            whileTap={{ scale: 0.97 }}
            transition={SPRING_PHYSICS}
            className="hidden sm:inline-flex"
          >
            <Link
              href="/contact"
              className="btn-sheen inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full bg-[#C43B00] px-5 py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_-6px_rgba(196,59,0,0.45)] transition-colors hover:bg-[#A63100]"
            >
              <span>Work With Us</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={2.2} />
            </Link>
          </motion.div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#653819]/20 bg-white text-[#1C1E21] shadow-xs transition-colors hover:border-[#C43B00] hover:text-[#C43B00] xl:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={2} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={2} />
            )}
          </button>
        </div>
      </div>

      {/* Live Scroll Progress Indicator */}
      <ScrollProgressBar className="absolute right-0 bottom-0 left-0" />

      {/* Polished Mobile Menu Experience */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 top-20 z-40 bg-[#2C180B]/55 backdrop-blur-xs xl:hidden"
              aria-hidden="true"
            />
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={SPRING_PHYSICS}
              className="absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-5.5rem)] overflow-y-auto border-b border-[#E2DDD5] bg-[#F7F3EC] px-4 pt-5 pb-7 shadow-2xl xl:hidden"
            >
              {/* Direct Audience Pathways */}
              <div>
                <p className="text-[11px] font-bold tracking-[0.14em] text-[#653819] uppercase">
                  Choose Your Pathway
                </p>
                <div className="mt-2.5 grid grid-cols-1 gap-2">
                  {MOBILE_PATHWAYS.map((pathway) => {
                    const Icon = pathway.icon;
                    return (
                      <Link
                        key={pathway.href}
                        href={pathway.href}
                        onClick={() => {
                          setMobileOpen(false);
                          trackEvent("pathway_card_click", {
                            destination: pathway.href,
                            sourcePage: `${pathname}#mobile-menu`,
                          });
                        }}
                        className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-[#E2DDD5] bg-white px-3.5 py-2.5 transition-colors hover:border-[#FE5000]"
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white"
                            style={{ backgroundColor: pathway.accent }}
                          >
                            <Icon className="h-4 w-4" strokeWidth={1.8} />
                          </span>
                          <div>
                            <span className="block text-sm font-bold text-[#1C1E21]">
                              {pathway.label}
                            </span>
                            <span className="block text-xs text-[#4B5563]">
                              {pathway.detail}
                            </span>
                          </div>
                        </div>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 text-[#653819]"
                          strokeWidth={1.8}
                        />
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Full Navigation Routes */}
              <nav
                aria-label="Mobile Navigation"
                className="mt-5 border-t border-[#E2DDD5] pt-4"
              >
                <p className="text-[11px] font-bold tracking-[0.14em] text-[#653819] uppercase">
                  Explore Ecosystem
                </p>
                <ul className="mt-2 grid grid-cols-2 gap-1.5">
                  {SITE_CONFIG.navLinks.map((link) => {
                    const active = isNavItemActive(link.href);
                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          aria-current={active ? "page" : undefined}
                          onClick={() => setMobileOpen(false)}
                          className={`flex min-h-11 items-center justify-between rounded-xl border px-3 py-2 text-sm font-semibold transition-colors ${
                            active
                              ? "border-[#C43B00] bg-[#FFF1EA] text-[#C43B00]"
                              : "border-transparent bg-white/80 text-[#1C1E21] hover:border-[#E2DDD5] hover:bg-white"
                          }`}
                        >
                          <span>{link.label}</span>
                        </Link>
                      </li>
                    );
                  })}
                  <li>
                    <Link
                      href="/courses"
                      onClick={() => {
                        setMobileOpen(false);
                        trackEvent("course_platform_entry", {
                          sourcePage: pathname,
                          trackFilter: "All Tracks",
                        });
                      }}
                      className="flex min-h-11 items-center justify-between rounded-xl border border-transparent bg-white/80 px-3 py-2 text-sm font-semibold text-[#1C1E21] hover:border-[#E2DDD5] hover:bg-white"
                    >
                      <span>Courses</span>
                    </Link>
                  </li>
                </ul>
              </nav>

              {/* Conversion Actions */}
              <div className="mt-5 space-y-2.5 border-t border-[#E2DDD5] pt-4">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#C43B00] px-4 text-sm font-bold text-white hover:bg-[#A63100]"
                >
                  <span>Work With Us</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </Link>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={SITE_CONFIG.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("whatsapp_cta_click", {
                        sourcePage: `${pathname}#mobile-menu`,
                      })
                    }
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#006747] bg-[#006747] px-3 text-sm font-semibold text-white hover:bg-[#0A875F]"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#E2DDD5] bg-white px-3 text-sm font-semibold text-[#1C1E21] hover:border-[#653819]"
                  >
                    <Phone className="h-4 w-4 text-[#653819]" strokeWidth={1.8} />
                    <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
