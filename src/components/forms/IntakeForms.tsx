"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "motion/react";
import {
  CheckCircle2,
  AlertCircle,
  Send,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { trackEvent } from "@/lib/analytics";
import { SITE_CONFIG } from "@/data/site-config";
import { SPRING_PHYSICS } from "@/components/motion/MotionPrimitives";
import { z } from "zod";
import {
  learnerApplicationSchema,
  generalContactSchema,
  type LearnerFormData,
  type GeneralContactFormData,
} from "@/lib/validation";

async function submitToApi(payload: Record<string, unknown>): Promise<{
  ok: boolean;
  id?: string;
  error?: string;
}> {
  try {
    const res = await fetch("/api/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json.ok) {
      return {
        ok: false,
        error:
          json.error ||
          "Could not submit your request right now. Please try WhatsApp or call us.",
      };
    }
    return { ok: true, id: json.id };
  } catch {
    return {
      ok: false,
      error: "Network error. Please check your connection or contact us via WhatsApp.",
    };
  }
}

const inputBase =
  "w-full min-h-11 rounded-sm border border-[#E2DDD5] bg-[#F8F5F0]/70 px-3.5 py-2.5 text-sm text-[#1C1E21] placeholder:text-[#4B5563]/65 transition-colors focus:border-[#FE5000] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FE5000]/20";

const labelBase = "block text-xs font-bold tracking-[0.08em] text-[#1C1E21] uppercase mb-1.5";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#DC4400]">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
      <span>{message}</span>
    </p>
  );
}

function SuccessPanel({
  title,
  message,
  onReset,
}: {
  title: string;
  message: string;
  onReset: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={SPRING_PHYSICS}
      className="rounded-2xl border border-[#006747]/30 bg-[#E6F2EE] p-6 text-center"
    >
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#006747] text-white shadow-lg shadow-[#006747]/30">
        <CheckCircle2 className="h-7 w-7" strokeWidth={1.75} />
      </div>
      <h3 className="mt-4 font-display text-2xl font-bold text-[#1C1E21]">
        {title}
      </h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#4B5563]">
        {message}
      </p>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <MagneticButton
          href={SITE_CONFIG.contact.whatsappHref}
          external
          variant="green"
          size="sm"
        >
          <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
          <span>Fast-Track on WhatsApp</span>
        </MagneticButton>
        <button
          type="button"
          onClick={onReset}
          className="rounded-xl px-4 py-2 text-xs font-semibold text-[#653819] underline underline-offset-4 hover:text-[#FE5000] cursor-pointer"
        >
          Submit another entry
        </button>
      </div>
    </motion.div>
  );
}

/* ============================================================================
   1. LEARNER APPLICATION FORM (LP1 / Contact)
   ============================================================================ */
