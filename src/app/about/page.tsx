import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { BRAND_VALUES } from "@/data/brand-story";
import { TESTIMONIALS } from "@/data/experience";

export const metadata: Metadata = {
  title: "About Us — Traditional Values, Modern Thinking",
  description:
    "Meet Charles Carstens and discover the values behind Old School Business Development, its local services and the R.E.A.C.H. community programme.",
  alternates: { canonical: "/about" },
};

const CONNECTED_WORK = [
  {
    number: "01",
    label: "Business Development",
    title: "Helping entrepreneurs build stronger businesses",
    description:
      "Practical business analysis, goal setting, sales development and stronger client relationships — working alongside business owners who want clearer direction and repeatable growth.",
    href: "/business-development",
    linkLabel: "Explore business development",
    accentBorder: "border-t-brand-brown",
    accentText: "text-brand-brown",
  },
  {
    number: "02",
    label: "Local Services",
    title: "Dependable Cape Town operating teams",
    description:
      "Everyday work carried out properly across three local service brands: Old School Greenery & Maintenance, Hop & Drop, and Old School GCWR (garage cleaning and waste recycling).",
    href: "/subsidiaries",
    linkLabel: "Explore local services",
    accentBorder: "border-t-brand-green",
    accentText: "text-brand-green",
  },
  {
    number: "03",
    label: "Community & Skills",
    title: "R.E.A.C.H. & Old School Academy",
    description:
      "Recruiting locally, equipping people with practical skills and connecting learning with real work and sustainable earning — turning commercial capability into community opportunity.",
    href: "/reach",
    linkLabel: "Discover R.E.A.C.H.",
    accentBorder: "border-t-brand-orange-cta",
    accentText: "text-brand-orange-cta",
  },
] as const;

const ABOUT_ENDORSEMENT = TESTIMONIALS[0]; // Jonathan Baartman, Jonathan Baartman Engineering

