# Old School — Phase 4: launch preparation

This release builds on the exact Phase 3 ZIP. It does not deploy anything or require the Resend domain to be verified to work on the frontend. Phase 3 database setup is still required for online enquiries; if notifications are unconfigured, staff must check saved enquiries in Supabase. Do not collect real information until the owner approves the data handling arrangements.

## Changes

- Native scrolling replaces the global Lenis animation-frame loop. ScrollPhaseSection no longer fades or transforms readable content. Other visual effects remain; check reduced-motion and real devices.
- Mobile navigation is a non-modal disclosure, not a modal. Native Tab order, Escape/focus return, outside click and desktop resize closing are supported. The skip link now has a focusable main target. Form validation errors are associated with controls and success panels receive focus.
- Selected contrast corrections and lazy loading for non-priority logos; the original brand palette and official logos are preserved. No performance scores are claimed.
- Indexing is explicitly opt-in and disabled on Vercel previews. Both an HTTP X-Robots-Tag and root metadata provide noindex when disabled. Preview robots.txt still permits crawling to discover noindex; noindex is not access control. Use Vercel Deployment Protection for private previews. Removed misleading sitemap lastModified values. Confirm the final canonical domain and verify live metadata.
- Submission API rejects cross-origin browser POSTs and sends API no-store headers. Invalid payloads are rejected before contacting the database. This is not an authentication or bot-proofing mechanism; distributed rate limiting is still needed for valid requests. No strict CSP is enforced in this release; review a report-only policy on staging first.
- Existing analytics call sites retain their types, but free-text fields and other properties are not transmitted or pushed into a data layer. Optional first-party aggregate counts record four allowlisted interaction names only, by South African calendar day. No page URLs, profiles or form contents are stored by the analytics table. Hosting providers may retain request logs; pseudonymous network tokens are used for rate limiting. Counts are sampled by consent and rate limiting (10 events per 10 minutes per bucket, separate from form limits); not a measure of unique visitors or conversion rate. Genuine enquiry totals come from persisted records, not UI events. Analytics is off until explicitly enabled and a visitor opts in; choice can be changed in the footer. The endpoint is not a proof of human consent or immune to spoofed traffic.
- Added GitHub Actions, isolated Playwright/axe and Lighthouse tooling, tests, SQL smoke tests and operational aggregate reporting queries. No new production dependencies and no changes to the root dependency lockfile.

## 1. Apply

From a clean branch containing Phase 3:

```bash
git switch -c improvement/phase-4
git apply --check old-school-phase4.patch
git apply old-school-phase4.patch
npm ci
npm run lint
npm run typecheck
npm test
npm run build
```

Node 22 is used by CI and is required for the current test script's strip-types flag. Next/font fetches fonts during build, so the build environment needs network access to those fonts as well as the npm registry. Preserve your real environment file; never commit secrets. If applying over a later version, inspect the diff rather than forcing a patch.

## 2. Environment

In Vercel Preview (and local staging):

```env
SITE_ALLOW_INDEXING=false
NEXT_PUBLIC_ANALYTICS_ENABLED=false
```

Keep `NEXT_PUBLIC_SITE_URL` set to the approved canonical domain. In the actual Production environment only, after Charles approves the site and the final domain serves it, set `SITE_ALLOW_INDEXING=true` and redeploy. Verify `X-Robots-Tag`, robots meta, sitemap, canonical URLs and `VERCEL_ENV` behavior against the actual deployment. Restrict access to previews separately if required.

Keep Phase 3 Supabase variables configured. For staging, use a separate Supabase project and synthetic test records. If Resend domain verification is pending, leave the notification credentials blank or use the provider's restricted test sender/recipient; monitor unconfigured/failed notifications in the database. Do not treat storage confirmation as email delivery.

## 3. Optional analytics and reporting

Only if Charles approves the data processing and retention arrangements:

1. Run `supabase/migrations/202612100002_analytics.sql` after the Phase 3 migration, in a staging project first. Do not rerun migrations already applied.
2. Run `supabase/tests/analytics_smoke.sql` in staging; it rolls back test rows. This has not been executed here.
3. Set `NEXT_PUBLIC_ANALYTICS_ENABLED=true` and rebuild/redeploy. Verify no analytics request before consent; enable in the footer, perform a service or WhatsApp interaction (do not send a message) and check the daily count. Decline and ensure no further request is issued. Verify browser privacy signals and the API origin check in real staging.
4. Run `supabase/launch_reporting.sql` in restricted staff SQL access. The first two read-only queries work with the Phase 3 database. Run the final optional query only if migration 002 exists. Never expose the tables or service key to browsers. Establish a retention schedule for submissions, expired rate buckets and aggregate reports.

No new custom staff dashboard is included. Store/review notification failures through the restricted Supabase dashboard. Automatic notification retries remain outstanding.

## 4. Local browser and accessibility checks

