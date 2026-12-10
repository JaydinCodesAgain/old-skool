"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  Mail,
  MessageCircle,
  Clock,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Briefcase,
  GraduationCap,
  Handshake,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { trackEvent } from "@/lib/analytics";
import { GeneralContactForm } from "@/components/forms/IntakeForms";
import { BrandLogo } from "@/components/ui/BrandLogo";

const DIRECT_CHANNELS = [
  {
    label: "Phone",
    value: SITE_CONFIG.contact.phoneDisplay,
    detail: "Speak directly with our Cape Town team",
    href: SITE_CONFIG.contact.phoneHref,
    icon: Phone,
    accent: "#FE5000",
    external: false,
  },
  {
    label: "WhatsApp Business",
    value: "Message Charles Directly",
    detail: "Fast replies for quotes & business enquiries",
    href: SITE_CONFIG.contact.whatsappHref,
    icon: MessageCircle,
    accent: "#006747",
    external: true,
  },
  {
    label: "Email",
    value: SITE_CONFIG.contact.email,
    detail: "Quotes, proposals, tenders & general mail",
    href: `mailto:${SITE_CONFIG.contact.email}`,
    icon: Mail,
    accent: "#653819",
    external: false,
  },
  {
    label: "Operating Hours",
    value: "Mon–Fri · 07:30–17:30",
    detail: "Sat: 08:00–13:00 · Cape Town & Western Cape",
    href: "#contact-form",
    icon: Clock,
    accent: "#2C180B",
    external: false,
  },
];

const SPECIALISED_PATHWAYS = [
  {
    title: "Book an Operating Crew",
    subtitle: "Greenery · Hop & Drop · GCWR",
    description:
      "Need garden maintenance, commercial moving, garage clearing, or waste recycling? Jump straight to our interactive scope builder and quote form.",
    href: "/subsidiaries#quote",
    cta: "Request a Service Quote",
    image: "/images/greenery-team.jpg",
    imageAlt: "Old S Green team delivering exterior property maintenance in Cape Town",
    icon: Briefcase,
    accent: "#006747",
  },
  {
    title: "Business Development Academy",
    subtitle: "Grade 10+ · R.E.A.C.H.",
    description:
      "Enquiring for yourself, a young person, or a corporate skills cohort? Explore our five practical training tracks and online application.",
    href: "/academy#apply",
    cta: "Explore Academy & Apply",
    image: "/images/reach-community.jpg",
    imageAlt: "Old School Academy and R.E.A.C.H. community training participants",
    icon: GraduationCap,
    accent: "#FE5000",
  },
  {
    title: "IT Solutions & SME Funding",
    subtitle: "Advisory · Cloud Systems · Capital",
    description:
      "Looking for business technology enablement, cashflow-aligned working capital introductions, or CSI partnership opportunities?",
    href: "/it-partnerships",
    cta: "Explore IT & Funding",
    image: "/images/it-partnerships-hero.jpg",
    imageAlt: "Business strategy and SME advisory meeting",
    icon: Handshake,
    accent: "#653819",
  },
];

