import { NextRequest, NextResponse } from "next/server";
import { submissionSchema } from "@/lib/validation";
import { SITE_CONFIG } from "@/data/site-config";
import type { z } from "zod";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 10;
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return req.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }

  entry.count += 1;
  return false;
}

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
      `Supporting Photo Reference: ${data.photoName ? `${data.photoName} (${Math.round((data.photoSize || 0) / 1024)} KB)` : "None attached"}`,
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

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many submissions from this address. Please wait a few minutes or contact us via WhatsApp.",
        },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }

    // Honeypot check: silently accept to avoid tipping off bots
    if (typeof body.website === "string" && body.website.trim().length > 0) {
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

    const data = parsed.data;
    const referenceId = `OS-${Date.now().toString(36).toUpperCase()}`;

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

      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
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
        console.error("Resend delivery failed:", await res.text());
        return NextResponse.json(
          {
            ok: false,
            error:
              "We could not deliver your request right now. Please try WhatsApp or call us directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        id: referenceId,
        delivery: "email",
      });
    }

    // Optional generic webhook delivery
    const webhookUrl = process.env.SUBMISSION_WEBHOOK_URL;
    if (webhookUrl) {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceId,
          receivedAt: new Date().toISOString(),
          ...data,
        }),
      });

      if (!res.ok) {
        console.error("Webhook delivery failed:", res.status);
        return NextResponse.json(
          {
            ok: false,
            error:
              "We could not deliver your request right now. Please try WhatsApp or call us directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        id: referenceId,
        delivery: "webhook",
      });
    }

    // Fallback when neither RESEND_API_KEY nor SUBMISSION_WEBHOOK_URL is configured
    console.info(`[Submission ${referenceId}]`, {
      type: data.type,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      ok: true,
      id: referenceId,
      delivery: "logged",
    });
  } catch (error) {
    console.error("Submission handler error:", error);
    return NextResponse.json(
      { ok: false, error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