Use a local production build without real database or notification credentials. Set indexing and analytics flags false before building. For PowerShell use `$env:SITE_ALLOW_INDEXING="false"` and `$env:NEXT_PUBLIC_ANALYTICS_ENABLED="false"`; for Bash use `export SITE_ALLOW_INDEXING=false NEXT_PUBLIC_ANALYTICS_ENABLED=false`.

```bash
npm --prefix qa install --no-package-lock --no-audit --no-fund
cd qa
npx --no-install playwright install chromium
cd ..
npm run build
npm run start -- --hostname 127.0.0.1 --port 3000
```

On Ubuntu, Chromium may require `npx --no-install playwright install --with-deps chromium` from `qa/` (requires permission for system dependencies).

In a second terminal at the project root:

```bash
npm --prefix qa run smoke
```

Tests exercise 15 routes at 320, 390 and 1440 pixels, staging headers, invalid API payloads, mobile menu keyboard navigation, and a mock contact-form failure/retry/acceptance. The browser blocks external requests and form submissions except its explicit contact-form mock. API tests use only invalid/cross-site synthetic inputs. The script refuses non-local targets. It writes screenshots and `qa-results/report.json`; open and review them. Functional failures fail the run. Automated axe findings are reported by default; set `QA_STRICT_A11Y=true` to fail on violations once reviewed. Manual accessibility review is still required, including real keyboard navigation, screen readers, touch targets, zoom and forms for all audiences.

QA tools have exact direct versions in a separate package; a transitive QA lockfile could not be generated without the registry. Generate it with `npm install --prefix qa --package-lock-only` once online, review and commit it, and use `npm ci --prefix qa` for reproducibility; CI detects the lockfile automatically.

## 5. Lighthouse

Stop the local smoke-test server before running Lighthouse CI, which launches its own server. With Chrome/Chromium installed:

```bash
npm exec --prefix qa -- lhci autorun --config=lighthouserc.cjs
```

Run from the root (or call the local `qa/node_modules/.bin/lhci` executable directly on Linux). Set `CHROME_PATH` to your Chrome executable if auto-discovery fails. Three runs per page for home, subsidiaries and contact; reports in `qa-results/lighthouse`. Targets are warnings: performance >= 90, accessibility >= 95, best practices >= 90, LCP <= 2.5s, CLS <= 0.1, TBT <= 200ms. TBT is a lab diagnostic, not field INP. Field Core Web Vitals need real user data. The staging build intentionally uses noindex, so SEO scores may reflect that. Run real production SEO checks after launch approval.

## 6. GitHub Actions

`.github/workflows/quality.yml` runs on PRs, pushes to main, and manual dispatch. It installs the root lockfile, lints, typechecks, runs unit tests, builds, audits production dependencies, installs isolated QA tooling, runs browser checks and then Lighthouse. Reports are uploaded privately as workflow artifacts for seven days. No production DB/email credentials are supplied. Configure the GitHub repository's branch protection to require this check before merging; configure Vercel to deploy only approved main commits. This workflow does not automatically deploy or write to a database.

## 7. Release gate

- [ ] Owner approval for brand, offerings, testimonials, insurance, learner ages/consent, courses, funding terms, contact details and canonical domain.
- [ ] Supabase staging migration 001 tested; actual synthetic quote, learner, partner and contact stored and reviewed; exercise duplicate retries and outages. Confirm retention/deletion and staff access; obtain provider/region approval. Optional migration 002 only if approved.
- [ ] Run full lint, typecheck, npm test, production build, dependency audit and CI browser suite. Review all screenshots and accessibility findings. Run Lighthouse and address regressions.
- [ ] Test real mobile browsers and keyboard/screen readers. Test guardian consent process and review security/CSP before launch.
- [ ] Confirm notification workflow. xneelo DNS records and Resend verification remain pending; use approved test mode or an explicit staff review process until complete. No existing MX/SPF changes.
- [ ] Confirm preview noindex/protection and correct final domain. Enable production indexing only when ready. Submit production sitemap in Search Console, check local business profiles and monitor crawl errors.
- [ ] Confirm staff can access the restricted enquiry database and manually follow up on failed/unconfigured notifications. No automatic retry worker or CRM is supplied.
- [ ] Deploy only after approvals and successful checks, keep a rollback plan to Phase 3 code (do not roll back database records blindly).

## Actual verification in the delivery environment

21 selected dependency-free Node regression tests passed (18 prior + 3 new). All 69 TypeScript/TSX files passed syntax-only transpilation; QA JavaScript passed node syntax checks; the indexing, origin, analytics parser and client modules passed a standalone strict TypeScript check. Root `npm ci --offline` failed because Zod 3.25.76 was not cached. A registry connectivity check did not return a response, so full dependency installation, validation tests requiring Zod, full typecheck, ESLint, npm audit, Next production build, Playwright/axe, Lighthouse, CI execution and live database checks were not completed. No runtime performance or accessibility score has been measured. The source is delivered for local verification; it is not certified production-ready.
