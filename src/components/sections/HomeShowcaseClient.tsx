"use client";

import React, { useState } from "react";
import { BrandLogo } from "@/components/ui/BrandLogo";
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
    label: "Grow your business",
    href: "/business-development",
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
    title: "Practical Business Development",
    who: "For entrepreneurs and small businesses",
    summary:
      "Business analysis, sales strategy and client relationships, with IT and funding introductions as complementary support.",
    links: [
      { label: "Business Development", href: "/business-development" },
      { label: "IT & Funding", href: "/it-partnerships" },
    ],
    accent: "#653819",
  },
  {
    number: "02",
    eyebrow: "Commercial Operations",
    title: "Three Local Service Brands",
    who: "For homeowners, residential estates, landlords & businesses",
    summary:
      "Garden and home maintenance, moving and delivery, garage clear-outs and waste recycling.",
    links: [
      { label: "Old School Greenery", href: "/services/old-s-green" },
      { label: "Hop & Drop", href: "/services/hop-n-drop" },
      { label: "GCWR · Garage Cleaning", href: "/services/gcwr" },
      { label: "GCWR · Waste & Recycling", href: "/services/waste-recycling" },
    ],
    accent: "#006747",
  },
  {
    number: "03",
    eyebrow: "Community Development",
    title: "Old School Academy & R.E.A.C.H. Programme",
    who: "For local communities, prospective learners and parents",
    summary:
      "R.E.A.C.H. aims to create local opportunities through practical skills and real work. The Academy focuses on learning pathways.",
    links: [
      { label: "Explore R.E.A.C.H.", href: "/reach" },
      { label: "Explore the Academy", href: "/academy" },
    ],
    accent: "#A63100",
  },
] as const;

