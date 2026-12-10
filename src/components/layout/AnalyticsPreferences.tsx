"use client";
import { useEffect, useState } from "react";
import { ANALYTICS_PREFERENCE } from "@/lib/analytics-events";

export function AnalyticsPreferences() {
  const [preference, setPreference] = useState("not chosen");
  const [privacySignal, setPrivacySignal] = useState(false);
  useEffect(() => {
    setPrivacySignal(navigator.doNotTrack === "1" || Boolean((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl));
    try { setPreference(localStorage.getItem(ANALYTICS_PREFERENCE) ?? "not chosen"); } catch { setPreference("unavailable"); }
  }, []);
  if (process.env.NEXT_PUBLIC_ANALYTICS_ENABLED !== "true") return null;
  function choose(value: "allowed" | "declined") {
    try { localStorage.setItem(ANALYTICS_PREFERENCE, value); setPreference(value); }
    catch { setPreference("unavailable"); }
  }
  return (
    <section aria-label="Optional website analytics" className="mt-5 rounded-xl border border-white/20 p-3 text-xs text-white">
      <p className="font-semibold">Optional website analytics</p>
      <p className="mt-1">Allow aggregate interaction counts to help improve the website. No enquiry details are included. Off unless you allow it.</p>
      <div className="mt-2 flex flex-wrap gap-2">
        <button type="button" disabled={privacySignal} aria-pressed={preference === "allowed" && !privacySignal} onClick={() => choose("allowed")} className="min-h-11 rounded-lg border border-white/50 px-3 disabled:opacity-50">Allow analytics</button>
        <button type="button" aria-pressed={preference === "declined"} onClick={() => choose("declined")} className="min-h-11 rounded-lg border border-white/50 px-3">Decline analytics</button>
      </div>
      <p aria-live="polite" className="mt-2">{privacySignal ? "Analytics off — browser privacy preference detected." : `Preference: ${preference}.`}</p>
    </section>
  );
}