export function LearnerApplicationForm({
  isGeneralContact = false,
  compact = false,
}: {
  isGeneralContact?: boolean;
  compact?: boolean;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState<string | undefined>();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<LearnerFormData>({
    resolver: zodResolver(learnerApplicationSchema),
    defaultValues: {
      type: "learner",
      gradePassed: "Std 8 / Grade 10",
      trackOfInterest: "Business Dev & Work Readiness",
      isUnder18: false,
      popiaConsent: undefined,
      website: "",
    },
  });

  const isUnder18 = watch("isUnder18");

  const onSubmit = async (data: LearnerFormData) => {
    setSubmitError(null);
    const result = await submitToApi({ ...data, type: "learner" });
    if (!result.ok) {
      setSubmitError(result.error || "Submission failed.");
      return;
    }
    trackEvent("lp1_learner_application_submit", {
      gradePassed: data.gradePassed,
      trackOfInterest: data.trackOfInterest,
    });
    if (isGeneralContact) {
      trackEvent("general_enquiry_submit", {
        enquiryType: "learner_application",
      });
    }
    setReferenceId(result.id);
    setSubmitted(true);
  };

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <SuccessPanel
          key="success"
          title="Application Received!"
          message="Thank you for stepping forward. Our R.E.A.C.H. recruitment coordinator will reach out via WhatsApp or phone within 24–48 business hours with upcoming intake dates."
          onReset={() => {
            reset();
            setSubmitted(false);
          }}
        />
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-4"
        >
          <div className="flex items-center gap-2 rounded-xl bg-[#FFF1EA] px-3.5 py-2 text-xs font-semibold text-[#FE5000]">
            <Sparkles className="h-4 w-4 shrink-0" strokeWidth={1.75} />
            <span>Open to local learners from Std 8 / Grade 10 upwards</span>
          </div>

          <div className={compact ? "space-y-3.5" : "grid grid-cols-1 gap-4 sm:grid-cols-2"}>
            <div>
              <label htmlFor="learner-name" className={labelBase}>
                Full Name *
              </label>
              <input
                id="learner-name"
                type="text"
                placeholder="e.g. Sipho Ndlovu"
                className={inputBase}
                {...register("fullName")}
              />
              <FieldError message={errors.fullName?.message} />
            </div>

            <div>
              <label htmlFor="learner-phone" className={labelBase}>
                Phone / WhatsApp Number *
              </label>
              <input
                id="learner-phone"
                type="tel"
                placeholder="e.g. 082 555 1234"
                className={inputBase}
                {...register("phone")}
              />
              <FieldError message={errors.phone?.message} />
            </div>
          </div>

          <div className={compact ? "space-y-3.5" : "grid grid-cols-1 gap-4 sm:grid-cols-2"}>
            <div>
              <label htmlFor="learner-area" className={labelBase}>
                Local Area / Suburb *
              </label>
              <input
                id="learner-area"
                type="text"
                placeholder="e.g. Mitchells Plain, Bellville, Athlone"
                className={inputBase}
                {...register("localArea")}
              />
              <FieldError message={errors.localArea?.message} />
            </div>

            <div>
              <label htmlFor="learner-grade" className={labelBase}>
                Highest Grade Passed *
              </label>
              <select
                id="learner-grade"
                className={inputBase}
                {...register("gradePassed")}
              >
                <option value="Std 8 / Grade 10">Std 8 / Grade 10</option>
                <option value="Grade 11">Grade 11</option>
                <option value="Matric / Grade 12">Matric / Grade 12</option>
                <option value="Post-School">Post-School / Certificate</option>
              </select>
              <FieldError message={errors.gradePassed?.message} />
            </div>
          </div>

          <div>
            <label htmlFor="learner-track" className={labelBase}>
              Track of Interest *
            </label>
            <select
              id="learner-track"
              className={inputBase}
              {...register("trackOfInterest")}
            >
              <option value="Business Dev & Work Readiness">
                Business Dev &amp; Work Readiness
              </option>
              <option value="Agriculture & Maintenance (Old S Green)">
                Agriculture &amp; Maintenance (Old S Green)
              </option>
              <option value="Logistics & Moving (HOP n Drop)">
                Logistics &amp; Moving (HOP n Drop)
              </option>
              <option value="Cleaning & Recycling Operations (GCWR)">
                Cleaning &amp; Recycling Operations (GCWR)
              </option>
              <option value="IT Basics & Digital Support">
                IT Basics &amp; Digital Support
              </option>
            </select>
            <FieldError message={errors.trackOfInterest?.message} />
          </div>

          {/* Under-18 parent/guardian consent */}
          <div className="rounded-xl border border-[#E2DDD5] bg-[#F8F5F0]/60 p-3.5 space-y-3">
            <label className="flex items-start gap-2.5 text-xs font-medium text-[#1C1E21] cursor-pointer">
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4 rounded border-[#E2DDD5] text-[#FE5000] focus:ring-[#FE5000]"
                {...register("isUnder18")}
              />
              <span>
                I am under 18 years old (parent or guardian details required for enrolment).
              </span>
            </label>

            {isUnder18 && (
              <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
                <div>
                  <label htmlFor="guardian-name" className={labelBase}>
                    Parent / Guardian Name *
                  </label>
                  <input
                    id="guardian-name"
                    type="text"
                    placeholder="Full name"
                    className={inputBase}
                    {...register("guardianName")}
                  />
                  <FieldError message={errors.guardianName?.message} />
                </div>
                <div>
                  <label htmlFor="guardian-phone" className={labelBase}>
                    Parent / Guardian Phone *
                  </label>
                  <input
                    id="guardian-phone"
                    type="tel"
                    placeholder="082 000 0000"
                    className={inputBase}
                    {...register("guardianPhone")}
                  />
                  <FieldError message={errors.guardianPhone?.message} />
                </div>
              </div>
            )}
          </div>

          {/* POPIA consent */}
          <div>
            <label className="flex items-start gap-2.5 text-xs text-[#4B5563] cursor-pointer">
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4 rounded border-[#E2DDD5] text-[#FE5000] focus:ring-[#FE5000]"
                {...register("popiaConsent")}
              />
              <span>
                I consent to Old School processing my application details in line with the{" "}
                <Link
                  href="/privacy"
                  className="font-semibold text-[#653819] underline underline-offset-2 hover:text-[#FE5000]"
                >
                  POPIA Privacy Notice
                </Link>
                . *
              </span>
            </label>
            <FieldError message={errors.popiaConsent?.message} />
          </div>

          {/* Honeypot */}
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
            {...register("website")}
          />

          {submitError && (
            <div
              role="alert"
              className="rounded-xl border border-[#DC4400]/30 bg-[#FFF1EA] px-3.5 py-2.5 text-xs font-medium text-[#DC4400]"
            >
              {submitError}
            </div>
          )}

          <MagneticButton
            type="submit"
            variant="primary"
            size="lg"
            disabled={isSubmitting}
            className="w-full"
          >
            <Send className="h-4 w-4" strokeWidth={1.75} />
            <span>{isSubmitting ? "Submitting..." : "Submit Learner Application"}</span>
          </MagneticButton>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

/* ============================================================================
   2. SERVICE QUOTE FORM (LP2 / Contact)
   ============================================================================ */
const quoteSchema = z.object({
  subsidiary: z.string().min(1, "Please pick a service pillar."),
  location: z.string().min(2, "Please provide your Cape Town suburb/area."),
  propertyType: z.enum(["Residential Home", "Commercial / Office", "Estate / Complex"]),
  preferredDate: z.string().optional(),
  scope: z.string().min(10, "Tell us a quick sentence about the job scope."),
  contactName: z.string().min(2, "Please enter your name."),
  contactPhone: z.string().min(9, "Please enter your phone or WhatsApp number."),
  popiaConsent: z.literal(true, {
    errorMap: () => ({
      message: "Please accept the privacy notice to submit your quote request.",
    }),
  }),
  website: z.string().max(0).optional(),
});

type LocalQuoteFormData = z.infer<typeof quoteSchema>;

export function ServiceQuoteForm({
  defaultSubsidiary = "Old S Green (Greenery & Home Maintenance)",
  isGeneralContact = false,
  sourcePage = "/subsidiaries",
  selectedServices = [],
  accentColor,
  lockSubsidiary = false,
}: {
  defaultSubsidiary?: string;
  isGeneralContact?: boolean;
  sourcePage?: string;
  selectedServices?: string[];
  accentColor?: string;
  lockSubsidiary?: boolean;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [photoFile, setPhotoFile] = useState<{ name: string; size: number } | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LocalQuoteFormData>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      subsidiary: defaultSubsidiary,
      propertyType: "Residential Home",
      preferredDate: "",
      scope:
        selectedServices.length > 0
          ? `Interested in: ${selectedServices.join(", ")}.`
          : "",
      popiaConsent: undefined,
      website: "",
    },
  });

  useEffect(() => {
    if (selectedServices.length > 0) {
      setValue("scope", `Interested in: ${selectedServices.join(", ")}.`, {
        shouldValidate: false,
      });
    }
  }, [selectedServices, setValue]);

  const watchedSubsidiary = watch("subsidiary");
  const watchedLocation = watch("location");
  const watchedScope = watch("scope");

  const whatsappPrefill = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    `Hi Charles, I'd like a quote for ${watchedSubsidiary}${
      watchedLocation ? ` in ${watchedLocation}` : ""
    }.${watchedScope ? ` Scope: ${watchedScope}` : ""}`
  )}`;

  const onSubmit = async (data: LocalQuoteFormData) => {
    setSubmitError(null);
    const result = await submitToApi({
      type: "quote",
      fullName: data.contactName,
      phone: data.contactPhone,
      pillar: data.subsidiary,
      suburb: data.location,
      preferredDate: data.preferredDate || "",
      notes: `[${data.propertyType}] ${data.scope}`,
      photoName: photoFile?.name,
      photoSize: photoFile?.size,
      popiaConsent: data.popiaConsent,
      website: data.website || "",
    });
    if (!result.ok) {
      setSubmitError(result.error || "Could not submit your quote request.");
      return;
    }
    trackEvent("lp2_service_quote_submit", {
      subsidiary: data.subsidiary,
      location: data.location,
    });
    if (isGeneralContact) {
      trackEvent("general_enquiry_submit", {
        enquiryType: "service_quote",
      });
    }
    setSubmitted(true);
  };

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <SuccessPanel
          key="success"
          title="Quote Request Logged!"
          message="Charles and our operations team have received your job details. We'll respond promptly with a clear, honest quote — and remember, every job powers R.E.A.C.H. youth training."
          onReset={() => {
            reset();
            setSubmitted(false);
          }}
        />
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-4"
        >
          {lockSubsidiary ? (
            <div>
              <input type="hidden" {...register("subsidiary")} />
              <div
                className="flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5"
                style={{
                  borderColor: accentColor ? `${accentColor}38` : "#E2DDD5",
                  backgroundColor: accentColor ? `${accentColor}10` : "#F8F5F0",
                }}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: accentColor ?? "#006747" }}
                  />
                  <div className="min-w-0">
                    <span className="block text-[10px] font-bold tracking-[0.14em] text-[#4B5563] uppercase">
                      Quoting For
                    </span>
                    <span className="block truncate text-sm font-bold text-[#1C1E21]">
                      {defaultSubsidiary}
                    </span>
                  </div>
                </div>
                <span
                  className="shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-[0.08em] text-white uppercase"
                  style={{ backgroundColor: accentColor ?? "#006747" }}
                >
                  Active
                </span>
              </div>
            </div>
          ) : (
            <div>
              <label htmlFor="quote-subsidiary" className={labelBase}>
                Subsidiary / Service Needed *
              </label>
              <select
                id="quote-subsidiary"
                className={inputBase}
                {...register("subsidiary")}
              >
                <option value="Old S Green (Greenery & Home Maintenance)">
                  Old S Green (Greenery &amp; Home Maintenance)
                </option>
                <option value="Hop & Drop (Logistics & Moves)">
                  Hop &amp; Drop (Delivery, Office &amp; Home Moves)
                </option>
                <option value="Garage Cleaning (Old School GCWR)">
                  Garage Cleaning &amp; Clear-Outs (GCWR)
                </option>
                <option value="Waste Cleaning & Recycling (GCWR)">
                  Waste, eWaste &amp; Site Clearing (GCWR)
                </option>
              </select>
              <FieldError message={errors.subsidiary?.message} />
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="quote-location" className={labelBase}>
                Location / Suburb *
              </label>
              <input
                id="quote-location"
                type="text"
                placeholder="e.g. Durbanville, Claremont, Century City"
                className={inputBase}
                {...register("location")}
              />
              <FieldError message={errors.location?.message} />
            </div>

            <div>
              <label htmlFor="quote-property" className={labelBase}>
                Property / Business Type *
              </label>
              <select
                id="quote-property"
                className={inputBase}
                {...register("propertyType")}
              >
                <option value="Residential Home">Residential Home</option>
                <option value="Commercial / Office">Commercial / Office</option>
                <option value="Estate / Complex">Estate / Complex</option>
              </select>
              <FieldError message={errors.propertyType?.message} />
            </div>
          </div>

          <div>
            <label htmlFor="quote-scope" className={labelBase}>
              Scope of Work *
            </label>
            <textarea
              id="quote-scope"
              rows={3}
              placeholder="Briefly describe what you need done (e.g. lawn & tree felling, 2-bedroom move, full garage clear-out)..."
              className={inputBase}
              {...register("scope")}
            />
            <FieldError message={errors.scope?.message} />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="quote-name" className={labelBase}>
                Your Name *
              </label>
              <input
                id="quote-name"
                type="text"
                placeholder="Full name"
                className={inputBase}
                {...register("contactName")}
              />
              <FieldError message={errors.contactName?.message} />
            </div>

            <div>
              <label htmlFor="quote-phone" className={labelBase}>
                Phone / WhatsApp *
              </label>
              <input
                id="quote-phone"
                type="tel"
                placeholder="082 555 1234"
                className={inputBase}
                {...register("contactPhone")}
              />
              <FieldError message={errors.contactPhone?.message} />
            </div>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="quote-date" className={labelBase}>
                Preferred Date (Optional)
              </label>
              <input
                id="quote-date"
                type="date"
                className={inputBase}
                {...register("preferredDate")}
              />
            </div>
            <div>
              <label htmlFor="quote-photo" className={labelBase}>
                Supporting Photo (Optional, max 5MB)
              </label>
              <input
                id="quote-photo"
                type="file"
                accept="image/*"
                className="w-full min-h-11 rounded-sm border border-[#E2DDD5] bg-[#F8F5F0]/70 px-3 py-2 text-xs text-[#4B5563] file:mr-3 file:rounded file:border-0 file:bg-[#1C1E21] file:px-2.5 file:py-1 file:text-xs file:font-semibold file:text-white"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  setPhotoError(null);
                  if (!file) {
                    setPhotoFile(null);
                    return;
                  }
                  if (!file.type.startsWith("image/")) {
                    setPhotoError("Please select an image file (JPG, PNG, WebP).");
                    setPhotoFile(null);
                    return;
                  }
                  if (file.size > 5 * 1024 * 1024) {
                    setPhotoError("Photo must be under 5MB.");
                    setPhotoFile(null);
                    return;
                  }
                  setPhotoFile({ name: file.name, size: file.size });
                }}
              />
              {photoError && <FieldError message={photoError} />}
            </div>
          </div>

          <div>
            <label className="flex items-start gap-2.5 text-xs text-[#4B5563] cursor-pointer">
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4 rounded border-[#E2DDD5] text-[#FE5000] focus:ring-[#FE5000]"
                {...register("popiaConsent")}
              />
              <span>
                I consent to Old School using these details to prepare my quote in line with the{" "}
                <Link
                  href="/privacy"
                  className="font-semibold text-[#653819] underline underline-offset-2 hover:text-[#FE5000]"
                >
                  POPIA Privacy Notice
                </Link>
                . *
              </span>
            </label>
            <FieldError message={errors.popiaConsent?.message} />
          </div>

          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
            {...register("website")}
          />

          {submitError && (
            <div
              role="alert"
              className="rounded-xl border border-[#DC4400]/30 bg-[#FFF1EA] px-3.5 py-2.5 text-xs font-medium text-[#DC4400]"
            >
              {submitError}
            </div>
          )}

            {accentColor ? (
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={isSubmitting ? undefined : { y: -2 }}
                whileTap={isSubmitting ? undefined : { scale: 0.97 }}
                transition={SPRING_PHYSICS}
                style={{ backgroundColor: accentColor }}
                className="btn-sheen inline-flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-bold text-white shadow-md transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
              >
                <Send className="h-4 w-4 shrink-0" strokeWidth={1.9} />
                <span>Get Free Quote</span>
              </motion.button>
            ) : (
              <MagneticButton
                type="submit"
                variant="primary"
                size="md"
                disabled={isSubmitting}
                className="flex-1 whitespace-nowrap"
              >
                <Send className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                <span>Get Free Quote</span>
              </MagneticButton>
            )}

            <MagneticButton
              href={whatsappPrefill}
              external
              variant="green"
              size="md"
              className={
                accentColor
                  ? "whitespace-nowrap rounded-full"
                  : "whitespace-nowrap"
              }
              onClick={() =>
                trackEvent("whatsapp_cta_click", {
                  sourcePage: `${sourcePage}#quote-form`,
                })
              }
            >
              <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.75} />
              <span>WhatsApp Quote</span>
            </MagneticButton>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

