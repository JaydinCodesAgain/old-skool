import { NextRequest, NextResponse } from "next/server";
import { isSameOriginRequest } from "@/lib/request-origin";
import { submissionSchema } from "@/lib/validation";
import { createSubmissionReference, readSubmissionBody, SubmissionBodyError } from "@/lib/submission-http";

import { createSubmissionStore, rateLimitBucket } from "@/lib/submissions/store";
import { processSubmission } from "@/lib/submissions/process";
import { randomUUID } from "node:crypto";
import { notifySubmission } from "@/lib/submissions/notification";

export const runtime = "nodejs";
export const maxDuration = 45;

export async function POST(req: NextRequest) {
  try {
    if (!isSameOriginRequest(req)) {
      return NextResponse.json({ ok: false, error: "Request origin not allowed." }, { status: 403 });
    }
    const body = await readSubmissionBody(req);
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { ok: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }

    // Honeypot check: silently accept to avoid tipping off bots
    if ("website" in body && typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, id: "filtered" }, { status: 200 });
    }

    const parsed = submissionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please check the highlighted fields and try again.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SECRET_KEY;
    const secret = process.env.SUBMISSION_RATE_LIMIT_SECRET;
    if (!url || !key || !secret) {
      return NextResponse.json({ ok: false, error: "Online submissions are temporarily unavailable. Please contact us via WhatsApp or phone." }, { status: 503 });
    }
    const store = createSubmissionStore(url, key);
    const bucket = rateLimitBucket(req.headers, secret, process.env.VERCEL === "1");
    if (!(await store.takeRateLimit(bucket))) {
      return NextResponse.json({ ok: false, error: "Too many submissions. Please wait a few minutes or contact us via WhatsApp." }, { status: 429, headers: { "Retry-After": "600" } });
    }

    const data = parsed.data;
    const suppliedId = req.headers.get("Idempotency-Key");
    if (suppliedId && !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(suppliedId)) {
      return NextResponse.json({ ok: false, error: "Invalid submission request ID." }, { status: 400 });
    }
    const requestId = suppliedId || randomUUID();
    // Do not retain the honeypot field or stale guardian details from adult applicants.
    const payload = { ...data };
    delete payload.website;
    if (payload.type === "learner" && !payload.isUnder18) {
      delete payload.guardianName;
      delete payload.guardianPhone;
      delete payload.guardianConsent;
    }
    const result = await processSubmission({
      store, requestId, referenceId: createSubmissionReference(), payload,
      notify: (id) => notifySubmission(id, payload),
      onNotificationProblem: (id) => console.error("Submission requires staff notification review:", id),
    });
    if (!result) return NextResponse.json({ ok: false, error: "The request ID was already used for different information. Please contact us via WhatsApp." }, { status: 409 });
    return NextResponse.json({ ok: true, id: result.referenceId, delivery: "stored", duplicate: result.duplicate }, { status: result.duplicate ? 200 : 201 });
  } catch (error) {
    if (error instanceof SubmissionBodyError) {
      return NextResponse.json({ ok: false, error: error.message }, { status: error.status });
    }
    console.error("Submission handler failed.", error instanceof Error ? error.name : "UnknownError");
    return NextResponse.json({ ok: false, error: "We could not confirm your submission. Please retry with the same information or contact us via WhatsApp." }, { status: 503 });
  }
}
