"use client";

import React from "react";
import { AnalyticsPreferences } from "./AnalyticsPreferences";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SITE_CONFIG } from "@/data/site-config";
import { trackEvent } from "@/lib/analytics";

export function Footer() {
  const pathname = usePathname() || "/";

  return (
    <footer className="border-t-2 border-brand-orange bg-brand-brown-dark text-[#F8F5F0]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-9">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Heritage & Direct Contact */}
          <div className="space-y-3.5 lg:col-span-4">
            <div className="flex items-center gap-3">
              <Link
                href="/"
                aria-label="Old School — A business development company — Home"
                className="inline-flex shrink-0 transition-transform duration-300 hover:-translate-y-0.5"
              >
                <BrandLogo
                  variant="main"
                  onDarkSurface
                  className="w-auto shrink-0 rounded-lg px-2 py-1.5"
                  imgClassName="h-11 sm:h-12 w-auto shrink-0"
                />
              </Link>
              <Link
                href="/reach"
                aria-label="R.E.A.C.H. — Empowering People, Strengthening Communities"
                className="inline-flex shrink-0 rounded-lg border border-white/15 bg-white/95 p-1.5 shadow-sm transition-transform duration-300 hover:-translate-y-0.5"
              >
                <BrandLogo
                  variant="reach"
                  className="h-11 sm:h-12 w-auto shrink-0"
                  imgClassName="h-11 sm:h-12 w-auto shrink-0"
                />
              </Link>
            </div>

            <p className="max-w-sm text-xs leading-relaxed text-[#F8F5F0]/80">
              Building businesses. Developing people. Business advisory,
              practical youth skills training, active Cape Town crews, and SME
              funding introductions.
            </p>

            <div className="border-t border-white/12 pt-3 text-xs">
              <p className="font-display text-sm font-bold text-white">
                {SITE_CONFIG.contact.founderName}{" "}
                <span className="font-sans text-[11px] font-normal text-[#F8F5F0]/65">
                  · {SITE_CONFIG.contact.founderTitle}
                </span>
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[#F8F5F0]/90">
                <a
                  href={SITE_CONFIG.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("whatsapp_cta_click", {
                      sourcePage: `${pathname}#footer`,
                    })
                  }
                  className="inline-flex items-center gap-1.5 py-0.5 transition-colors hover:text-brand-orange"
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0 text-brand-orange" strokeWidth={1.9} />
                  <span>WhatsApp</span>
                  <ArrowUpRight className="h-3 w-3 opacity-70" strokeWidth={1.9} />
                </a>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="inline-flex items-center gap-1.5 py-0.5 transition-colors hover:text-brand-orange"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-brand-orange" strokeWidth={1.9} />
                  <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="inline-flex items-center gap-1.5 py-0.5 transition-colors hover:text-brand-orange"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-brand-orange" strokeWidth={1.9} />
                  <span>{SITE_CONFIG.contact.email}</span>
                </a>
              </div>

              <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#F8F5F0]/65">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3 w-3 shrink-0 text-[#F8F5F0]/55" strokeWidth={1.8} />
                  {SITE_CONFIG.contact.location}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3 shrink-0 text-[#F8F5F0]/55" strokeWidth={1.8} />
                  {SITE_CONFIG.contact.hours}
                </span>
              </div>
            </div>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-8">
            {/* Column 1: Academy & R.E.A.C.H. */}
            <div>
              <h3 className="text-[11px] font-bold tracking-[0.14em] text-[#FF8A4C] uppercase">
                Academy &amp; R.E.A.C.H.
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-[13px] text-[#F8F5F0]/80">
                {SITE_CONFIG.footerColumns.academy.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-block py-0.5 transition-colors hover:text-white hover:underline underline-offset-4"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Operating Subsidiaries */}
            <div>
              <h3 className="text-[11px] font-bold tracking-[0.14em] text-[#FF8A4C] uppercase">
                Operating Divisions
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-[13px] text-[#F8F5F0]/80">
                {SITE_CONFIG.footerColumns.subsidiaries.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-block py-0.5 transition-colors hover:text-white hover:underline underline-offset-4"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Business & Partners */}
            <div>
              <h3 className="text-[11px] font-bold tracking-[0.14em] text-[#FF8A4C] uppercase">
                Business &amp; Partners
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-[13px] text-[#F8F5F0]/80">
                {SITE_CONFIG.footerColumns.partners.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-block py-0.5 transition-colors hover:text-white hover:underline underline-offset-4"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <AnalyticsPreferences />

        {/* Bottom Editorial Colophon */}
        <div className="mt-6 flex flex-col gap-2 border-t border-white/12 pt-4 text-xs text-[#F8F5F0]/65 sm:flex-row sm:items-center sm:justify-between sm:pr-32">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>
              &copy; {new Date().getFullYear()} Old School Business Development.
              All rights reserved.
            </span>
            <span className="hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <Link href="/privacy" className="hover:text-white underline-offset-4 hover:underline">
              Privacy &amp; POPIA Notice
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/sitemap.xml" className="hover:text-white underline-offset-4 hover:underline">
              Sitemap
            </Link>
          </div>
          <p className="font-display italic text-[#F8F5F0]/75">
            Old School in values. Modern in execution.
          </p>
        </div>
      </div>
    </footer>
  );
}
