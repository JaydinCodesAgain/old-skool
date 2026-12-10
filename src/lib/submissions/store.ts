import { createHmac } from "node:crypto";
import { isIP } from "node:net";

export type NotificationStatus = "pending" | "accepted" | "failed" | "unconfigured";
export type NotificationChannel = "email" | "webhook";
export type AcceptedSubmission = { reference_id: string; created: boolean };
export interface SubmissionStore {
  takeRateLimit(bucket: string): Promise<boolean>;
  accept(requestId: string, referenceId: string, payload: Record<string, unknown>): Promise<AcceptedSubmission | null>;
  updateNotification(referenceId: string, status: NotificationStatus, channel?: NotificationChannel): Promise<void>;
}

export function rateLimitBucket(headers: Headers, secret: string, onVercel: boolean): string {
  if (secret.length < 32) throw new Error("Rate limit secret must contain at least 32 characters");
  // Only trust the platform-injected header on Vercel; elsewhere use a shared bucket.
  const candidate = onVercel ? headers.get("x-vercel-forwarded-for")?.trim() : undefined;
  const ip = candidate && isIP(candidate) ? candidate.toLowerCase() : "unknown";
  return createHmac("sha256", secret).update(ip).digest("hex");
}

export function createSubmissionStore(url: string, key: string, fetcher: typeof fetch = fetch): SubmissionStore {
  const base = new URL(url);
  if (base.protocol !== "https:" || base.username || base.password || base.pathname !== "/" || base.search || base.hash) {
    throw new Error("Invalid Supabase project URL");
  }
  if (!key.startsWith("sb_secret_")) throw new Error("A server-only Supabase secret key is required");
  async function call(path: string, method: string, body: unknown, prefer?: string): Promise<Response> {
    const response = await fetcher(new URL(`/rest/v1/${path}`, base), {
      method,
      headers: { apikey: key, "Content-Type": "application/json", ...(prefer ? { Prefer: prefer } : {}) },
      body: JSON.stringify(body),
      cache: "no-store", redirect: "error", signal: AbortSignal.timeout(6000),
    });
    if (!response.ok) throw new Error(`Submission store returned HTTP ${response.status}`);
    return response;
  }
  return {
    async takeRateLimit(bucket) {
      const result: unknown = await (await call("rpc/old_school_take_rate_limit", "POST", { p_bucket: bucket })).json();
      if (typeof result !== "boolean") throw new Error("Invalid rate limit response");
      return result;
    },
    async accept(requestId, referenceId, payload) {
      const result: unknown = await (await call("rpc/old_school_accept_submission", "POST", {
        p_request_id: requestId, p_reference_id: referenceId, p_payload: payload,
      })).json();
      if (!Array.isArray(result)) throw new Error("Invalid storage response");
      if (result.length === 0) return null;
      const row = result[0];
      if (result.length !== 1 || typeof row?.reference_id !== "string" || typeof row.created !== "boolean") throw new Error("Invalid storage response");
      return { reference_id: row.reference_id, created: row.created };
    },
    async updateNotification(referenceId, status, channel) {
      await call(`old_school_submissions?reference_id=eq.${encodeURIComponent(referenceId)}`, "PATCH", {
        notification_status: status, notification_channel: channel ?? null, notification_updated_at: new Date().toISOString(),
      }, "return=minimal");
    },
  };
}