export function ContactHubClient() {
  return (
    <div className="bg-[#F8F5F0] pb-20 text-ink">
      {/* 1. BUSINESS-ORIENTED EDITORIAL HERO WITH PHOTOGRAPHY */}
      <section className="relative overflow-hidden border-b border-brand-brown/20 bg-[#1E1108] text-[#F8F5F0]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(circle at 80% 25%, rgba(254,80,0,0.45) 0%, rgba(30,17,8,0) 60%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-brand-orange/40 bg-brand-orange/15 px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-[#FFB88C] uppercase">
                <span>Contact Old School Business Development</span>
              </p>
              <h1 className="mt-4 font-display text-4xl leading-[1.06] font-extrabold tracking-tight text-white sm:text-5xl">
                Direct, reliable communication —{" "}
                <span className="text-brand-orange-cta">built on old-school accountability.</span>
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F8F5F0]/80 sm:text-lg">
                Whether you need a commercial service quote, SME advisory and funding support,
                corporate R.E.A.C.H. partnership details, or Academy intake guidance, speak directly
                with our Cape Town leadership team.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#contact-form"
                  className="btn-sheen inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-orange-cta px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand-orange/25 transition-colors hover:bg-brand-orange-hover"
                >
                  <span>Send an Enquiry</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                </a>
                <a
                  href={SITE_CONFIG.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("whatsapp_cta_click", { sourcePage: "/contact#hero" })
                  }
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-xs transition-colors hover:bg-brand-green hover:border-brand-green"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={2} />
                  <span>WhatsApp {SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/5 p-2.5 shadow-2xl">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                  <Image
                    src="/images/it-partnerships-hero.jpg"
                    alt="Old School Business Development client consultation in Cape Town"
                    fill
                    priority
                    sizes="(min-width: 1024px) 460px, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E1108]/80 via-transparent to-transparent" />
                  <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-bold tracking-[0.12em] text-[#FFB88C] uppercase">
                        Cape Town · Western Cape
                      </p>
                      <p className="mt-0.5 font-display text-lg font-bold text-white">
                        Building businesses. Developing people.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FOUR STANDARD DIRECT CONTACT CARDS */}
      <section aria-label="Direct contact channels" className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DIRECT_CHANNELS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                onClick={
                  item.external
                    ? () =>
                        trackEvent("whatsapp_cta_click", {
                          sourcePage: "/contact#channel-card",
                        })
                    : undefined
                }
                className="group flex flex-col justify-between rounded-2xl border border-border bg-white p-5 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-brand-orange/50 hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-white"
                    style={{ backgroundColor: item.accent }}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.85} />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-orange-cta" />
                </div>
                <div className="mt-4">
                  <p className="text-[11px] font-bold tracking-[0.12em] text-brand-brown uppercase">
                    {item.label}
                  </p>
                  <p className="mt-1 truncate font-display text-lg font-bold text-ink">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs text-muted">{item.detail}</p>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* 3. STANDARD CONTACT FORM + LEADERSHIP & LOCATION DETAILS */}
      <section
        id="contact-form"
        aria-labelledby="contact-form-heading"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 pt-12 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Standard Business Contact Form */}
          <div className="rounded-3xl border border-border bg-white p-6 shadow-xs sm:p-9 lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.16em] text-brand-orange-hover uppercase">
              Send a Message
            </p>
            <h2
              id="contact-form-heading"
              className="mt-2 font-display text-3xl font-extrabold text-ink"
            >
              Tell Us How We Can Help
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Complete the form below and your enquiry will be routed directly to the right team.
              We typically respond within one business day.
            </p>

            <div className="mt-7">
              <GeneralContactForm />
            </div>
          </div>

          {/* Right: Direct Leadership, Photography & Cape Town Footprint */}
          <aside className="space-y-6 lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-brand-brown/25 bg-brand-brown-dark text-[#F8F5F0] shadow-sm">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src="/images/hopndrop-office.jpg"
                  alt="Old School Business Development commercial office and operations"
                  fill
                  sizes="(min-width: 1024px) 440px, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-brown-dark via-brand-brown-dark/20 to-transparent" />
                <div className="absolute top-3 left-3 rounded-xl bg-white/95 px-2.5 py-1.5 shadow-sm">
                  <BrandLogo
                    variant="main"
                    className="h-8 w-auto"
                    imgClassName="h-8 w-auto"
                  />
                </div>
              </div>

              <div className="p-6 sm:p-7">
                <p className="text-xs font-bold tracking-[0.14em] text-brand-orange-cta uppercase">
                  Leadership &amp; Direct Desk
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-white">
                  {SITE_CONFIG.contact.founderName}
                </h3>
                <p className="text-xs text-[#F8F5F0]/75">
                  {SITE_CONFIG.contact.founderTitle}
                </p>

                <div className="mt-5 space-y-3 border-t border-white/12 pt-5 text-sm">
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="flex items-center gap-3 text-white transition-colors hover:text-[#FFB88C]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-brand-orange-cta" />
                    <div>
                      <span className="block font-semibold">{SITE_CONFIG.contact.phoneDisplay}</span>
                      <span className="block text-[11px] text-[#F8F5F0]/65">Direct phone &amp; WhatsApp</span>
                    </div>
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="flex items-center gap-3 text-white transition-colors hover:text-[#FFB88C]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-brand-orange-cta" />
                    <div className="min-w-0">
                      <span className="block truncate font-semibold">{SITE_CONFIG.contact.email}</span>
                      <span className="block text-[11px] text-[#F8F5F0]/65">General enquiries, quotes &amp; Academy</span>
                    </div>
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.directEmail}`}
                    className="flex items-center gap-3 text-[#F8F5F0]/90 transition-colors hover:text-white"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#FFB88C]" />
                    <div className="min-w-0">
                      <span className="block truncate font-medium">{SITE_CONFIG.contact.directEmail}</span>
                      <span className="block text-[11px] text-[#F8F5F0]/65">Direct desk — Charles Carstens (Advisory &amp; Partnerships)</span>
                    </div>
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.hopDropEmail}`}
                    className="flex items-center gap-3 text-[#F8F5F0]/90 transition-colors hover:text-white"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#FFB88C]" />
                    <div className="min-w-0">
                      <span className="block truncate font-medium">{SITE_CONFIG.contact.hopDropEmail}</span>
                      <span className="block text-[11px] text-[#F8F5F0]/65">Hop & Drop logistics dispatch</span>
                    </div>
                  </a>
                </div>

                <div className="mt-5 space-y-3 border-t border-white/12 pt-5 text-xs text-[#F8F5F0]/80">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange-cta" />
                    <div>
                      <p className="font-semibold text-white">Service Area</p>
                      <p className="mt-0.5">{SITE_CONFIG.contact.location}</p>
                      <p className="mt-1 text-[11px] text-[#F8F5F0]/65">
                        Northern Suburbs, Southern Suburbs, City Bowl, Century City, Cape Flats
                        &amp; Surrounds.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange-cta" />
                    <div>
                      <p className="font-semibold text-white">Business Hours</p>
                      <p className="mt-0.5">{SITE_CONFIG.contact.hours}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-white p-6">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-brand-green" />
                <p className="text-xs font-bold tracking-[0.14em] text-brand-brown uppercase">
                  Our Service Standard
                </p>
              </div>
              <p className="mt-2.5 font-display text-lg font-bold text-ink">
                &ldquo;{SITE_CONFIG.ethos}&rdquo;
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Every quote, advisory call, and learner enquiry is handled with straight answers,
                transparent scope, and respectful follow-through.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* 4. MARKETING ROUTING CARDS — SPECIALISED PATHWAYS WITH PHOTOGRAPHY */}
      <section
        aria-labelledby="dedicated-pathways-heading"
        className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8"
      >
        <div className="border-b border-border pb-5">
          <p className="text-xs font-bold tracking-[0.16em] text-brand-brown uppercase">
            Need a Specialised Form?
          </p>
          <h2
            id="dedicated-pathways-heading"
            className="mt-1.5 font-display text-2xl font-extrabold text-ink sm:text-3xl"
          >
            Go directly to the right Old School division.
          </h2>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SPECIALISED_PATHWAYS.map((pathway) => {
            const Icon = pathway.icon;
            return (
              <Link
                key={pathway.title}
                href={pathway.href}
                className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-white transition-all hover:-translate-y-1 hover:border-brand-orange/50 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={pathway.image}
                    alt={pathway.imageAlt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold text-white shadow-sm"
                    style={{ backgroundColor: pathway.accent }}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{pathway.subtitle}</span>
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-xl font-bold text-ink">
                      {pathway.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {pathway.description}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-orange-hover">
                    <span>{pathway.cta}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