/* ============================================================================
   3. PARTNER / CORPORATE / FUNDING INTAKE FORM (LP3 / Contact)
   ============================================================================ */
const partnerSchema = z.object({
  organisationName: z.string().min(2, "Please enter your organisation or business name."),
  contactPerson: z.string().min(2, "Please enter your full name."),
  role: z.string().min(2, "Please share your role or title."),
  contactEmailOrPhone: z.string().min(5, "Please provide an email or phone number."),
  partnershipModel: z.enum([
    "Hire IT & Business Solutions / Flexible Funding",
    "Sponsor & Fund R.E.A.C.H. Learners (CSI / B-BBEE)",
    "Co-Deliver Empowerment Programmes (Ecosystem)",
  ]),
  brief: z.string().min(10, "Share a short note on your goals or funding needs."),
  preferredCallDate: z.string().optional(),
  popiaConsent: z.literal(true, {
    errorMap: () => ({
      message: "Please accept the privacy notice to submit your enquiry.",
    }),
  }),
  website: z.string().max(0).optional(),
});

type PartnerFormData = z.infer<typeof partnerSchema>;

export function PartnerFundingForm({
  defaultModel = "Hire IT & Business Solutions / Flexible Funding",
  isGeneralContact = false,
}: {
  defaultModel?: PartnerFormData["partnershipModel"];
  isGeneralContact?: boolean;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PartnerFormData>({
    resolver: zodResolver(partnerSchema),
    defaultValues: {
      partnershipModel: defaultModel,
      popiaConsent: undefined,
      website: "",
    },
  });

  const onSubmit = async (data: PartnerFormData) => {
    setSubmitError(null);
    const looksLikeEmail = data.contactEmailOrPhone.includes("@");
    const result = await submitToApi({
      type: "partner",
      fullName: `${data.contactPerson} (${data.role})`,
      companyName: data.organisationName,
      phone: looksLikeEmail ? "000000000" : data.contactEmailOrPhone,
      email: looksLikeEmail ? data.contactEmailOrPhone : SITE_CONFIG.contact.email,
      interestArea: data.partnershipModel,
      notes: `${data.brief}${data.preferredCallDate ? ` | Preferred call: ${data.preferredCallDate}` : ""} | Contact: ${data.contactEmailOrPhone}`,
      popiaConsent: data.popiaConsent,
      website: data.website || "",
    });
    if (!result.ok) {
      setSubmitError(result.error || "Could not submit your brief.");
      return;
    }
    trackEvent("lp3_partner_funding_submit", {
      partnershipModel: data.partnershipModel,
    });
    if (isGeneralContact) {
      trackEvent("general_enquiry_submit", {
        enquiryType: "partner_it_funding",
      });
    }
    setSubmitted(true);
  };

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <SuccessPanel
          key="success"
          title="Partnership Brief Received!"
          message="Thank you for connecting with Old School Business Development. Charles Carstens will review your brief personally and confirm your strategy call slot within 1 business day."
          onReset={() => {
            reset();
            setSubmitted(false);
          }}
        />
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-4"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="partner-org" className={labelBase}>
                Organisation / Business Name *
              </label>
              <input
                id="partner-org"
                type="text"
                placeholder="e.g. Horizon Logistics (Pty) Ltd"
                className={inputBase}
                {...register("organisationName")}
              />
              <FieldError message={errors.organisationName?.message} />
            </div>

            <div>
              <label htmlFor="partner-person" className={labelBase}>
                Contact Person *
              </label>
              <input
                id="partner-person"
                type="text"
                placeholder="Your full name"
                className={inputBase}
                {...register("contactPerson")}
              />
              <FieldError message={errors.contactPerson?.message} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="partner-role" className={labelBase}>
                Your Role / Title *
              </label>
              <input
                id="partner-role"
                type="text"
                placeholder="e.g. Founder, CSI Lead, Operations Director"
                className={inputBase}
                {...register("role")}
              />
              <FieldError message={errors.role?.message} />
            </div>

            <div>
              <label htmlFor="partner-contact" className={labelBase}>
                Email or Phone *
              </label>
              <input
                id="partner-contact"
                type="text"
                placeholder="name@company.co.za or 082..."
                className={inputBase}
                {...register("contactEmailOrPhone")}
              />
              <FieldError message={errors.contactEmailOrPhone?.message} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="partner-model" className={labelBase}>
                Engagement Model *
              </label>
              <select
                id="partner-model"
                className={inputBase}
                {...register("partnershipModel")}
              >
                <option value="Hire IT & Business Solutions / Flexible Funding">
                  Hire IT &amp; Business Solutions / Flexible Funding
                </option>
                <option value="Sponsor & Fund R.E.A.C.H. Learners (CSI / B-BBEE)">
                  Sponsor &amp; Fund R.E.A.C.H. Learners (CSI / B-BBEE)
                </option>
                <option value="Co-Deliver Empowerment Programmes (Ecosystem)">
                  Co-Deliver Empowerment Programmes (Ecosystem)
                </option>
              </select>
              <FieldError message={errors.partnershipModel?.message} />
            </div>

            <div>
              <label htmlFor="partner-date" className={labelBase}>
                Preferred Call Date
              </label>
              <input
                id="partner-date"
                type="date"
                className={inputBase}
                {...register("preferredCallDate")}
              />
            </div>
          </div>

          <div>
            <label htmlFor="partner-brief" className={labelBase}>
              Brief / Goals *
            </label>
            <textarea
              id="partner-brief"
              rows={3}
              placeholder="Tell us about your IT needs, funding goals, or CSI / learner sponsorship targets..."
              className={inputBase}
              {...register("brief")}
            />
            <FieldError message={errors.brief?.message} />
          </div>

          <div>
            <label className="flex items-start gap-2.5 text-xs text-[#4B5563] cursor-pointer">
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4 rounded border-[#E2DDD5] text-[#FE5000] focus:ring-[#FE5000]"
                {...register("popiaConsent")}
              />
              <span>
                I consent to Old School processing my enquiry details in line with the{" "}
                <Link
                  href="/privacy"
                  className="font-semibold text-[#653819] underline underline-offset-2 hover:text-[#FE5000]"
                >
                  POPIA Privacy Notice
                </Link>
                . *
              </span>
            </label>
            <FieldError message={errors.popiaConsent?.message} />
          </div>

          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
            {...register("website")}
          />

          {submitError && (
            <div
              role="alert"
              className="rounded-xl border border-[#DC4400]/30 bg-[#FFF1EA] px-3.5 py-2.5 text-xs font-medium text-[#DC4400]"
            >
              {submitError}
            </div>
          )}

          <MagneticButton
            type="submit"
            variant="primary"
            size="lg"
            disabled={isSubmitting}
            className="w-full"
          >
            <Send className="h-4 w-4" strokeWidth={1.75} />
            <span>{isSubmitting ? "Sending..." : "Book Strategy & Partnership Call"}</span>
          </MagneticButton>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

/* ============================================================================
   4. STANDARD GENERAL CONTACT FORM (/contact)
   ============================================================================ */
export function GeneralContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState<string | undefined>();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<GeneralContactFormData>({
    resolver: zodResolver(generalContactSchema),
    defaultValues: {
      type: "contact",
      enquiryType: "General Business Enquiry",
      company: "",
      popiaConsent: undefined,
      website: "",
    },
  });

  const onSubmit = async (data: GeneralContactFormData) => {
    setSubmitError(null);
    const result = await submitToApi({ ...data, type: "contact" });
    if (!result.ok) {
      setSubmitError(result.error || "Could not send your message.");
      return;
    }
    trackEvent("general_enquiry_submit", {
      enquiryType: data.enquiryType,
    });
    setReferenceId(result.id);
    setSubmitted(true);
  };

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <SuccessPanel
          key="success"
          title="Message Sent Successfully"
          message={`Thank you for contacting Old School Business Development.${
            referenceId ? ` Reference: ${referenceId}.` : ""
          } Charles Carstens or the relevant division lead will respond within 1 business day.`}
          onReset={() => {
            reset();
            setReferenceId(undefined);
            setSubmitted(false);
          }}
        />
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-5"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className={labelBase}>
                Full Name *
              </label>
              <input
                id="contact-name"
                type="text"
                autoComplete="name"
                placeholder="Your full name"
                className={inputBase}
                {...register("fullName")}
              />
              <FieldError message={errors.fullName?.message} />
            </div>

            <div>
              <label htmlFor="contact-company" className={labelBase}>
                Business / Organisation (Optional)
              </label>
              <input
                id="contact-company"
                type="text"
                autoComplete="organization"
                placeholder="Company or organisation name"
                className={inputBase}
                {...register("company")}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-email" className={labelBase}>
                Email Address *
              </label>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                placeholder="you@company.co.za"
                className={inputBase}
                {...register("email")}
              />
              <FieldError message={errors.email?.message} />
            </div>

            <div>
              <label htmlFor="contact-phone" className={labelBase}>
                Phone / WhatsApp *
              </label>
              <input
                id="contact-phone"
                type="tel"
                autoComplete="tel"
                placeholder="082 000 0000"
                className={inputBase}
                {...register("phone")}
              />
              <FieldError message={errors.phone?.message} />
            </div>
          </div>

          <div>
            <label htmlFor="contact-topic" className={labelBase}>
              How Can We Help? *
            </label>
            <select
              id="contact-topic"
              className={inputBase}
              {...register("enquiryType")}
            >
              <option value="General Business Enquiry">
                General Business Enquiry
              </option>
              <option value="Subsidiary Service Quote (Old S Green / HOP n Drop / GCWR)">
                Subsidiary Service Quote (Old S Green / HOP n Drop / GCWR)
              </option>
              <option value="Business Dev Academy & R.E.A.C.H.">
                Business Dev Academy &amp; R.E.A.C.H. Programme
              </option>
              <option value="IT Solutions & SME Funding">
                IT Solutions &amp; SME Business Funding
              </option>
              <option value="Corporate Partnership / CSI Sponsorship">
                Corporate Partnership / CSI Sponsorship
              </option>
            </select>
            <FieldError message={errors.enquiryType?.message} />
          </div>

          <div>
            <label htmlFor="contact-message" className={labelBase}>
              Your Message *
            </label>
            <textarea
              id="contact-message"
              rows={5}
              placeholder="Tell us about your project, service requirement, business enquiry, or how we can assist..."
              className={inputBase}
              {...register("message")}
            />
            <FieldError message={errors.message?.message} />
          </div>

          <div>
            <label className="flex items-start gap-2.5 text-xs text-[#4B5563] cursor-pointer">
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4 rounded border-[#E2DDD5] text-[#FE5000] focus:ring-[#FE5000]"
                {...register("popiaConsent")}
              />
              <span>
                I consent to Old School Business Development processing my enquiry in line with the{" "}
                <Link
                  href="/privacy"
                  className="font-semibold text-[#653819] underline underline-offset-2 hover:text-[#FE5000]"
                >
                  POPIA Privacy Notice
                </Link>
                . *
              </span>
            </label>
            <FieldError message={errors.popiaConsent?.message} />
          </div>

          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
            {...register("website")}
          />

          {submitError && (
            <div
              role="alert"
              className="rounded-xl border border-[#DC4400]/30 bg-[#FFF1EA] px-3.5 py-2.5 text-xs font-medium text-[#DC4400]"
            >
              {submitError}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <MagneticButton
              type="submit"
              variant="primary"
              size="lg"
              disabled={isSubmitting}
              className="flex-1 sm:flex-none"
            >
              <Send className="h-4 w-4" strokeWidth={1.75} />
              <span>{isSubmitting ? "Sending Message..." : "Send Message"}</span>
            </MagneticButton>

            <MagneticButton
              href={SITE_CONFIG.contact.whatsappHref}
              external
              variant="green"
              size="lg"
              onClick={() =>
                trackEvent("whatsapp_cta_click", {
                  sourcePage: "/contact#general-form",
                })
              }
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
              <span>Chat on WhatsApp</span>
            </MagneticButton>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
