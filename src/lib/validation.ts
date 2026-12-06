import { z } from "zod";

export const learnerApplicationSchema = z
  .object({
    type: z.literal("learner"),
    fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
    phone: z
      .string()
      .trim()
      .min(9, "Enter a valid South African phone or WhatsApp number.")
      .max(25),
    localArea: z.string().trim().min(2, "Please enter your suburb or local area.").max(100),
    gradePassed: z.enum([
      "Std 8 / Grade 10",
      "Grade 11",
      "Matric / Grade 12",
      "Post-School",
    ]),
    trackOfInterest: z.string().trim().min(1, "Please select a training track.").max(120),
    isUnder18: z.boolean(),
    guardianName: z.string().trim().max(120).optional(),
    guardianPhone: z.string().trim().max(25).optional(),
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
      if (!data.guardianPhone || data.guardianPhone.trim().length < 9) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["guardianPhone"],
          message: "Parent or guardian contact number is required for applicants under 18.",
        });
      }
    }
  });

export const serviceQuoteSchema = z.object({
  type: z.literal("quote").default("quote"),
  fullName: z.string().trim().min(2, "Please enter your name.").max(120),
  phone: z
    .string()
    .trim()
    .min(9, "Enter a valid phone or WhatsApp number.")
    .max(25),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .optional()
    .or(z.literal("")),
  pillar: z.string().trim().min(1, "Please select a service.").max(120),
  suburb: z.string().trim().min(2, "Please enter your suburb / area in Cape Town.").max(100),
  preferredDate: z.string().trim().max(40).optional().or(z.literal("")),
  notes: z
    .string()
    .trim()
    .min(8, "Please briefly describe the job or property scope.")
    .max(2000),
  photoName: z.string().trim().max(160).optional(),
  photoSize: z.number().max(5 * 1024 * 1024, "Photo must be under 5MB.").optional(),
  popiaConsent: z.literal(true, {
    errorMap: () => ({
      message: "Please accept the privacy notice to submit your quote request.",
    }),
  }),
  website: z.string().max(0).optional(), // Honeypot
});

export const partnerEnquirySchema = z.object({
  type: z.literal("partner").default("partner"),
  fullName: z.string().trim().min(2, "Please enter your name.").max(120),
  companyName: z.string().trim().min(2, "Please enter your business or organisation name.").max(140),
  phone: z.string().trim().min(9, "Enter a valid contact number.").max(25),
  email: z.string().trim().email("Enter a valid business email address."),
  interestArea: z.string().trim().min(1, "Please select an area of interest.").max(120),
  notes: z.string().trim().min(5, "Please tell us briefly how we can help.").max(2000),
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
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(9, "Enter a valid South African phone or WhatsApp number.")
    .max(25),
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
