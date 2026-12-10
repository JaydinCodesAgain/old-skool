# Old School - Phase 1 source update

This release is based on the supplied old-skool-main.zip. It is a focused patch, not a redesign or a complete production-hardening implementation.

## Install and verify locally

Use Node.js 22 or later (22.16 was used for the dependency-free tests).

```bash
npm ci
npm run lint
npm run typecheck
npm test
npm run build
npm run dev
```

The five submission-http tests passed in the audit environment. Full tests and build were not run because the dependency cache did not contain Zod and the package registry was unavailable in the earlier audit. Check these locally before deploying.

## Configure delivery

Set server-only environment variables in Vercel (Production and your approved test/preview environment). Use either:

- `RESEND_API_KEY`, `RESEND_FROM_EMAIL` (verified sender), `SUBMISSION_TO_EMAIL` (approved recipient); or
- `SUBMISSION_WEBHOOK_URL` (a trusted HTTPS endpoint that acknowledges only after reliably accepting the enquiry).

If both are set, Resend takes precedence as in the original code. Never prefix these secrets with NEXT_PUBLIC. Do not commit `.env.local`. No credentials are included in this release. Email provider acceptance does not prove inbox delivery; verify actual arrival with a synthetic enquiry. With neither provider configured, normal valid submissions now return HTTP 503 rather than silently disappearing. The original anti-bot honeypot still returns a decoy success intentionally.

## Regression checks

1. With no delivery configuration, submit a valid synthetic quote and confirm the UI shows an error, not success.
2. Configure delivery and submit test enquiries for all four forms. Check the recipient, contents and reference ID. Simulate provider failure and timeout and confirm the UI does not show success.
3. Select a service on the subsidiaries page, type notes, change the selection and confirm the notes remain unchanged. Clear all services and ensure a job description is required.
4. Submit a service-only quote, then check that selected services are listed separately in the delivered payload and email. Use the WhatsApp action to share photos manually; the website does not upload them.
5. Open `/subsidiaries?pillar=hopndrop&pillar=waste` and confirm the first value is used without a crash.
6. Check the homepage CTA and keyboard operation of the operating division selector.
7. Review South African phone validation with actual customer number formats.

## Still outstanding (do not treat this as launch approval)

- Durable submission storage, idempotency, provider delivery receipts and distributed rate limiting are not implemented. The existing instance-local limiter is now bounded but is still unsuitable as a production-wide quota. The app reports uncertain delivery if a timeout occurs; check for an earlier accepted submission before retrying.
- Existing forms still reset on division changes. Other accessibility issues, full end-to-end tests, analytics and design refactors remain outstanding.
- About/business development pages and brand/content changes need owner confirmation, including Academy, consent, retention, partnership and insurance claims.
- Review the schema, copy and approved service options with the owner before production use. WhatsApp photo handling is a deliberate interim choice; confirm it is appropriate for the business's privacy practices.
- No GitHub or Vercel changes were made. This package is a local source snapshot.
