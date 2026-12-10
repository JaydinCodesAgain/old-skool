"use client";

import { useRef } from "react";
import { submissionSchema } from "@/lib/validation";

type Result = { ok: boolean; id?: string; error?: string; duplicate?: boolean };

// Retain the same key for a retry of the same payload in this mounted form.
// Never persist personal information in localStorage or sessionStorage.
export function useSubmissionClient() {
  const last = useRef<{ body: string; key: string } | null>(null);
  return async (payload: Record<string, unknown>): Promise<Result> => {
    const parsed = submissionSchema.safeParse(payload);
    if (!parsed.success) {
      return { ok: false, error: parsed.error.issues[0]?.message || "Please check your information." };
    }
    const body = JSON.stringify(parsed.data);
    try {
      if (last.current?.body !== body) last.current = { body, key: crypto.randomUUID() };
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": last.current.key },
        body,
        signal: AbortSignal.timeout(40_000),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok || typeof json.id !== "string") {
        return { ok: false, error: typeof json.error === "string" ? json.error : "Could not submit your request. Please try WhatsApp or call us." };
      }
      last.current = null;
      return { ok: true, id: json.id, duplicate: json.duplicate === true };
    } catch {
      return { ok: false, error: "We could not confirm receipt. Retry with the same information or contact us via WhatsApp." };
    }
  };
}
