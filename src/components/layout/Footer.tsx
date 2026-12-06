"use client";

import React from "react";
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
    <footer className="border-t-4 border-[#FE5000] bg-[#2C180B] text-[#F8F5F0]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Heritage & Direct Contact */}
          <div className="space-y-5 lg:col-span-4">
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/"
                aria-label="Old School — A business development company — Home"
                className="inline-flex shrink-0 transition-transform duration-300 hover:-translate-y-0.5"
              >
                <BrandLogo
                  variant="main"
                  onDarkSurface
                  className="w-auto shrink-0"
                  imgClassName="h-[88px] sm:h-[104px] w-auto shrink-0"
                />
              </Link>
              <Link
                href="/reach"
                aria-label="R.E.A.C.H. — Empowering People, Strengthening Communities"
                className="inline-flex shrink-0 rounded-xl border border-white/15 bg-white/95 p-2 shadow-sm transition-transform duration-300 hover:-translate-y-0.5"
              >
                <BrandLogo
                  variant="reach"
                  className="h-20 sm:h-24 w-auto shrink-0"
                  imgClassName="h-20 sm:h-24 w-auto shrink-0"
                />
              </Link>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-[#F8F5F0]/80">
              Old School business values. Modern execution. Real opportunities.
              Connecting commercial business development, practical skills
              training, active local subsidiaries, and flexible SME capital.
            </p>

            <div className="border-t border-white/12 pt-4 text-sm">
              <p className="font-display text-base font-bold text-white">
                {SITE_CONFIG.contact.founderName}
              </p>
              <p className="text-xs text-[#F8F5F0]/65">
                {SITE_CONFIG.contact.founderTitle}
              </p>

              <div className="mt-3.5 space-y-2 text-[#F8F5F0]/85">
                <a
                  href={SITE_CONFIG.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("whatsapp_cta_click", {
                      sourcePage: `${pathname}#footer`,
                    })
                  }
                  className="flex min-h-9 items-center gap-2 transition-colors hover:text-[#FE5000]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#FE5000]" strokeWidth={1.8} />
                  <span>WhatsApp: {SITE_CONFIG.contact.phoneDisplay}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" strokeWidth={1.8} />
                </a>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="flex min-h-9 items-center gap-2 transition-colors hover:text-[#FE5000]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#FE5000]" strokeWidth={1.8} />
                  <span>Call: {SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="flex min-h-9 items-center gap-2 transition-colors hover:text-[#FE5000]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#FE5000]" strokeWidth={1.8} />
                  <span>{SITE_CONFIG.contact.email}</span>
                </a>
                <div className="flex items-center gap-2 pt-1 text-xs text-[#F8F5F0]/70">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#F8F5F0]/55" strokeWidth={1.8} />
                  <span>{SITE_CONFIG.contact.location}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#F8F5F0]/70">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-[#F8F5F0]/55" strokeWidth={1.8} />
                  <span>{SITE_CONFIG.contact.hours}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 1: People & Academy */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="text-xs font-bold tracking-[0.14em] text-[#FE5000] uppercase">
              Academy &amp; R.E.A.C.H.
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F8F5F0]/80">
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

          {/* Column 2: Subsidiaries */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-[0.14em] text-[#FE5000] uppercase">
              Operating Subsidiaries
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F8F5F0]/80">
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

          {/* Column 3: Business, IT & Partners */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold tracking-[0.14em] text-[#FE5000] uppercase">
              Business &amp; Partners
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F8F5F0]/80">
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

        {/* Bottom Editorial Colophon */}
        <div className="mt-12 flex flex-col gap-3 border-t border-white/12 pt-6 text-xs text-[#F8F5F0]/60 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>
              &copy; {new Date().getFullYear()} Old School Business Development.
              All rights reserved.
            </span>
            <span className="hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <Link href="/contact" className="hover:text-white">
              Privacy &amp; POPIA Notice
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/sitemap.xml" className="hover:text-white">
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
