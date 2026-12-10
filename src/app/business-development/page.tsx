import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BUSINESS_OFFERINGS } from "@/data/brand-story";
import { SITE_CONFIG } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Business Development & Sales Consulting in Cape Town",
  description: "Discuss business strategy, sales development, goal setting, customer relationships and practical business growth with Old School Business Development.",
  alternates: { canonical: "/business-development" },
};

export default function BusinessDevelopmentPage() {
  const enquiry = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent("Hi Charles, I'd like to discuss business development and growth for my business.")}`;
  return (
    <div className="bg-canvas text-ink">
      <section className="bg-brand-brown-dark text-canvas">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:py-24">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FFB085]">Business development · Cape Town</p>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight sm:text-6xl">Good ideas.<br /><span className="italic text-[#FFB085]">Better business.</span></h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed">Practical support for entrepreneurs and SMEs who want clearer direction, stronger sales and sustainable growth.</p>
            <a href={enquiry} className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-orange-cta px-6 py-3 text-sm font-bold text-white hover:bg-brand-orange-hover">Discuss your business <ArrowRight aria-hidden="true" className="h-4 w-4" /></a>
          </div>
          <div className="rounded-2xl border border-canvas/25 p-7 sm:p-9">
            <p className="text-xs font-bold uppercase tracking-widest text-[#FFB085]">Our approach</p>
            <p className="mt-4 font-display text-3xl leading-snug">Understand the business.<br />Set a clear direction.<br />Build better habits.</p>
            <p className="mt-5 border-t border-white/20 pt-5 text-sm leading-relaxed text-canvas/85">Traditional values with modern creative thinking.</p>
          </div>
        </div>
      </section>
      <section aria-labelledby="offerings-heading" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-brown">Start with what you need</p>
        <h2 id="offerings-heading" className="mt-2 font-display text-3xl font-bold sm:text-4xl">Areas we can discuss</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted">Every business is different. Talk to Charles about the support that fits your goals, current needs and available resources.</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BUSINESS_OFFERINGS.map((offering, index) => <article key={offering.title} className="rounded-xl border border-border bg-white p-6"><p className="text-xs font-bold text-brand-orange-hover">0{index + 1}</p><h3 className="mt-3 font-display text-xl font-bold text-brand-brown">{offering.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted">{offering.description}</p></article>)}
        </div>
      </section>
      <section aria-labelledby="complement-heading" className="border-y border-brand-green/15 bg-[#EAF0E9]">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <h2 id="complement-heading" className="font-display text-3xl font-bold text-[#102D25]">Tools to support your next step</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <article className="rounded-xl border border-brand-green/20 bg-white p-6"><h3 className="font-display text-xl font-bold">IT & digital support</h3><p className="mt-3 text-sm leading-relaxed text-muted">Explore practical digital tools and simpler business workflows.</p><Link href="/it-partnerships" className="mt-4 inline-flex min-h-11 items-center gap-2 font-bold text-brand-green underline underline-offset-4">Explore IT support <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link></article>
            <article className="rounded-xl border border-brand-green/20 bg-white p-6"><h3 className="font-display text-xl font-bold">Funding introductions</h3><p className="mt-3 text-sm leading-relaxed text-muted">Discuss finance needs and introductions to independent lending partners. Approval and terms are determined by the lender.</p><Link href="/it-partnerships#models" className="mt-4 inline-flex min-h-11 items-center gap-2 font-bold text-brand-green underline underline-offset-4">Explore funding support <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link></article>
          </div>
        </div>
      </section>
      <section className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-14 sm:px-8 lg:flex-row lg:items-center lg:justify-between"><div><h2 className="font-display text-3xl font-bold">Where do you want to take your business?</h2><p className="mt-3 text-muted">Start with a conversation with {SITE_CONFIG.contact.founderName}.</p></div><Link href="/contact" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-brand-green px-6 text-sm font-bold text-white">Get in touch <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link></section>
    </div>
  );
}
