"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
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
    accent: "#C43B00",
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
  const headerRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 36);
  });

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // This is a non-modal disclosure: native Tab order and page scrolling stay available.
  useEffect(() => {
    if (!mobileOpen) return;
    const desktop = window.matchMedia("(min-width: 80rem)");
    const closeOnDesktop = () => { if (desktop.matches) setMobileOpen(false); };
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setMobileOpen(false);
      }
    };
    desktop.addEventListener("change", closeOnDesktop);
    document.addEventListener("pointerdown", closeOutside);
    closeOnDesktop();
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      document.removeEventListener("pointerdown", closeOutside);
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
      ref={headerRef}
      onBlur={(event) => {
        if (mobileOpen && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMobileOpen(false);
      }}
      className={`sticky top-0 z-50 w-full motion-safe:transition-all motion-safe:duration-300 ${
        isScrolled
          ? "glass-parchment border-b border-brand-brown/15 shadow-[0_10px_34px_-16px_rgba(44,24,11,0.18)]"
          : "border-b border-brand-brown/12 bg-[#FCF9F4]/95 backdrop-blur-md"
      } text-ink`}
      onKeyDown={(event) => {
        if (event.key === "Escape" && mobileOpen) {
          setMobileOpen(false);
          triggerRef.current?.focus();
        }
      }}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 motion-safe:transition-all motion-safe:duration-300 sm:gap-4 sm:px-6 lg:px-8 ${
          isScrolled
            ? "h-[68px] sm:h-[74px] lg:h-[78px]"
            : "h-[78px] sm:h-[88px] lg:h-[98px]"
        }`}
      >
        {/* Official Old School Logo — unobstructed on warm alabaster for crisp prominence without excess bar height */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="group flex shrink-0 items-center rounded-lg py-1 pr-2 motion-safe:transition-opacity motion-safe:duration-200 hover:opacity-90 focus-visible:rounded-lg"
          aria-label="Old School — A business development company — Home"
        >
          <BrandLogo
            variant="main"
            className={`w-auto shrink-0 motion-safe:transition-all motion-safe:duration-300 ${
              isScrolled
                ? "h-[54px] sm:h-[60px] lg:h-[64px]"
                : "h-[66px] sm:h-[74px] lg:h-[84px]"
            }`}
            imgClassName="h-full w-auto shrink-0"
            priority
          />
        </Link>

        {/* Desktop Primary Navigation — crisp modern floating pill rail */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-0.5 rounded-full border border-brand-brown/12 bg-white/80 p-1.5 shadow-[0_2px_12px_-6px_rgba(44,24,11,0.12)] backdrop-blur-md xl:flex"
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
                    : "text-ink hover:text-brand-orange-cta"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="header-active-pill"
                    transition={SPRING_PHYSICS}
                    className="absolute inset-0 rounded-full bg-brand-brown-dark shadow-xs"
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
              className="btn-sheen inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full bg-brand-orange-cta px-5 py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_-6px_rgba(196,59,0,0.45)] transition-colors hover:bg-brand-orange-hover"
            >
              <span>Work With Us</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={2.2} />
            </Link>
          </motion.div>

          <button
            type="button"
            ref={triggerRef}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls={mobileOpen ? "mobile-nav-drawer" : undefined}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-brown/20 bg-white text-ink shadow-xs transition-colors hover:border-brand-orange-cta hover:text-brand-orange-cta xl:hidden cursor-pointer"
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
      {mobileOpen && (
            <div
              id="mobile-nav-drawer"
              className="absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-contain border-b border-border bg-canvas px-4 pt-5 pb-7 shadow-2xl xl:hidden"
            >
              {/* Direct Audience Pathways */}
              <div>
                <p className="text-[11px] font-bold tracking-[0.14em] text-brand-brown uppercase">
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
                        className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-border bg-white px-3.5 py-2.5 transition-colors hover:border-brand-orange"
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white"
                            style={{ backgroundColor: pathway.accent }}
                          >
                            <Icon className="h-4 w-4" strokeWidth={1.8} />
                          </span>
                          <div>
                            <span className="block text-sm font-bold text-ink">
                              {pathway.label}
                            </span>
                            <span className="block text-xs text-muted">
                              {pathway.detail}
                            </span>
                          </div>
                        </div>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 text-brand-brown"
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
                className="mt-5 border-t border-border pt-4"
              >
                <p className="text-[11px] font-bold tracking-[0.14em] text-brand-brown uppercase">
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
                              ? "border-brand-orange-cta bg-brand-orange-soft text-brand-orange-cta"
                              : "border-transparent bg-white/80 text-ink hover:border-border hover:bg-white"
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
                      className="flex min-h-11 items-center justify-between rounded-xl border border-transparent bg-white/80 px-3 py-2 text-sm font-semibold text-ink hover:border-border hover:bg-white"
                    >
                      <span>Courses</span>
                    </Link>
                  </li>
                </ul>
              </nav>

              {/* Conversion Actions */}
              <div className="mt-5 space-y-2.5 border-t border-border pt-4">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-orange-cta px-4 text-sm font-bold text-white hover:bg-brand-orange-hover"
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
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-brand-green bg-brand-green px-3 text-sm font-semibold text-white hover:bg-brand-green-light"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border bg-white px-3 text-sm font-semibold text-ink hover:border-brand-brown"
                  >
                    <Phone className="h-4 w-4 text-brand-brown" strokeWidth={1.8} />
                    <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
      )}
    </header>
  );
}
