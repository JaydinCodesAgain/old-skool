# Owner Input Required

This document lists all business, legal, operational, and domain details that Old School Business Development must confirm or supply before final production launch. Placeholder values have been avoided or clearly marked in the codebase.

## 1. Domain & Contact Configuration
- **Canonical Production Domain:** Confirm whether the canonical domain is `https://www.old-school.co.za`, `https://oldschoolbd.co.za`, or `https://old-skool-1me2.vercel.app/`.
- **Email & Form Delivery:** Configure `RESEND_API_KEY` (or `SUBMISSION_WEBHOOK_URL`) and `SUBMISSION_TO_EMAIL` in Vercel environment variables so `/api/submissions` delivers live emails/notifications.

## 2. Subsidiaries & Services
- **Official Service Areas:** Confirm exact Cape Town / Western Cape suburbs covered by Old S Green, HOP n Drop, and GCWR (e.g., Northern Suburbs, Southern Suburbs, Atlantic Seaboard, Cape Flats, Boland).
- **Service Pricing / Quotation Rules:** Confirm call-out fees, minimum job charges, or hourly/load rates if you wish to display starting prices.
- **Authentic Photography:** Supply additional high-resolution, approved photographs for:
  - Garden maintenance & irrigation (Old S Green)
  - Moving & logistics operations (HOP n Drop)
  - Garage cleaning & waste sorting/e-waste (GCWR)
  - Learner training & practical supervision

## 3. Business Development Academy & R.E.A.C.H.
- **Training Intake Dates:** Confirm upcoming cohort start dates and application deadlines.
- **Programme Costs & Sponsorships:** Confirm exact learner fees (if any) and corporate/community sponsorship tier amounts.
- **Course Durations & Schedules:** Confirm exact duration (weeks/months) and daily hours for each of the 5 tracks.
- **Certification Details:** Confirm whether certificates are internal Old School completion certificates or SETA/QCTO-accredited.
- **Placement Terms:** Confirm exact conditions for paid on-the-job placement (e.g., attendance, assessment pass, project availability).
- **External LMS / Learner Portal:** Confirm the URL and authentication method for the enrolled learner portal if an external LMS is used.

## 4. POPIA & Legal Compliance (South Africa)
- **Information Officer:** Confirm the designated Information Officer's name and direct email for the `/privacy` policy.
- **Data Retention Period:** Confirm how long learner applications and client quote records are retained.
- **Under-18 Learner Consent:** Have a South African privacy/legal professional review the parent/guardian consent workflow for Grade 10–12 applicants under 18.

## 5. IT Solutions & Business Funding
- **IT Services Scope:** Confirm the exact list of IT services offered (e.g., Microsoft 365, CRM, device support, workflow automation).
- **Lending Partners & NCA Compliance:**
  - Identify actual lending partners and clarify Old School's role (introducer/referrer vs. credit provider).
  - Have a South African National Credit Act (NCA) / financial-services specialist review all funding copy, repayment examples, and claims (e.g., "No double-debit traps").

## 6. Experience & Case Studies
- **Approved Case Studies & Metrics:** Supply verified project outcomes, measurable results, and client sign-off for case studies beyond the existing testimonials (Essence Hair & Beauty, Jonathan Baartman Engineering, GEARMAXBFN (Pty) Ltd).

## Phase 3 database rollout

- Approve Supabase as a data processor and the hosting region before collecting customer or learner details.
- Confirm retention and deletion schedule, staff access, MFA, backups and notification exception monitoring. Assign a named owner for reviewing the restricted enquiry table; email notification is not the source of truth.
- Approve the revised privacy notice and the consent verification process for minors.
- Configure and verify separate staging and production projects, provider credentials and actual delivery before launch.

## Phase 4 launch approvals

- Approve canonical domain and explicitly approve search indexing only once the final site is live; leave previews noindex and access-protected.
- Approve the optional analytics design and retention before enabling it. It is disabled by default. Operational enquiry counts remain separate from visitor analytics.
- Approve staff monitoring of stored enquiries while xneelo access and Resend DNS verification are outstanding.
- Complete staging tests, accessibility review, performance review, CI checks, and deployment approval before accepting real enquiries or learner information.
