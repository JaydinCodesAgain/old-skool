"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { TESTIMONIALS } from "@/data/experience";
import { trackEvent } from "@/lib/analytics";

const PRIMARY_ROUTES = [
  {
    label: "Get a crew quote",
    href: "/subsidiaries#quote",
  },
  {
    label: "Explore business support & funding",
    href: "/it-partnerships",
  },
  {
    label: "Find your training path",
    href: "/academy",
  },
  {
    label: "Sponsor learner training",
    href: "/it-partnerships#models",
  },
] as const;

const ECOSYSTEM_PILLARS = [
  {
    number: "01",
    eyebrow: "Business Development",
    title: "Advisory, IT Systems & Funding Introductions",
    who: "For South African SMEs, founders & corporate CSI partners",
    summary:
      "Hands-on commercial strategy, practical cloud & CRM workflows, and transparent introductions to third-party business lending partners.",
    links: [
      { label: "Explore Business Support", href: "/it-partnerships" },
      { label: "Sponsor R.E.A.C.H. learners", href: "/it-partnerships#models" },
    ],
    accent: "#653819",
  },
  {
    number: "02",
    eyebrow: "Commercial Operations",
    title: "Four Supervised Cape Town Service Crews",
    who: "For homeowners, residential estates, landlords & businesses",
    summary:
      "Dependable local crews delivering garden & home maintenance, insured moves, garage clear-outs, and responsible waste & eWaste recycling.",
    links: [
      { label: "Old S Green", href: "/services/old-s-green" },
      { label: "HOP n Drop", href: "/services/hop-n-drop" },
      { label: "Garage Cleaning (GCWR)", href: "/services/gcwr" },
      { label: "Waste & Recycling", href: "/services/waste-recycling" },
    ],
    accent: "#006747",
  },
  {
    number: "03",
    eyebrow: "Youth Development",
    title: "Old School Academy & R.E.A.C.H. Programme",
    who: "For local youth from Grade 10 upwards & parents",
    summary:
      "Structured practical business, trade, logistics, cleaning, and IT training paired with supervised real-world exposure inside our operating crews.",
    links: [
      { label: "Apply to the Academy", href: "/academy#apply" },
      { label: "Browse training modules", href: "/courses" },
    ],
    accent: "#A63100",
  },
] as const;

const FEATURED_QUOTE = TESTIMONIALS[1]; // Jean Beaumont, Essence Hair and Beauty
const HERO_PHOTO = SITE_CONFIG.homeHeroPhoto;
const LINK_FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#006747]";

