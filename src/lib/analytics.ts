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

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function trackEvent<K extends AnalyticsEventName>(
  name: K,
  properties: AnalyticsEventMap[K]
): void {
  if (typeof window === "undefined") return;

  const payload = {
    event: name,
    timestamp: new Date().toISOString(),
    ...properties,
  };

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);

  if (process.env.NODE_ENV !== "production") {
    console.info(
      `%c[OSBD Analytics] %c${name}`,
      "color: #FE5000; font-weight: 700;",
      "color: #006747; font-weight: 600;",
      properties
    );
  }
}