export default function AboutPage() {
  return (
    <div className="bg-canvas text-ink">
      {/* Editorial Story Header — intentionally distinct from the Home page's full-bleed photographic hero */}
      <section
        aria-labelledby="about-story-heading"
        className="paper-grain border-b border-brand-brown/15 bg-canvas"
      >
        <div className="relative mx-auto max-w-6xl px-5 pt-10 pb-12 sm:px-8 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold tracking-[0.16em] text-brand-brown uppercase">
            <span aria-hidden="true" className="h-0.5 w-7 bg-brand-green" />
            <span>Our Story</span>
            <span aria-hidden="true" className="text-brand-brown/40">·</span>
            <span>Cape Town &amp; Western Cape</span>
          </div>

          <div className="mt-5 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <h1
                id="about-story-heading"
                className="font-display text-4xl leading-[1.06] font-extrabold text-ink sm:text-5xl lg:text-[3.5rem]"
              >
                Old-school values.{" "}
                <span className="block font-semibold italic text-brand-brown">
                  Forward thinking.
                </span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                Old School was built around a simple belief: honesty, hard work and integrity still matter in business. We help entrepreneurs turn ideas into action, while creating opportunities for people in our communities.
              </p>
            </div>

            <aside
              aria-label="Old School overview"
              className="border-t border-brand-brown/20 pt-5 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
            >
              <p className="font-display text-lg leading-snug italic text-brand-brown sm:text-xl">
                &ldquo;{SITE_CONFIG.ethos}&rdquo;
              </p>
              <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-brand-brown/15 pt-4 text-sm sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div>
                  <dt className="text-[11px] font-bold tracking-[0.14em] text-brand-brown uppercase">
                    Founder
                  </dt>
                  <dd className="mt-0.5 font-semibold text-ink">
                    {SITE_CONFIG.contact.founderName}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-bold tracking-[0.14em] text-brand-brown uppercase">
                    Based In
                  </dt>
                  <dd className="mt-0.5 flex items-center gap-1.5 font-semibold text-ink">
                    <MapPin
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 text-brand-green"
                    />
                    <span>Cape Town, South Africa</span>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* Founder Focus — Charles Carstens & Why Old School Exists */}
      <section
        aria-labelledby="founder-heading"
        className="border-b border-brand-brown/15 bg-white"
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-12 lg:items-start lg:gap-12 lg:py-20">
          {/* Founder Portrait Placeholder — easily replaced by swapping the inner frame with a real <Image /> */}
          <div className="lg:col-span-5">
            <figure className="mx-auto max-w-sm overflow-hidden rounded-2xl border border-brand-brown/20 bg-[#F4EEE4] shadow-xs lg:mx-0">
              {/*
                FOUNDER PHOTOGRAPH SWAP:
                When an approved photograph of Charles Carstens is ready, place it at
                /public/images/charles-carstens.jpg and replace this placeholder block with:
                <div className="relative aspect-[4/5] w-full">
                  <Image
                    src="/images/charles-carstens.jpg"
                    alt="Charles Carstens, Founder of Old School Business Development"
                    fill
                    sizes="(min-width: 1024px) 384px, 100vw"
                    className="object-cover object-top"
                  />
                </div>
              */}
              <div
                role="img"
                aria-label="Placeholder portrait frame for Charles Carstens, Founder of Old School Business Development"
                className="relative flex aspect-[4/5] flex-col items-center justify-center bg-[#EFE8DC] p-8 text-center"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 rounded-xl border border-brand-brown/15"
                />
                <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-brand-brown/30 bg-[#FAF6F0] shadow-xs">
                  <span className="font-display text-3xl font-bold tracking-tight text-brand-brown">
                    CC
                  </span>
                </div>
                <p className="relative mt-5 font-display text-xl font-bold text-ink">
                  {SITE_CONFIG.contact.founderName}
                </p>
                <p className="relative mt-1 text-xs font-semibold tracking-wide text-brand-brown">
                  {SITE_CONFIG.contact.founderTitle}
                </p>
                <span className="relative mt-6 inline-flex items-center rounded-full border border-brand-brown/20 bg-white/80 px-3.5 py-1 text-[11px] font-semibold tracking-wide text-muted">
                  Founder portrait to follow
                </span>
              </div>

              <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-brand-brown/15 bg-brand-brown-dark px-5 py-4 text-canvas">
                <div>
                  <p className="text-xs font-bold tracking-[0.14em] text-[#F9C6A3] uppercase">
                    Direct Contact
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    {SITE_CONFIG.contact.phoneDisplay}
                  </p>
                </div>
                <a
                  href={SITE_CONFIG.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-tactile inline-flex min-h-10 items-center gap-2 rounded-full bg-brand-green px-4 py-2 text-xs font-bold text-white hover:bg-[#005238] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <MessageCircle aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Speak to Charles</span>
                </a>
              </figcaption>
            </figure>
          </div>

          {/* Founder Story & Approach */}
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.16em] text-brand-green uppercase">
              Meet the Founder
            </p>
            <h2
              id="founder-heading"
              className="mt-2 font-display text-3xl leading-tight font-bold text-ink sm:text-4xl"
            >
              Good business starts with good relationships.
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
              <p>
                {SITE_CONFIG.contact.founderName} is the founder and brand owner behind Old School. The company&apos;s approach puts practical business development, sales improvement and stronger customer relationships at the centre of its work.
              </p>
              <p>
                Rather than offering distant theory, Old School works from traditional business principles — showing up on time, communicating truthfully, understanding how a client&apos;s business actually operates and following through on commitments.
              </p>
              <p>
                That same approach informs our local services and the R.E.A.C.H. programme: do the work properly, develop people with dignity and build something that lasts.
              </p>
            </div>

            <blockquote className="mt-7 rounded-xl border-l-4 border-brand-orange-cta bg-canvas p-5 sm:p-6">
              <p className="font-display text-lg leading-snug text-ink sm:text-xl">
                &ldquo;{ABOUT_ENDORSEMENT.quote}&rdquo;
              </p>
              <footer className="mt-3 text-sm text-muted">
                <strong className="font-bold text-ink">
                  {ABOUT_ENDORSEMENT.author}
                </strong>
                {" · "}
                {ABOUT_ENDORSEMENT.company}
              </footer>
            </blockquote>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/business-development"
                className="btn-tactile inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-green px-6 py-3 text-sm font-bold text-white hover:bg-[#005238]"
              >
                <span>Explore business development</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link
                href="/experience"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-brand-brown underline decoration-brand-brown/40 underline-offset-4 transition-colors hover:text-brand-orange-cta hover:decoration-current"
              >
                <span>Read client testimonials</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How Business & Community Work Connect */}
      <section
        aria-labelledby="connection-heading"
        className="border-b border-brand-green/15 bg-[#EAF0E9]"
      >
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
          <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-[0.16em] text-brand-green uppercase">
                How It Connects
              </p>
              <h2
                id="connection-heading"
                className="mt-2 font-display text-3xl leading-tight font-bold text-[#102D25] sm:text-4xl"
              >
                Business and community, working together.
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#374151] sm:text-base lg:col-span-5">
              Our vision is to help businesses achieve repeatable growth while contributing to social empowerment and practical skills development in our communities.
            </p>
          </div>

          <div className="mt-9 grid gap-5 lg:grid-cols-3">
            {CONNECTED_WORK.map((pillar) => (
              <article
                key={pillar.number}
                className={`flex flex-col justify-between rounded-xl border border-brand-brown/12 border-t-4 ${pillar.accentBorder} bg-white p-6 shadow-2xs`}
              >
                <div>
                  <p
                    className={`text-xs font-bold tracking-[0.14em] uppercase ${pillar.accentText}`}
                  >
                    {pillar.number} · {pillar.label}
                  </p>
                  <h3 className="mt-3 font-display text-xl font-bold text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-border pt-4">
                  <Link
                    href={pillar.href}
                    className={`inline-flex min-h-10 items-center gap-1.5 text-sm font-bold underline decoration-current/40 underline-offset-4 transition-colors hover:decoration-current ${pillar.accentText}`}
                  >
                    <span>{pillar.linkLabel}</span>
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* The Five Brand Values — Editorial Numbered Ledger */}
      <section
        aria-labelledby="values-heading"
        className="border-b border-brand-brown/15 bg-white"
      >
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.16em] text-brand-brown uppercase">
              Our Principles
            </p>
            <h2
              id="values-heading"
              className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl"
            >
              The values we work by
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
              {SITE_CONFIG.tagline} Every client conversation, local service job and training pathway is held to these five standards.
            </p>
          </div>

          <ol className="mt-9 divide-y divide-border border-y border-border">
            {BRAND_VALUES.map((value, index) => (
              <li
                key={value.title}
                className="grid gap-2 py-5 sm:grid-cols-[4rem_14rem_minmax(0,1fr)] sm:items-baseline sm:gap-6 sm:py-6"
              >
                <span className="text-xs font-bold tracking-[0.14em] text-brand-orange-cta">
                  0{index + 1}
                </span>
                <h3 className="font-display text-xl font-bold text-brand-brown">
                  {value.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted sm:text-base">
                  {value.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Approachable Closing Invitation */}
      <section
        aria-labelledby="about-cta-heading"
        className="bg-canvas"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 sm:px-8 sm:py-16 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.16em] text-brand-brown uppercase">
              Start a Conversation
            </p>
            <h2
              id="about-cta-heading"
              className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl"
            >
              Ready to talk about your business, a local service or R.E.A.C.H.?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Get in touch directly with {SITE_CONFIG.contact.founderName} in Cape Town — no call centres or jargon, just a straight conversation about how we can help.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="btn-tactile inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-orange-cta px-6 py-3 text-sm font-bold text-white hover:bg-brand-orange-hover"
            >
              <span>Work With Us</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="btn-tactile inline-flex min-h-12 items-center gap-2 rounded-full border border-brand-brown/35 bg-white px-5 py-3 text-sm font-bold text-brand-brown hover:border-brand-brown hover:bg-brand-brown-soft"
            >
              <Phone aria-hidden="true" className="h-4 w-4" />
              <span>{SITE_CONFIG.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