export function HomeShowcaseClient() {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("General enquiry");
  const [message, setMessage] = useState("");

  const handleWhatsAppSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parts = [
      name.trim() ? `Hi Charles, I'm ${name.trim()}.` : "Hi Charles,",
      `Topic: ${topic}.`,
      message.trim()
        ? message.trim()
        : "I'd like to find out more about working with Old School.",
    ];
    const href = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
      parts.join(" ")
    )}`;
    trackEvent("whatsapp_cta_click", { sourcePage: "/#whatsapp-fallback" });
    window.open(href, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="bg-[#F7F3EC] text-[#1C1E21]">
      <section
        aria-labelledby="home-hero-heading"
        className="relative isolate flex min-h-108 items-end overflow-hidden bg-[#102D25] text-white sm:min-h-112 lg:min-h-124 xl:min-h-144"
      >
        {HERO_PHOTO && (
          <>
            <Image
              src={HERO_PHOTO.src}
              alt={HERO_PHOTO.alt}
              fill
              priority
              sizes="(max-width: 639px) 640px, 100vw"
              style={{
                "--hero-mobile-position": HERO_PHOTO.mobilePosition,
                "--hero-desktop-position": HERO_PHOTO.desktopPosition,
              } as React.CSSProperties}
              className="origin-bottom-right scale-[1.22] object-cover object-(--hero-mobile-position) sm:scale-100 lg:object-(--hero-desktop-position)"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(0deg,#0A221B_0%,#0A221BF5_15%,#0A221BB8_40%,#0A221B33_66%,transparent_86%)] lg:bg-[linear-gradient(90deg,#0A221BED_0%,#0A221BE0_29%,#0A221BA6_45%,#0A221B26_68%,transparent_84%),linear-gradient(0deg,#0A221B63_0%,transparent_46%)]"
            />
          </>
        )}
        <div className="relative mx-auto w-full max-w-6xl px-5 pt-12 pb-7 sm:px-6 sm:py-10 lg:px-8 lg:py-14">
          <p className="flex items-center gap-3 text-xs font-bold uppercase">
            <span aria-hidden="true" className="h-0.5 w-7 bg-[#FF9669]" />
            Old School Business Development
          </p>
          <h1
            id="home-hero-heading"
            className="mt-4 max-w-3xl font-display text-[2.15rem] leading-[1.04] font-extrabold sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem]"
          >
            Building businesses.{" "}
            <span className="block font-semibold text-[#FFE9DC] italic">
              Developing people.
            </span>
          </h1>
          <p className="mt-5 max-w-[32rem] text-base leading-relaxed sm:text-lg">
            A connected Cape Town ecosystem uniting SME business support, four
            supervised service crews, and practical youth skills training.
          </p>
        </div>
      </section>

      <nav
        id="ecosystem"
        aria-label="Choose where to start"
        className="scroll-mt-28 border-b border-[#DED8CD] bg-[#F7F3EC]"
      >
        <ul className="mx-auto grid max-w-6xl divide-y divide-[#DED8CD] lg:grid-cols-4 lg:divide-x lg:divide-y-0 lg:px-8">
          {PRIMARY_ROUTES.map((route, index) => {
            const RouteLink = route.href.includes("#") ? "a" : Link;
            return (
              <li key={route.href}>
                <RouteLink
                  href={route.href}
                  onClick={() =>
                    trackEvent("pathway_card_click", {
                      destination: route.href,
                      sourcePage: "/#ecosystem",
                    })
                  }
                  className={`group flex min-h-14 items-center justify-between gap-3 px-5 py-3.5 font-display text-lg leading-snug font-bold transition-colors focus-visible:outline-2 focus-visible:-outline-offset-4 sm:px-6 lg:h-full lg:min-h-24 lg:px-4 ${
                    index === 0
                      ? "bg-[#A63100] text-white hover:bg-[#862900] focus-visible:outline-white"
                      : "text-[#102D25] hover:bg-[#ECE6DC] focus-visible:outline-[#006747]"
                  }`}
                >
                  <span>{route.label}</span>
                  <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                </RouteLink>
              </li>
            );
          })}
        </ul>
      </nav>

      <section
        aria-labelledby="home-ecosystem-overview-heading"
        className="border-b border-[#DED8CD] bg-white"
      >
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-14 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.15em] text-[#653819] uppercase">
              One Connected Ecosystem
            </p>
            <h2
              id="home-ecosystem-overview-heading"
              className="mt-2 font-display text-2xl leading-tight font-extrabold text-[#1C1E21] sm:text-3xl"
            >
              Three interconnected divisions working under one roof.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Commercial services fund and host live workplace training, while
              business advisory and corporate partnerships help local enterprises
              and Cape Town youth grow together.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ECOSYSTEM_PILLARS.map((pillar) => (
              <article
                key={pillar.number}
                className="flex flex-col justify-between rounded-xl border border-[#E2DDD5] bg-[#F7F3EC]/60 p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-[#E2DDD5] pb-3">
                    <span
                      className="text-xs font-bold tracking-[0.14em] uppercase"
                      style={{ color: pillar.accent }}
                    >
                      {pillar.number} · {pillar.eyebrow}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#1C1E21]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-semibold text-[#653819]">
                    {pillar.who}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                    {pillar.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-[#E2DDD5] pt-4">
                  {pillar.links.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`inline-flex min-h-9 items-center gap-1 text-xs font-bold underline decoration-current/40 underline-offset-4 transition-colors hover:decoration-current ${LINK_FOCUS}`}
                      style={{ color: pillar.accent }}
                    >
                      <span>{item.label}</span>
                      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="home-proof-heading"
        className="border-b border-[#653819]/15 bg-[#FFFCF7]"
      >
        <div className="mx-auto grid max-w-6xl gap-5 px-5 py-10 sm:px-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-10 lg:px-8">
          <h2
            id="home-proof-heading"
            className="flex items-center gap-3 self-start text-sm font-bold text-[#653819] before:h-px before:w-6 before:shrink-0 before:bg-[#A63100] lg:mt-2"
          >
            What our clients say
          </h2>
          <div className="max-w-3xl">
            <blockquote>
              <p className="font-display text-2xl leading-snug font-semibold text-[#1C1E21] sm:text-[2rem]">
                &ldquo;It&apos;s because of his understanding of my
                business&hellip; that I can say he is one of the reasons my
                doors are still open.&rdquo;
              </p>
              <footer className="mt-4 text-sm font-semibold text-[#4B5563]">
                <strong className="font-bold text-[#1C1E21]">{FEATURED_QUOTE.author}</strong>
                {" · "}
                {FEATURED_QUOTE.company}
              </footer>
            </blockquote>
            <Link
              href="/experience"
              className={`mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#A63100] underline decoration-[#A63100]/50 underline-offset-4 hover:decoration-current ${LINK_FOCUS}`}
            >
              See our work in Cape Town
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="home-connection-heading"
        className="border-b border-[#006747]/15 bg-[#EAF0E9]"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-8">
          <div>
            <p className="mb-2 text-xs font-bold text-[#006747]">R.E.A.C.H.</p>
            <h2
              id="home-connection-heading"
              className="max-w-xl font-display text-2xl leading-tight font-extrabold text-[#102D25] sm:text-4xl"
            >
              Young people learn on real jobs
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-base leading-relaxed text-[#374151]">
              Through R.E.A.C.H., learners gain supervised work experience alongside local crews.
            </p>
            <Link
              href="/reach"
              className={`mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#006747] underline decoration-[#006747]/45 underline-offset-4 hover:decoration-current ${LINK_FOCUS}`}
            >
              See how R.E.A.C.H. works
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section id="whatsapp-fallback" aria-labelledby="home-whatsapp-heading" className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold tracking-[0.15em] text-[#653819] uppercase">Direct Contact</p>
              <h2 id="home-whatsapp-heading" className="mt-1.5 font-display text-2xl leading-[1.12] font-extrabold text-[#1C1E21] sm:text-3xl">Not sure where to start? Message Charles directly.</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563] sm:text-base">Send a short note to open WhatsApp with your enquiry pre-filled, then send it when you&apos;re ready.</p>
              <div className="mt-5 border-t border-[#E2DDD5] pt-4 text-sm space-y-2"><a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="flex min-h-10 items-center gap-2.5 font-semibold text-[#1C1E21] hover:text-[#C43B00]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#C43B00]" strokeWidth={2} />
                  <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="flex min-h-10 items-center gap-2.5 font-semibold text-[#1C1E21] hover:text-[#C43B00]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#C43B00]" strokeWidth={2} />
                  <span>{SITE_CONFIG.contact.email}</span>
                </a>
                <p className="pt-1 text-xs text-[#4B5563]">
                  {SITE_CONFIG.contact.location} &middot; {SITE_CONFIG.contact.hours}
                </p>
              </div>
            </div>
            <div className="lg:col-span-7">
              <form onSubmit={handleWhatsAppSubmit} className="rounded-xl border border-[#E2DDD5] bg-[#F7F3EC]/75 p-5 sm:p-7">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="home-wa-name" className="mb-1.5 block text-xs font-bold tracking-[0.08em] text-[#1C1E21] uppercase">
                      Your Name
                    </label>
                    <input
                      id="home-wa-name"
                      type="text"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="e.g. Thabo or Sarah"
                      className="min-h-11 w-full rounded-lg border border-[#D4CCC0] bg-white px-3.5 py-2.5 text-sm text-[#1C1E21] placeholder:text-[#4B5563]/70 focus:border-[#C43B00] focus:outline-none focus:ring-2 focus:ring-[#C43B00]/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="home-wa-topic" className="mb-1.5 block text-xs font-bold tracking-[0.08em] text-[#1C1E21] uppercase">
                      What do you need?
                    </label>
                    <select
                      id="home-wa-topic"
                      value={topic}
                      onChange={(event) => setTopic(event.target.value)}
                      className="min-h-11 w-full rounded-lg border border-[#D4CCC0] bg-white px-3.5 py-2.5 text-sm text-[#1C1E21] focus:border-[#C43B00] focus:outline-none focus:ring-2 focus:ring-[#C43B00]/20"
                    >
                      <option value="General enquiry">General enquiry</option>
                      <option value="Book a local crew (Old S Green / HOP n Drop / GCWR)">Book a local crew (Old S Green / HOP n Drop / GCWR)</option>
                      <option value="Business support, IT or funding">Business support, IT or funding</option>
                      <option value="Train with Old School Academy">Train with Old School Academy</option>
                      <option value="Sponsor learner training">Sponsor learner training</option>
                    </select>
                  </div>
                </div>
                <div className="mt-4">
                  <label htmlFor="home-wa-message" className="mb-1.5 block text-xs font-bold tracking-[0.08em] text-[#1C1E21] uppercase">
                    Short Message
                  </label>
                  <textarea
                    id="home-wa-message"
                    rows={3}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Share your suburb, business need, or question..."
                    className="w-full rounded-lg border border-[#D4CCC0] bg-white px-3.5 py-2.5 text-sm text-[#1C1E21] placeholder:text-[#4B5563]/70 focus:border-[#C43B00] focus:outline-none focus:ring-2 focus:ring-[#C43B00]/20"
                  />
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="btn-tactile inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#C43B00] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#A63100] cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={2} />
                    <span>Send via WhatsApp</span>
                  </button>
                  <Link
                    href="/contact"
                    className="inline-flex min-h-12 items-center gap-1.5 px-3 text-sm font-bold text-[#1C1E21] underline decoration-[#653819]/35 underline-offset-4 transition-colors hover:text-[#C43B00]"
                  >
                    <span>Or use the full contact forms</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2} />
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