const FEATURED_QUOTE = TESTIMONIALS[1]; // Jean Beaumont, Essence Hair and Beauty
const LINK_FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-green";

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
    <div className="bg-canvas text-ink">
      <section aria-labelledby="home-hero-heading" className="paper-grain relative border-b border-brand-brown/20 bg-canvas">
        <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.25fr_1fr] lg:gap-12 lg:px-8 lg:py-20">
          <div>
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.12em] text-brand-brown"><span aria-hidden="true" className="h-0.5 w-7 bg-brand-orange" />Cape Town · Old School Business Development</p>
            <h1 id="home-hero-heading" className="mt-5 font-display text-[2.65rem] font-extrabold leading-[1.04] text-ink sm:text-5xl lg:text-[3.75rem]">Building businesses. <span className="block font-semibold italic text-brand-brown">Developing people.</span></h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">We help entrepreneurs grow, deliver practical local services and create opportunities for people in our communities. Traditional values with modern creative thinking.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/business-development" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-green px-6 py-3 text-sm font-bold text-white hover:bg-[#005238]">Grow your business <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
              <Link href="/subsidiaries" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-brand-brown/40 px-6 py-3 text-sm font-bold text-brand-brown hover:bg-white">Explore local services</Link>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-3xl border border-brand-brown/20 bg-brand-brown-dark p-5 text-canvas shadow-lg sm:p-8">
            <div className="rounded-2xl border border-border bg-[#FFFCF7] px-6 py-7 text-center sm:px-10 sm:py-10"><BrandLogo variant="main" priority className="mx-auto max-w-full" imgClassName="h-auto max-h-52 w-auto" /></div>
            <p className="mt-6 text-center font-display text-xl italic leading-relaxed">Good old-fashioned values.<br />A modern way of doing business.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 border-t border-white/20 pt-5 text-xs font-bold tracking-wide text-[#FFB085]"><span>Honesty</span><span>Hard work</span><span>Integrity</span></div>
          </div>
        </div>
      </section>

      <nav
        id="ecosystem"
        aria-label="Choose where to start"
        className="scroll-mt-28 border-b border-[#DED8CD] bg-canvas"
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
                      ? "bg-brand-orange-hover text-white hover:bg-[#862900] focus-visible:outline-white"
                      : "text-[#102D25] hover:bg-[#ECE6DC] focus-visible:outline-brand-green"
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
            <p className="text-xs font-bold tracking-[0.15em] text-brand-brown uppercase">
              One Shared Purpose
            </p>
            <h2
              id="home-ecosystem-overview-heading"
              className="mt-2 font-display text-2xl leading-tight font-extrabold text-ink sm:text-3xl"
            >
              Three ways we help businesses and people.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
              Business development, local services and community empowerment share the same commitment to honest work and lasting progress.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ECOSYSTEM_PILLARS.map((pillar) => (
              <article
                key={pillar.number}
                className="flex flex-col justify-between rounded-xl border border-border bg-canvas/60 p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
                    <span
                      className="text-xs font-bold tracking-[0.14em] uppercase"
                      style={{ color: pillar.accent }}
                    >
                      {pillar.number} · {pillar.eyebrow}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-semibold text-brand-brown">
                    {pillar.who}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {pillar.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-border pt-4">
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

      <section aria-labelledby="home-founder-heading" className="border-b border-brand-brown/15 bg-canvas">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-12 sm:px-6 lg:grid-cols-[1fr_1.5fr] lg:items-center lg:px-8">
          <div className="rounded-2xl bg-brand-brown-dark p-6 text-canvas"><p className="text-xs font-bold uppercase tracking-widest text-[#FFB085]">Meet the founder</p><p className="mt-4 font-display text-3xl font-bold">{SITE_CONFIG.contact.founderName}</p><p className="mt-2 text-sm">{SITE_CONFIG.contact.founderTitle}</p></div>
          <div><h2 id="home-founder-heading" className="font-display text-3xl font-bold text-brand-brown">Good business begins with people.</h2><p className="mt-3 leading-relaxed text-muted">Old School believes that honesty, hard work and integrity are the foundations of lasting business relationships. Get to know the values behind our work.</p><Link href="/about" className={`mt-3 inline-flex min-h-11 items-center gap-2 font-bold text-brand-green underline underline-offset-4 ${LINK_FOCUS}`}>Discover our story <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link></div>
        </div>
      </section>

      <section
        aria-labelledby="home-proof-heading"
        className="border-b border-brand-brown/15 bg-[#FFFCF7]"
      >
        <div className="mx-auto grid max-w-6xl gap-5 px-5 py-10 sm:px-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-10 lg:px-8">
          <h2
            id="home-proof-heading"
            className="flex items-center gap-3 self-start text-sm font-bold text-brand-brown before:h-px before:w-6 before:shrink-0 before:bg-brand-orange-hover lg:mt-2"
          >
            What our clients say
          </h2>
          <div className="max-w-3xl">
            <blockquote>
              <p className="font-display text-2xl leading-snug font-semibold text-ink sm:text-[2rem]">
                &ldquo;It&apos;s because of his understanding of my
                business&hellip; that I can say he is one of the reasons my
                doors are still open.&rdquo;
              </p>
              <footer className="mt-4 text-sm font-semibold text-muted">
                <strong className="font-bold text-ink">{FEATURED_QUOTE.author}</strong>
                {" · "}
                {FEATURED_QUOTE.company}
              </footer>
            </blockquote>
            <Link
              href="/experience"
              className={`mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-brand-orange-hover underline decoration-brand-orange-hover/50 underline-offset-4 hover:decoration-current ${LINK_FOCUS}`}
            >
              See our work in Cape Town
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="home-connection-heading"
        className="border-b border-brand-green/15 bg-[#EAF0E9]"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-8">
          <div>
            <p className="mb-2 text-xs font-bold text-brand-green">R.E.A.C.H.</p>
            <h2
              id="home-connection-heading"
              className="max-w-xl font-display text-2xl leading-tight font-extrabold text-[#102D25] sm:text-4xl"
            >
              Skills for real opportunities
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-base leading-relaxed text-[#374151]">
              R.E.A.C.H. aims to recruit locally, equip people with skills and connect learning with real work and sustainable earning.
            </p>
            <Link
              href="/reach"
              className={`mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-brand-green underline decoration-brand-green/45 underline-offset-4 hover:decoration-current ${LINK_FOCUS}`}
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
              <p className="text-xs font-bold tracking-[0.15em] text-brand-brown uppercase">Direct Contact</p>
              <h2 id="home-whatsapp-heading" className="mt-1.5 font-display text-2xl leading-[1.12] font-extrabold text-ink sm:text-3xl">Not sure where to start? Message Charles directly.</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">Send a short note to open WhatsApp with your enquiry pre-filled, then send it when you&apos;re ready.</p>
              <div className="mt-5 border-t border-border pt-4 text-sm space-y-2"><a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="flex min-h-10 items-center gap-2.5 font-semibold text-ink hover:text-brand-orange-cta"
                >
                  <Phone className="h-4 w-4 shrink-0 text-brand-orange-cta" strokeWidth={2} />
                  <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="flex min-h-10 items-center gap-2.5 font-semibold text-ink hover:text-brand-orange-cta"
                >
                  <Mail className="h-4 w-4 shrink-0 text-brand-orange-cta" strokeWidth={2} />
                  <span>{SITE_CONFIG.contact.email}</span>
                </a>
                <p className="pt-1 text-xs text-muted">
                  {SITE_CONFIG.contact.location} &middot; {SITE_CONFIG.contact.hours}
                </p>
              </div>
            </div>
            <div className="lg:col-span-7">
              <form onSubmit={handleWhatsAppSubmit} className="rounded-xl border border-border bg-canvas/75 p-5 sm:p-7">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="home-wa-name" className="mb-1.5 block text-xs font-bold tracking-[0.08em] text-ink uppercase">
                      Your Name
                    </label>
                    <input
                      id="home-wa-name"
                      type="text"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="e.g. Thabo or Sarah"
                      className="min-h-11 w-full rounded-lg border border-[#D4CCC0] bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-brand-orange-cta focus:outline-none focus:ring-2 focus:ring-brand-orange-cta/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="home-wa-topic" className="mb-1.5 block text-xs font-bold tracking-[0.08em] text-ink uppercase">
                      What do you need?
                    </label>
                    <select
                      id="home-wa-topic"
                      value={topic}
                      onChange={(event) => setTopic(event.target.value)}
                      className="min-h-11 w-full rounded-lg border border-[#D4CCC0] bg-white px-3.5 py-2.5 text-sm text-ink focus:border-brand-orange-cta focus:outline-none focus:ring-2 focus:ring-brand-orange-cta/20"
                    >
                      <option value="General enquiry">General enquiry</option>
                      <option value="Book a local service (Greenery / Hop & Drop / GCWR)">Book a local service (Greenery / Hop & Drop / GCWR)</option>
                      <option value="Business support, IT or funding">Business support, IT or funding</option>
                      <option value="Train with Old School Academy">Train with Old School Academy</option>
                      <option value="Sponsor learner training">Sponsor learner training</option>
                    </select>
                  </div>
                </div>
                <div className="mt-4">
                  <label htmlFor="home-wa-message" className="mb-1.5 block text-xs font-bold tracking-[0.08em] text-ink uppercase">
                    Short Message
                  </label>
                  <textarea
                    id="home-wa-message"
                    rows={3}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Share your suburb, business need, or question..."
                    className="w-full rounded-lg border border-[#D4CCC0] bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-brand-orange-cta focus:outline-none focus:ring-2 focus:ring-brand-orange-cta/20"
                  />
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="btn-tactile inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-orange-cta px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-orange-hover cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={2} />
                    <span>Send via WhatsApp</span>
                  </button>
                  <Link
                    href="/contact"
                    className="inline-flex min-h-12 items-center gap-1.5 px-3 text-sm font-bold text-ink underline decoration-brand-brown/35 underline-offset-4 transition-colors hover:text-brand-orange-cta"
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
