# Website Audit & Technical Discovery Report

**Project:** Old School Business Development & Academy  
**Repository:** `old-skool`  
**Stack:** Next.js 15.3.2 (App Router), React 19.1.0, TypeScript 5.8.3, Tailwind CSS v4, `react-hook-form`, `zod`, `motion`, `lenis`, `lucide-react`  
**Audit Date:** 2026-12-06

---

## 1. Confirmed Issues

1. **No Dedicated Service Routes (`/services/*`):**
   - `/subsidiaries` is a single client-rendered page wrapped in `<Suspense fallback={<div className="min-h-screen bg-[#F8F5F0]" />}>`.
   - Query parameters (`?pillar=greenery`, `?pillar=hopndrop`, `?pillar=garage`, `?pillar=waste`) are handled client-side only, meaning crawlers and direct links do not get dedicated SSR/SSG service pages with unique metadata, canonical URLs, or `Service` structured data.
2. **Forms Have No Backend Submission Handler:**
   - `LearnerApplicationForm`, `ServiceQuoteForm`, and `PartnerEnquiryForm` in `src/components/forms/IntakeForms.tsx` all call `setSubmitted(true)` client-side without sending data to an API route, database, or email service.
   - `ServiceQuoteForm` lacks preferred date and optional supporting photograph upload.
3. **POPIA & Under-18 Learner Privacy Gaps:**
   - The Academy accepts learners from Std 8 / Grade 10 upwards (which includes minors under 18).
   - `LearnerApplicationForm` does not include a POPIA privacy notice, data retention/purpose explanation, or a parent/guardian consent workflow for under-18 applicants.
4. **R.E.A.C.H. Canonical Naming:**
   - `src/data/reach.ts` uses `"Recruit Local"` instead of the canonical `"Recruit Locally"`, and some pages/components may have inconsistent 4-stage or abbreviated references.
5. **SEO & Discoverability Gaps:**
   - `robots.ts` / `robots.txt` is missing.
   - `sitemap.ts` does not include dedicated `/services/*` routes or `/privacy` route.
   - `SITE_CONFIG.url` is hardcoded to `https://www.old-school.co.za` while the live deployment is `https://old-skool-1me2.vercel.app/` and email uses `oldschoolbd.co.za` — canonical domain needs confirmation.
6. **Security Headers & Rate Limiting:**
   - `next.config.ts` is empty (`const nextConfig: NextConfig = {}`) with no security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, etc.).
   - No server-side API routes exist yet for rate-limiting or honeypot/spam protection.
7. **No Automated Test Suite:**
   - `package.json` has no `test` script or testing framework (unit/integration/E2E) configured.

---

## 2. Issues That Could Not Be Reproduced (Crawl vs. Reality)

1. **"Subsidiaries page exposes little more than navigation and footer":**
   - *Cause:* `src/app/subsidiaries/page.tsx` wraps `<SubsidiariesLandingClient />` in `<Suspense>` with an empty fallback div. A static/crawl-based audit without JS execution only sees the Suspense fallback, Header, and Footer. In reality, `SubsidiariesLandingClient.tsx` (1,332 lines) is fully implemented with interactive pillar switching, scope examples, workflows, and quote form.
   - *Resolution:* Preserve `SubsidiariesLandingClient.tsx` AND build dedicated SSR/SSG `/services/[slug]` routes (`/services/old-s-green`, `/services/hop-n-drop`, `/services/gcwr`, `/services/waste-recycling`) using reusable components.

---

## 3. Existing Functionality Worth Preserving

- **Brand Identity & Design System:** Warm editorial palette (`#F8F5F0` canvas, `#FE5000` orange, `#006747` green, `#653819` brown, `#1C1E21` ink), `Fraunces` display + `Plus Jakarta Sans` body typography.
- **Rich Data Layer:** `src/data/site-config.ts`, `src/data/subsidiaries.ts`, `src/data/reach.ts`, `src/data/courses.ts`, `src/data/experience.ts`, `src/data/ecosystem.ts`, `src/data/landing-copy.ts`.
- **Interactive Components:** `HomeEcosystemExplorer`, `ReachAcronymStorySection`, `PartnerMarquee`, `FloatingWhatsApp`, `MagneticButton`, `MotionPrimitives`.
- **Verified Testimonials:** Essence Hair & Beauty, Jonathan Baartman Engineering, GEARMAXBFN (Pty) Ltd.

---

## 4. Technical Debt

- Monolithic client components (e.g., `SubsidiariesLandingClient.tsx` at 1,332 lines, `IntakeForms.tsx` at 757 lines).
- Form state and validation schemas exist only on the client; no shared server/client validation schemas.
- Missing `robots.ts` and privacy policy route (`/privacy`).
- No environment variable configuration for email/webhook form delivery (`RESEND_API_KEY` / `CONTACT_WEBHOOK_URL`).

---

## 5. Proposed Implementation Plan

1. **Phase 2 (Critical Fixes):**
   - Create `/api/submissions` route with Zod server-side validation, honeypot spam protection, IP-based rate limiting, and secure file metadata/upload handling (configurable via `RESEND_API_KEY` or `SUBMISSION_WEBHOOK_URL`, with clear fallback logging/documentation).
   - Build reusable `ServiceDetailView` component and dedicated routes: `/services/old-s-green`, `/services/hop-n-drop`, `/services/gcwr`, `/services/waste-recycling`.
   - Upgrade `ServiceQuoteForm` with preferred date, optional photo attachment, and real `/api/submissions` integration.
   - Standardise R.E.A.C.H. to the canonical 5 stages (`Recruit Locally`, `Equip with Skills`, `Activate through Real Work`, `Create Sustainable Earning`, `Hand Value Back`) in `src/data/reach.ts` and all references.
   - Add `/privacy` page and POPIA notice + under-18 parent/guardian consent fields to `LearnerApplicationForm`.
2. **Phase 3 (Business Functionality):**
   - Enhance Academy, Course Platform Hub, and IT & Funding pages with clear separation, eligibility/intake placeholders, and verified compliance notes.
3. **Phase 4 (Credibility & Visuals):**
   - Enhance Experience/Track Record case study structure and Homepage hierarchy/CTAs.
4. **Phase 5 (Production Readiness):**
   - Add `src/app/robots.ts`, update `src/app/sitemap.ts`, add security headers in `next.config.ts`, run `tsc --noEmit`, `npm run lint`, `npm run build`, and verify all routes and forms.
