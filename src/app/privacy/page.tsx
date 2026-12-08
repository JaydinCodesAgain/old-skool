import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Privacy Notice & POPIA Information",
  description:
    "How Old School Business Development & Academy collects, uses, and protects personal information in line with South African privacy principles.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#F8F5F0] pt-12 pb-20 text-[#1C1E21] sm:pt-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold tracking-[0.14em] text-[#A63100] uppercase">
          Privacy &amp; Data Protection
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Privacy Notice (POPIA)
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#4B5563]">
          Old School Business Development &amp; Academy respects your privacy and is committed to
          handling personal information responsibly in accordance with the Protection of Personal
          Information Act (POPIA) of South Africa.
        </p>

        <div className="mt-8 space-y-6 rounded-2xl border border-[#E2DDD5] bg-white p-6 sm:p-8">
          <section>
            <h2 className="font-display text-xl font-bold">1. Information We Collect</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
              Depending on the form you submit, we collect only the information needed to respond to
              your request:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#4B5563]">
              <li>
                <strong>Service Quotations:</strong> Name, phone/WhatsApp number, optional email,
                suburb, preferred date, and job description.
              </li>
              <li>
                <strong>Academy Applications:</strong> Full name, contact number, suburb/local area,
                highest grade passed, training track of interest, and (where the applicant is under
                18) parent or guardian name and contact number.
              </li>
              <li>
                <strong>IT, Funding &amp; Partner Enquiries:</strong> Name, organisation name,
                contact number, business email, and enquiry details.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold">2. Why We Collect It</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
              Your information is used strictly to prepare service quotations, process Academy
              learner applications, coordinate parent/guardian consent for minor applicants, and
              respond to business or partnership enquiries. We do not sell or rent personal
              information to third parties.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold">3. Under-18 Learner Applicants</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
              Because the Academy accepts applicants from Grade 10 upwards, some applicants
              may be under 18 years of age. Where an applicant is a minor, parent or guardian contact
              details and consent are required before enrolment can proceed. Learner records are
              never published publicly.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold">4. Storage, Security &amp; Retention</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
              Submissions are transmitted over HTTPS and restricted to authorised Old School staff.
              Records are retained only for as long as necessary to fulfil the enquiry, manage
              active training cohorts, or meet applicable legal requirements.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold">5. Your Rights &amp; Contact</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
              You may request access to, correction of, or deletion of your personal information at
              any time by contacting us at{" "}
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="font-semibold text-[#FE5000] underline underline-offset-4"
              >
                {SITE_CONFIG.contact.email}
              </a>{" "}
              or calling{" "}
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="font-semibold text-[#FE5000] underline underline-offset-4"
              >
                {SITE_CONFIG.contact.phoneDisplay}
              </a>
              .
            </p>
          </section>
        </div>

        <div className="mt-8 flex flex-wrap gap-4 text-sm">
          <Link href="/" className="font-semibold text-[#653819] hover:text-[#C43B00]">
            ← Back to Home
          </Link>
          <Link href="/contact" className="font-semibold text-[#653819] hover:text-[#C43B00]">
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
