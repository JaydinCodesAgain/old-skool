import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SITE_CONFIG } from "@/data/site-config";
import { BRAND_VALUES } from "@/data/brand-story";

export const metadata: Metadata = {
  title: "About Us — Traditional Values, Modern Thinking",
  description: "Meet Charles Carstens and discover the values behind Old School Business Development, its local services and the R.E.A.C.H. community programme.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="bg-canvas text-ink">
      <section className="paper-grain border-b border-brand-brown/15">
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.3fr_1fr] lg:py-24">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-brown">Our story · Cape Town</p>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight sm:text-6xl">Old-school values.<br /><span className="italic text-brand-brown">Forward thinking.</span></h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">Old School was built around a simple belief: honesty, hard work and integrity still matter in business. We help entrepreneurs turn ideas into action, while creating opportunities for people in our communities.</p>
            <Link href="/business-development" className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-green px-6 py-3 text-sm font-bold text-white hover:bg-[#005238]">Explore business development <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
          </div>
          <div className="rounded-3xl border border-brand-brown/20 bg-[#FFFCF7] p-8 text-center shadow-sm sm:p-12">
            <BrandLogo variant="main" className="mx-auto max-w-full" imgClassName="h-auto max-h-56 w-auto" />
            <p className="mt-5 border-t border-brand-brown/20 pt-5 font-display text-xl italic text-brand-brown">{SITE_CONFIG.tagline}</p>
          </div>
        </div>
      </section>
      <section aria-labelledby="founder-heading" className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[1fr_1.5fr] lg:py-20">
        <div className="rounded-2xl bg-brand-brown-dark p-8 text-canvas">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#FFB085]">Meet the founder</p>
          <p className="mt-8 font-display text-4xl font-semibold">{SITE_CONFIG.contact.founderName}</p>
          <p className="mt-2 text-sm text-canvas/80">{SITE_CONFIG.contact.founderTitle}</p>
          <a href={SITE_CONFIG.contact.whatsappHref} className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-canvas px-5 py-2 text-sm font-bold text-brand-brown-dark hover:bg-white">Speak to Charles <ArrowRight aria-hidden="true" className="h-4 w-4" /></a>
        </div>
        <div className="self-center">
          <h2 id="founder-heading" className="font-display text-3xl font-bold sm:text-4xl">Good business starts with good relationships.</h2>
          <p className="mt-4 text-base leading-relaxed text-muted">Charles Carstens is the brand owner behind Old School. The company’s approach puts practical business development, sales improvement and stronger customer relationships at the centre of its work.</p>
          <p className="mt-4 text-base leading-relaxed text-muted">That same approach informs our local services and R.E.A.C.H. programme: do the work properly, develop people and build something that lasts.</p>
          <Link href="/experience" className="mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-brand-green underline underline-offset-4">Read our client testimonials <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
        </div>
      </section>
      <section aria-labelledby="values-heading" className="border-y border-brand-brown/15 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <h2 id="values-heading" className="font-display text-3xl font-bold">The values we work by</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {BRAND_VALUES.map((value, index) => <article key={value.title} className="rounded-xl border border-border bg-canvas p-5"><span className="text-xs font-bold text-brand-orange-hover">0{index + 1}</span><h3 className="mt-3 font-display text-xl font-bold text-brand-brown">{value.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{value.description}</p></article>)}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <h2 className="font-display text-3xl font-bold">Business and community, together.</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted">Our vision is to help businesses achieve repeatable growth and contribute to social empowerment and skills development through practical programmes.</p>
        <div className="mt-6 flex flex-wrap gap-3"><Link href="/reach" className="inline-flex min-h-12 items-center rounded-full bg-brand-green px-6 text-sm font-bold text-white">Discover R.E.A.C.H.</Link><Link href="/subsidiaries" className="inline-flex min-h-12 items-center rounded-full border border-brand-brown/40 px-6 text-sm font-bold text-brand-brown">Explore local services</Link></div>
      </section>
    </div>
  );
}
