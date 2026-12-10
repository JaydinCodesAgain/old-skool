# Phase 2 — Brand and business refinement

This release is based on the delivered Phase 1 snapshot, not a fresh checkout of the remote repository. It preserves the Phase 1 backend changes, all four service IDs and routes, and existing form payload labels. No dependencies were added.

## Changes
- New `/about`: founder introduction, values and community mission. No invented biography or portrait.
- New `/business-development`: strategy, planning, sales, relationships, marketing and business resources; links to existing IT/funding and contact pathways. The areas are framed as topics to discuss, not guarantees of availability.
- Homepage: parent-brand logo-led editorial hero, clear commercial and community pathways, founder introduction and existing testimonial/contact flow.
- Services: three brand groups, four service choices, with both GCWR services under one brand. Original URLs, query aliases and backend labels remain unchanged.
- R.E.A.C.H.: broader community programme framing and clearer Academy relationship; selected placement, consent, earning and per-booking claims made less absolute.
- Updated navigation, footer links, canonical metadata, social sharing image and sitemap. Existing `/it-partnerships` remains available.

## Apply
If Phase 1 is already present, use `git apply --check old-school-phase2.patch` followed by `git apply old-school-phase2.patch`. Otherwise use the cumulative ZIP (contains both phases) or apply Phase 1 first. Back up local work before replacing files.

Run `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build`. Then run `npm run dev` and verify the new pages, mobile navigation, services selectors, scope builder, quotation delivery and WhatsApp links. Test at 320, 390, 768, 1024, 1280 and 1440 px. Verify final metadata and actual sharing previews.

## Verified here
- 3 new brand regression tests and 5 existing Phase 1 HTTP tests passed using Node 22.
- 19 changed TypeScript/TSX files parsed with no syntax errors (not full type checking).
- Full dependency installation blocked by missing cached Zod package; full suite, lint, typecheck, production build and browser visual QA are not verified.

## Owner decisions before launch
- Confirm current business-development service scope, the three-brand public hierarchy, founder title and approved biography/portrait. No approved company-wide photograph was available, so the homepage deliberately uses the official parent logo instead.
- Confirm the Academy and R.E.A.C.H. relationship, eligibility, course details, guardian consent process, placements and compensation. Existing Academy/service pages still contain operational claims needing confirmation.
- Confirm insurance, waste handling, partner relationships, testimonials, contact details and service coverage. See OWNER_INPUT_REQUIRED.md. Do not treat revised copy as business approval.
- Phase 3 (durable enquiry storage, distributed rate limiting, component architecture and shared schemas) and Phase 4 (full runtime QA, analytics and launch checks) remain outstanding.
