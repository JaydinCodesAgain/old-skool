# Phase 3 — Durable submissions and architecture

Built on the supplied Phase 2 snapshot. No new npm dependencies. **Do not deploy until the owner approves the data processor, database location, access controls and retention process, and the database migration and end-to-end checks pass.** The website's forms now fail closed (503) if storage is unavailable or unconfigured. This is intentionally different from Phase 2's email-only setup.

## 1. Database provisioning

1. Create a dedicated Supabase project for staging; use synthetic data only. Confirm provider and hosting region with the business before creating the production project.
2. In the Supabase SQL Editor, run `supabase/migrations/202612100001_submissions.sql` once. This creates private tables, indexes, row-level security, explicit service-role grants and atomic RPC functions. No public policies are installed.
3. Run `supabase/tests/submissions_smoke.sql` in the test database. It checks public privileges, rate-limit reset, idempotency and payload conflict behavior, then rolls back. Also test concurrent requests in staging; the SQL smoke test itself is sequential.
4. Under project API keys, obtain the server-side `sb_secret_...` key (not a publishable key, not a legacy service-role JWT). Never expose this key to the browser, client bundles, logs or Git. The code uses the HTTPS Data API with `apikey`; it does not require an SDK. Use only owner-approved projects.
5. Copy `.env.example` to `.env.local`, set the project URL and secret key, and generate a random rate-limit secret with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`. Configure these separately in Vercel for staging/production. Never point previews at production personal data.
6. Configure a verified Resend sender and approved recipient, or an approved HTTPS webhook. Resend takes precedence if both are configured. For webhook auth, set `SUBMISSION_WEBHOOK_TOKEN` if the receiver supports a bearer token. Notification acceptance is not proof of inbox delivery.

## 2. Operational workflow

The database is the source of truth. A valid submission is stored before notifying staff. A retry of the same unchanged payload within the same mounted form reuses a UUID and returns the original reference without a second notification. Reloading the page, changing the payload or making a genuinely new request can generate a new UUID; this is not a general deduplication guarantee.

In the approved restricted Supabase dashboard, review `old_school_submissions` regularly (not public). Filter `reviewed_at IS NULL` and `notification_status IN ('pending','failed','unconfigured')` for notification exceptions. `accepted` means the external provider accepted the notification, not that a staff member read it. Staff should review all unreviewed submissions, including accepted ones. Once acted on, set `reviewed_at` using an authorised account. Example metadata-only operational query:

```sql
select reference_id, submission_type, created_at, notification_status
from public.old_school_submissions
where reviewed_at is null
order by created_at;
```

There is no automatic notification replay or admin UI in this phase. Review ambiguous timeouts against provider logs before manually contacting a customer to avoid duplicate notifications. Assign a staff owner and a monitoring cadence before go-live; do not rely on email alone. Pending status also covers an interrupted function or failed status update.

## 3. Rate limits and retention

10 requests per bucket per 10 minutes, enforced by an atomic PostgreSQL upsert shared across server instances. On Vercel, the platform's `x-vercel-forwarded-for` is used; the IP is HMAC-hashed with the server-only secret before persistence. On other hosts or if the trusted IP is absent, requests share an unknown bucket (safe but restrictive; configure a trusted proxy adapter before non-Vercel production use). The database being down blocks requests, not just notifications. This does not substitute for Vercel WAF/bot protection.

Schedule the following maintenance statement hourly using owner-approved Supabase Cron or run it regularly from the restricted SQL console:

```sql
delete from public.old_school_rate_limits where expires_at < now();
```

The migration deliberately does not invent a retention period for personal data. Obtain approved periods for customer enquiries, learner data, minors' data, email copies and backups. Configure deletion and subject-access procedures, least-privilege staff accounts, MFA, backup policies and monitoring before launch. Guardian checkbox consent is not independent verification. The privacy page has been updated to reflect database storage but needs owner review. No production personal data was accessed during this work.

## 4. Local verification and rollout

```bash
npm ci
npm run lint
npm run typecheck
npm test
npm run build
npm run dev
```

Test all four forms with synthetic data; verify actual row creation and notification acceptance, duplicate retry, invalid input, database outage (503), provider outage (stored row and failed status), rate limit (429), missing credentials (503), and staff access restrictions. Check privacy copy and form success messages, mobile navigation and the new semantic Tailwind colour utilities visually. Test changing service tabs before submission: contact details persist, while service scope and date reset. Confirm that all old routes still work. Perform a separate staging deployment, inspect Vercel function duration and verify notification provider behavior before production.

## 5. Implementation notes and limits

- Split `IntakeForms.tsx` into individual form components and shared primitives, preserving the old barrel import path. Shared API field validation and a submission client hook are in `src/lib`.
- API route orchestrates storage and rate limiting; notification formatting and transport are separated. The storage and processing modules have injectable mock boundaries.
- Semantic Tailwind colour utilities replace repeated brand hex values; other decorative and dynamic values are intentionally preserved. Existing brand assets and public routes are unchanged.
- Runtime dependency install was blocked by missing cached Zod; full lint, typecheck, build, SQL execution, live API/provider delivery and browser visual verification remain outstanding. Dependency-free mock and existing regression tests can run without the project dependency install.
- Larger landing-page component splits, browser testing, CI, analytics integration and notification replay/admin tooling are not included. These remain follow-up work.
