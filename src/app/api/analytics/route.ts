import { createHmac } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { parseInteraction } from "@/lib/analytics-events";
import { isSameOriginRequest } from "@/lib/request-origin";
import { readSubmissionBody } from "@/lib/submission-http";
import { createSubmissionStore, rateLimitBucket } from "@/lib/submissions/store";

export const runtime = "nodejs";
export const maxDuration = 15;

export async function POST(request: NextRequest) {
  if (process.env.NEXT_PUBLIC_ANALYTICS_ENABLED !== "true") return new NextResponse(null, { status: 404 });
  if (!isSameOriginRequest(request, true)) return new NextResponse(null, { status: 403 });
  if (request.headers.get("sec-gpc") === "1" || request.headers.get("dnt") === "1") return new NextResponse(null, { status: 204 });
  let event;
  try { event = parseInteraction(await readSubmissionBody(request)); }
  catch { return new NextResponse(null, { status: 400 }); }
  if (!event) return new NextResponse(null, { status: 400 });
  const { SUPABASE_URL: url, SUPABASE_SECRET_KEY: key, SUBMISSION_RATE_LIMIT_SECRET: secret } = process.env;
  if (!url || !key || !secret) return new NextResponse(null, { status: 503 });
  try {
    const store = createSubmissionStore(url, key);
    // Separate rate buckets so analytics can never consume the submission allowance.
    const bucket = createHmac("sha256", secret).update("analytics:" + rateLimitBucket(request.headers, secret, process.env.VERCEL === "1")).digest("hex");
    if (!(await store.takeRateLimit(bucket))) return new NextResponse(null, { status: 429 });
    const res = await fetch(new URL("/rest/v1/rpc/old_school_count_interaction", url), {
      method: "POST", headers: { apikey: key, "Content-Type": "application/json" },
      body: JSON.stringify({ p_event: event }), cache: "no-store", redirect: "error", signal: AbortSignal.timeout(6000),
    });
    return new NextResponse(null, { status: res.ok ? 204 : 503 });
  } catch { return new NextResponse(null, { status: 503 }); }
}
