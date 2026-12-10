import { ANALYTICS_PREFERENCE, isInteractionEvent } from "./analytics-events";

export interface AnalyticsEventMap {
  pathway_card_click: {
    destination: string;
    sourcePage: string;
  };
  subsidiary_click: {
    subsidiaryName: string;
    sourceSection: string;
  };
  course_platform_entry: {
    sourcePage: string;
    trackFilter: string;
  };
  whatsapp_cta_click: {
    sourcePage: string;
  };
  lp1_learner_application_submit: {
    gradePassed: string;
    trackOfInterest: string;
  };
  lp2_service_quote_submit: {
    subsidiary: string;
    location: string;
  };
  lp3_partner_funding_submit: {
    partnershipModel: string;
  };
  general_enquiry_submit: {
    enquiryType: string;
  };
}

export type AnalyticsEventName = keyof AnalyticsEventMap;

/** Only an allowlisted interaction name is transmitted, never the supplied properties.
 * Genuine conversions are counted from stored submissions in the database. */
export function trackEvent<K extends AnalyticsEventName>(
  name: K,
  _properties: AnalyticsEventMap[K]
): void {
  void _properties;
  if (typeof window === "undefined" || process.env.NEXT_PUBLIC_ANALYTICS_ENABLED !== "true" || !isInteractionEvent(name)) return;
  // Respect privacy choices and storage restrictions; tracking is off by default.
  try {
    if (localStorage.getItem(ANALYTICS_PREFERENCE) !== "allowed") return;
    if (navigator.doNotTrack === "1" || (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl) return;
    // Only the origin may appear as referrer; never forward page paths, free-text fields, IDs, or event properties.
    void fetch("/api/analytics", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event: name }), keepalive: true, referrerPolicy: "origin",
      credentials: "omit", cache: "no-store",
    }).catch(() => undefined);
  } catch { /* privacy settings may block localStorage */ }
}
