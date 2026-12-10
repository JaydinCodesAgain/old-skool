import { z } from "zod";

export const LEARNER_TRACK_OPTIONS = [
  "Business Dev & Work Readiness",
  "Agriculture & Maintenance (Old S Green)",
  "Logistics & Moving (HOP n Drop)",
  "Cleaning & Recycling Operations (GCWR)",
  "IT Basics & Digital Support",
] as const;


export const QUOTE_SERVICE_OPTIONS = [
  "Old S Green (Greenery & Home Maintenance)",
  "Hop & Drop (Logistics & Moves)",
  "Garage Cleaning (Old School GCWR)",
  "Waste Cleaning & Recycling (GCWR)",
] as const;
export const PARTNER_INTEREST_OPTIONS = [
  "Hire IT & Business Solutions / Flexible Funding",
  "Sponsor & Fund R.E.A.C.H. Learners (CSI / B-BBEE)",
  "Co-Deliver Empowerment Programmes (Ecosystem)",
] as const;
const dateField = z.string().trim().refine((value) => {
  if (value === "") return true;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + "T00:00:00Z");
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}, "Please enter a valid calendar date.").optional();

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
    trackOfInterest: z.string().trim().refine((v) => (LEARNER_TRACK_OPTIONS as readonly string[]).includes(v), "Please select a training track."),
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

const serviceQuoteFields = z.object({
  type: z.literal("quote").default("quote"),
  fullName: z.string().trim().min(2, "Please enter your name.").max(120),
  phone: contactPhoneSchema,
  email: z
    .string()
    .trim()
    .max(254)
    .email("Enter a valid email address.")
    .optional()
    .or(z.literal("")),
  pillar: z.string().trim().refine((v) => (QUOTE_SERVICE_OPTIONS as readonly string[]).includes(v), "Please select a service."),
  propertyType: z
    .enum(["Residential Home", "Commercial / Office", "Estate / Complex"])
    .optional(),
  suburb: z.string().trim().min(2, "Please enter your suburb / area in Cape Town.").max(100),
  preferredDate: dateField,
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
});

export const serviceQuoteSchema = serviceQuoteFields.superRefine((data, ctx) => {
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
  email: z.string().trim().max(254).email("Enter a valid business email address."),
  interestArea: z.enum(PARTNER_INTEREST_OPTIONS),
  preferredCallDate: dateField,
  notes: z.string().trim().min(10, "Please tell us briefly how we can help.").max(2000),
  popiaConsent: z.literal(true, {
    errorMap: () => ({
      message: "Please accept the privacy notice to submit your enquiry.",
    }),
  }),
  website: z.string().max(0).optional(), // Honeypot
});

// Form aliases use the exact same validators as the API, keeping field names and UI stable.
export const quoteFormSchema = z.object({
  subsidiary: serviceQuoteFields.shape.pillar,
  location: serviceQuoteFields.shape.suburb,
  propertyType: serviceQuoteFields.shape.propertyType.unwrap(),
  preferredDate: serviceQuoteFields.shape.preferredDate,
  scope: serviceQuoteFields.shape.notes,
  contactName: serviceQuoteFields.shape.fullName,
  contactPhone: serviceQuoteFields.shape.phone,
  contactEmail: serviceQuoteFields.shape.email,
  popiaConsent: serviceQuoteFields.shape.popiaConsent,
  website: serviceQuoteFields.shape.website,
});
export type LocalQuoteFormData = z.infer<typeof quoteFormSchema>;

export const partnerFormSchema = z.object({
  organisationName: partnerEnquirySchema.shape.companyName,
  contactPerson: partnerEnquirySchema.shape.fullName,
  role: partnerEnquirySchema.shape.role.unwrap(),
  contactEmail: partnerEnquirySchema.shape.email,
  contactPhone: partnerEnquirySchema.shape.phone,
  partnershipModel: partnerEnquirySchema.shape.interestArea,
  brief: partnerEnquirySchema.shape.notes,
  preferredCallDate: partnerEnquirySchema.shape.preferredCallDate,
  popiaConsent: partnerEnquirySchema.shape.popiaConsent,
  website: partnerEnquirySchema.shape.website,
});
export type LocalPartnerFormData = z.infer<typeof partnerFormSchema>;

export const generalContactSchema = z.object({
  type: z.literal("contact"),
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  company: z.string().trim().max(140).optional().or(z.literal("")),
  email: z.string().trim().max(254).email("Enter a valid email address."),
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
