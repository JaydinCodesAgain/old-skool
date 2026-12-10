import { z } from "zod";

export const LEARNER_TRACK_OPTIONS = [
  "Business Dev & Work Readiness",
  "Agriculture & Maintenance (Old S Green)",
  "Logistics & Moving (HOP n Drop)",
  "Cleaning & Recycling Operations (GCWR)",
  "IT Basics & Digital Support",
] as const;

export const contactPhoneSchema = z.string().trim().max(25).refine((value) => {
  if (!/^\+?[0-9 ()-]+$/.test(value)) return false;
  const compact = value.replace(/[ ()-]/g, "");
  return /^(?:0[1-9]\d{8}|(?:\+27|27|0027)[1-9]\d{8})$/.test(compact);
}, "Enter a valid South African phone or WhatsApp number.");

export const learnerApplicationSchema = z
  .object({
    type: z.literal("learner"),
    fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
    phone: contactPhoneSchema,
    localArea: z.string().trim().min(2, "Please enter your suburb or local area.").max(100),
    gradePassed: z.enum([
      "Grade 10",
      "Grade 11",
      "Matric / Grade 12",
      "Post-School",
    ]),
    trackOfInterest: z.string().trim().min(1, "Please select a training track.").max(120),
    isUnder18: z.boolean(),
    guardianName: z.string().trim().max(120).optional(),
    guardianPhone: z.string().trim().max(25).optional(),
    guardianConsent: z.boolean().optional(),
    popiaConsent: z.literal(true, {
      errorMap: () => ({
        message: "Please confirm you have read and accept the POPIA privacy notice.",
      }),
    }),
    website: z.string().max(0).optional(), // Honeypot
  })
  .superRefine((data, ctx) => {
    if (data.isUnder18) {
      if (!data.guardianName || data.guardianName.trim().length < 2) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["guardianName"],
          message: "Parent or guardian full name is required for applicants under 18.",
        });
      }
      if (!contactPhoneSchema.safeParse(data.guardianPhone).success) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["guardianPhone"],
          message: "Parent or guardian contact number is required for applicants under 18.",
        });
      }
      if (data.guardianConsent !== true) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["guardianConsent"],
          message:
            "Parent or guardian awareness and consent confirmation is required for applicants under 18.",
        });
      }
    }
  });

export const serviceQuoteSchema = z.object({
  type: z.literal("quote").default("quote"),
  fullName: z.string().trim().min(2, "Please enter your name.").max(120),
  phone: contactPhoneSchema,
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .optional()
    .or(z.literal("")),
  pillar: z.string().trim().min(1, "Please select a service.").max(120),
  propertyType: z
    .enum(["Residential Home", "Commercial / Office", "Estate / Complex"])
    .optional(),
  suburb: z.string().trim().min(2, "Please enter your suburb / area in Cape Town.").max(100),
  preferredDate: z.string().trim().max(40).optional().or(z.literal("")),
  notes: z
    .string()
    .trim()
    .max(2000),
  selectedServices: z.array(z.string().trim().min(1).max(200)).max(40).default([]),
  popiaConsent: z.literal(true, {
    errorMap: () => ({
      message: "Please accept the privacy notice to submit your quote request.",
    }),
  }),
  website: z.string().max(0).optional(), // Honeypot
}).superRefine((data, ctx) => {
  if (!data.selectedServices.length && data.notes.length < 8) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["notes"], message: "Select a service or briefly describe the job." });
  }
});

export const partnerEnquirySchema = z.object({
  type: z.literal("partner").default("partner"),
  fullName: z.string().trim().min(2, "Please enter your name.").max(120),
  role: z.string().trim().min(2, "Please share your role or title.").max(100).optional(),
  companyName: z
    .string()
    .trim()
    .min(2, "Please enter your business or organisation name.")
    .max(140),
  phone: contactPhoneSchema,
  email: z.string().trim().email("Enter a valid business email address."),
  interestArea: z.string().trim().min(1, "Please select an area of interest.").max(120),
  preferredCallDate: z.string().trim().max(40).optional().or(z.literal("")),
  notes: z.string().trim().min(10, "Please tell us briefly how we can help.").max(2000),
  popiaConsent: z.literal(true, {
    errorMap: () => ({
      message: "Please accept the privacy notice to submit your enquiry.",
    }),
  }),
  website: z.string().max(0).optional(), // Honeypot
});

export const generalContactSchema = z.object({
  type: z.literal("contact"),
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  company: z.string().trim().max(140).optional().or(z.literal("")),
  email: z.string().trim().email("Enter a valid email address."),
  phone: contactPhoneSchema,
  enquiryType: z.enum([
    "General Business Enquiry",
    "Subsidiary Service Quote (Old S Green / HOP n Drop / GCWR)",
    "Business Dev Academy & R.E.A.C.H.",
    "IT Solutions & SME Funding",
    "Corporate Partnership / CSI Sponsorship",
  ]),
  message: z
    .string()
    .trim()
    .min(10, "Please share a short message so our team can assist you properly.")
    .max(2500),
  popiaConsent: z.literal(true, {
    errorMap: () => ({
      message: "Please accept the privacy notice before sending your message.",
    }),
  }),
  website: z.string().max(0).optional(), // Honeypot
});

export const submissionSchema = z.union([
  learnerApplicationSchema,
  serviceQuoteSchema,
  partnerEnquirySchema,
  generalContactSchema,
]);

export type LearnerFormData = z.infer<typeof learnerApplicationSchema>;
export type QuoteFormData = z.infer<typeof serviceQuoteSchema>;
export type PartnerFormData = z.infer<typeof partnerEnquirySchema>;
export type GeneralContactFormData = z.infer<typeof generalContactSchema>;

export function resolveSubsidiaryPillar(
  raw?: string | string[] | null
): "greenery" | "hopndrop" | "garage" | "waste" {
  const normalized = (Array.isArray(raw) ? raw[0] ?? "" : raw ?? "").trim().toLowerCase();
  if (
    normalized === "hopndrop" ||
    normalized === "hop-n-drop" ||
    normalized === "logistics"
  ) {
    return "hopndrop";
  }
  if (
    normalized === "garage" ||
    normalized === "gcwr" ||
    normalized === "garage-cleaning"
  ) {
    return "garage";
  }
  if (
    normalized === "waste" ||
    normalized === "waste-recycling" ||
    normalized === "recycling"
  ) {
    return "waste";
  }
  return "greenery";
}
