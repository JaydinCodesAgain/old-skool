import type { z } from "zod";
import type { submissionSchema } from "@/lib/validation";
import { SITE_CONFIG } from "@/data/site-config";
import { postSubmission } from "@/lib/submission-http";

type SubmissionPayload = z.infer<typeof submissionSchema>;

function formatEmailText(referenceId: string, data: SubmissionPayload): string {
  const header = [
    `Reference: ${referenceId}`,
    `Submission Type: ${data.type.toUpperCase()}`,
    `Received: ${new Date().toISOString()}`,
    "----------------------------------------",
  ];

  if (data.type === "quote") {
    return [
      ...header,
      `Service Division: ${data.pillar}`,
      `Customer Name: ${data.fullName}`,
      `Phone / WhatsApp: ${data.phone}`,
      `Email: ${data.email || "Not provided"}`,
      `Suburb / Area: ${data.suburb}`,
      `Property Type: ${data.propertyType || "Not specified"}`,
      `Preferred Date: ${data.preferredDate || "Flexible"}`,
      `Selected Services: ${data.selectedServices.join(", ") || "Not specified"}`,
      "",
      "Scope of Work:",
      data.notes,
    ].join("\n");
  }

  if (data.type === "learner") {
    return [
      ...header,
      `Applicant Name: ${data.fullName}`,
      `Phone / WhatsApp: ${data.phone}`,
      `Local Area / Suburb: ${data.localArea}`,
      `Highest Grade Passed: ${data.gradePassed}`,
      `Track of Interest: ${data.trackOfInterest}`,
      `Under 18 Applicant: ${data.isUnder18 ? "YES — Guardian verification required before enrolment" : "No"}`,
      ...(data.isUnder18
        ? [
            `Parent / Guardian Name: ${data.guardianName || ""}`,
            `Parent / Guardian Phone: ${data.guardianPhone || ""}`,
            `Guardian Consent Confirmed: ${data.guardianConsent ? "Yes" : "No"}`,
          ]
        : []),
    ].join("\n");
  }

  if (data.type === "partner") {
    return [
      ...header,
      `Organisation / Business: ${data.companyName}`,
      `Contact Person: ${data.fullName}${data.role ? ` (${data.role})` : ""}`,
      `Email: ${data.email}`,
      `Phone / WhatsApp: ${data.phone}`,
      `Engagement Model: ${data.interestArea}`,
      `Preferred Call Date: ${data.preferredCallDate || "Flexible"}`,
      "",
      "Brief / Goals:",
      data.notes,
    ].join("\n");
  }

  return [
    ...header,
    `Full Name: ${data.fullName}`,
    `Business / Organisation: ${data.company || "Not provided"}`,
    `Email: ${data.email}`,
    `Phone / WhatsApp: ${data.phone}`,
    `Enquiry Type: ${data.enquiryType}`,
    "",
    "Message:",
    data.message,
  ].join("\n");
}

function getReplyTo(data: SubmissionPayload): string | undefined {
  if ("email" in data && typeof data.email === "string" && data.email.trim().length > 0) {
    return data.email.trim();
  }
  return undefined;
}

export async function notifySubmission(referenceId: string, data: SubmissionPayload): Promise<{
  status: "accepted" | "failed" | "unconfigured";
  channel?: "email" | "webhook";
}> {
    // Optional Resend email delivery
    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.SUBMISSION_TO_EMAIL || SITE_CONFIG.contact.email;

    if (resendApiKey) {
      const subject =
        data.type === "quote"
          ? `[Quote Request ${referenceId}] ${data.pillar} — ${data.suburb}`
          : data.type === "learner"
            ? `[Academy Application ${referenceId}] ${data.fullName} (${data.trackOfInterest})`
            : data.type === "contact"
              ? `[Contact Enquiry ${referenceId}] ${data.enquiryType} — ${data.fullName}`
              : `[Partner / Funding Enquiry ${referenceId}] ${data.companyName}`;

      const replyTo = getReplyTo(data);

      const res = await postSubmission("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
          "Idempotency-Key": referenceId,
        },
        body: JSON.stringify({
          from:
            process.env.RESEND_FROM_EMAIL ||
            "Old School Website <onboarding@resend.dev>",
          to: [toEmail],
          ...(replyTo ? { reply_to: replyTo } : {}),
          subject,
          text: formatEmailText(referenceId, data),
        }),
      });

      if (!res.ok) {
        console.error("Resend delivery failed:", res.status, referenceId);
        return { status: "failed", channel: "email" };
      }

      return { status: "accepted", channel: "email" };
    }

    // Optional generic webhook delivery
    const webhookUrl = process.env.SUBMISSION_WEBHOOK_URL;
    if (webhookUrl) {
      if (new URL(webhookUrl).protocol !== "https:") return { status: "failed", channel: "webhook" };
      const res = await postSubmission(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": referenceId, ...(process.env.SUBMISSION_WEBHOOK_TOKEN ? { Authorization: `Bearer ${process.env.SUBMISSION_WEBHOOK_TOKEN}` } : {}) },
        body: JSON.stringify({
          referenceId,
          receivedAt: new Date().toISOString(),
          ...data,
        }),
      });

      if (!res.ok) {
        console.error("Webhook delivery failed:", res.status, referenceId);
        return { status: "failed", channel: "webhook" };
      }

      return { status: "accepted", channel: "webhook" };
    }

    return { status: "unconfigured" };
}
