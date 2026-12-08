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
  ShieldCheck,
  ImagePlus,
  X,
} from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { trackEvent } from "@/lib/analytics";
import { SITE_CONFIG } from "@/data/site-config";
import { SPRING_PHYSICS } from "@/components/motion/MotionPrimitives";
import { z } from "zod";
import {
  LEARNER_TRACK_OPTIONS,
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
  "w-full min-h-11 rounded-lg border border-[#D8D1C6] bg-white px-3.5 py-2.5 text-sm text-[#1C1E21] placeholder:text-[#6B7280]/75 shadow-2xs transition-colors focus:border-[#C43B00] focus:outline-none focus:ring-2 focus:ring-[#C43B00]/15";

const labelBase = "block text-xs font-semibold text-[#2C180B] mb-1.5";

function FieldError({ message, id }: { message?: string; id?: string }) {
  if (!message) return null;
  return (
    <p
      id={id}
      role="alert"
      className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#B83200]"
    >
      <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
      <span>{message}</span>
    </p>
  );
}

function SuccessPanel({
  title,
  message,
  referenceId,
  whatsappHref,
  onReset,
}: {
  title: string;
  message: string;
  referenceId?: string;
  whatsappHref?: string;
  onReset: () => void;
}) {
  return (
    <motion.div
      role="status"
      aria-live="polite"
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
      {referenceId && (
        <p className="mt-2 inline-flex items-center rounded-full bg-white px-3 py-1 text-xs font-bold text-[#006747] border border-[#006747]/20">
          Reference: {referenceId}
        </p>
      )}
      <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-[#374151]">
        {message}
      </p>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <MagneticButton
          href={whatsappHref || SITE_CONFIG.contact.whatsappHref}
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
          className="rounded-xl px-4 py-2 text-xs font-semibold text-[#653819] underline underline-offset-4 hover:text-[#C43B00] cursor-pointer"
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
  defaultTrack = "Business Dev & Work Readiness",
}: {
  isGeneralContact?: boolean;
  compact?: boolean;
  defaultTrack?: string;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState<string | undefined>();
  const [submittedUnder18, setSubmittedUnder18] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LearnerFormData>({
    resolver: zodResolver(learnerApplicationSchema),
    defaultValues: {
      type: "learner",
      gradePassed: "Grade 10",
      trackOfInterest: defaultTrack,
      isUnder18: false,
      guardianName: "",
      guardianPhone: "",
      guardianConsent: false,
      popiaConsent: undefined,
      website: "",
    },
  });

  useEffect(() => {
    if (defaultTrack) {
      setValue("trackOfInterest", defaultTrack, { shouldValidate: false });
    }
  }, [defaultTrack, setValue]);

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
    setSubmittedUnder18(data.isUnder18);
    setReferenceId(result.id);
    setSubmitted(true);
  };

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <SuccessPanel
          key="success"
          title="Application Received"
          referenceId={referenceId}
          message={
            submittedUnder18
              ? "Thank you for applying. Because you are under 18, our R.E.A.C.H. coordinator will first contact your parent or guardian to confirm consent and share upcoming intake dates within 1 business day."
              : "Thank you for stepping forward. Our R.E.A.C.H. coordinator will reach out via WhatsApp or phone within 1 business day with upcoming intake dates and next steps."
          }
          onReset={() => {
            reset();
            setReferenceId(undefined);
            setSubmittedUnder18(false);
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
          <div className="flex items-center gap-2 rounded-xl bg-[#FFF1EA] px-3.5 py-2 text-xs font-semibold text-[#A63100]">
            <Sparkles className="h-4 w-4 shrink-0" strokeWidth={1.75} />
            <span>Open to local learners from Grade 10 upwards · No ID number required online</span>
          </div>

          <div className={compact ? "space-y-3.5" : "grid grid-cols-1 gap-4 sm:grid-cols-2"}>
            <div>
              <label htmlFor="learner-name" className={labelBase}>
                Full Name *
              </label>
              <input
                id="learner-name"
                type="text"
                autoComplete="name"
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? "learner-name-error" : undefined}
                placeholder="e.g. Sipho Ndlovu"
                className={inputBase}
                {...register("fullName")}
              />
              <FieldError id="learner-name-error" message={errors.fullName?.message} />
            </div>

            <div>
              <label htmlFor="learner-phone" className={labelBase}>
                Phone / WhatsApp Number *
              </label>
              <input
                id="learner-phone"
                type="tel"
                autoComplete="tel"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "learner-phone-error" : undefined}
                placeholder="e.g. 082 555 1234"
                className={inputBase}
                {...register("phone")}
              />
              <FieldError id="learner-phone-error" message={errors.phone?.message} />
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
                autoComplete="address-level2"
                aria-invalid={Boolean(errors.localArea)}
                aria-describedby={errors.localArea ? "learner-area-error" : undefined}
                placeholder="e.g. Mitchells Plain, Bellville, Athlone"
                className={inputBase}
                {...register("localArea")}
              />
              <FieldError id="learner-area-error" message={errors.localArea?.message} />
            </div>

            <div>
              <label htmlFor="learner-grade" className={labelBase}>
                Highest Grade Passed *
              </label>
              <select
                id="learner-grade"
                aria-invalid={Boolean(errors.gradePassed)}
                className={inputBase}
                {...register("gradePassed")}
              >
                <option value="Grade 10">Grade 10</option>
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
              aria-invalid={Boolean(errors.trackOfInterest)}
              className={inputBase}
              {...register("trackOfInterest")}
            >
              {LEARNER_TRACK_OPTIONS.map((track) => (
                <option key={track} value={track}>
                  {track}
                </option>
              ))}
            </select>
            <FieldError message={errors.trackOfInterest?.message} />
          </div>

          {/* Under-18 parent/guardian consent */}
          <div className="rounded-xl border border-[#E2DDD5] bg-[#F8F5F0]/75 p-3.5 space-y-3">
            <label className="flex items-start gap-2.5 text-xs font-semibold text-[#1C1E21] cursor-pointer">
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4 rounded border-[#E2DDD5] accent-[#C43B00]"
                {...register("isUnder18")}
              />
              <span>
                I am under 18 years old (parent or legal guardian details and consent are required
                before enrolment).
              </span>
            </label>

            {isUnder18 && (
              <div className="space-y-3 border-t border-[#E2DDD5] pt-3">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold text-[#653819]">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#006747]" />
                  <span>
                    Enrolment for learners under 18 only proceeds after our coordinator verifies
                    consent directly with the parent or guardian listed below.
                  </span>
                </p>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="guardian-name" className={labelBase}>
                      Parent / Guardian Name *
                    </label>
                    <input
                      id="guardian-name"
                      type="text"
                      autoComplete="name"
                      aria-invalid={Boolean(errors.guardianName)}
                      aria-describedby={errors.guardianName ? "guardian-name-error" : undefined}
                      placeholder="Full name"
                      className={inputBase}
                      {...register("guardianName")}
                    />
                    <FieldError id="guardian-name-error" message={errors.guardianName?.message} />
                  </div>
                  <div>
                    <label htmlFor="guardian-phone" className={labelBase}>
                      Parent / Guardian Phone *
                    </label>
                    <input
                      id="guardian-phone"
                      type="tel"
                      autoComplete="tel"
                      aria-invalid={Boolean(errors.guardianPhone)}
                      aria-describedby={errors.guardianPhone ? "guardian-phone-error" : undefined}
                      placeholder="082 000 0000"
                      className={inputBase}
                      {...register("guardianPhone")}
                    />
                    <FieldError id="guardian-phone-error" message={errors.guardianPhone?.message} />
                  </div>
                </div>

                <div>
                  <label className="flex items-start gap-2.5 text-xs text-[#374151] cursor-pointer">
                    <input
                      type="checkbox"
                      aria-invalid={Boolean(errors.guardianConsent)}
                      className="mt-0.5 h-4 w-4 rounded border-[#E2DDD5] accent-[#006747]"
                      {...register("guardianConsent")}
                    />
                    <span>
                      I confirm that my parent or legal guardian is aware of this application and
                      consents to Old School contacting them to verify enrolment before any training
                      begins. *
                    </span>
                  </label>
                  <FieldError message={errors.guardianConsent?.message} />
                </div>
              </div>
            )}
          </div>

          {/* POPIA consent */}
          <div>
            <label className="flex items-start gap-2.5 text-xs text-[#4B5563] cursor-pointer">
              <input
                type="checkbox"
                aria-invalid={Boolean(errors.popiaConsent)}
                className="mt-0.5 h-4 w-4 rounded border-[#E2DDD5] accent-[#C43B00]"
                {...register("popiaConsent")}
              />
              <span>
                I consent to Old School processing my application details in line with the{" "}
                <Link
                  href="/privacy"
                  className="font-semibold text-[#653819] underline underline-offset-2 hover:text-[#C43B00]"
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
              className="rounded-xl border border-[#B83200]/30 bg-[#FFF1EA] px-3.5 py-2.5 text-xs font-semibold text-[#B83200]"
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
   2. SERVICE QUOTE FORM (LP2 / Dedicated Service Pages / Contact)
   ============================================================================ */
const quoteSchema = z.object({
  subsidiary: z.string().min(1, "Please pick a service pillar."),
  location: z.string().trim().min(2, "Please provide your Cape Town suburb/area."),
  propertyType: z.enum(["Residential Home", "Commercial / Office", "Estate / Complex"]),
  preferredDate: z.string().optional(),
  scope: z.string().trim().min(10, "Tell us a quick sentence about the job scope."),
  contactName: z.string().trim().min(2, "Please enter your name."),
  contactPhone: z.string().trim().min(9, "Please enter your phone or WhatsApp number."),
  contactEmail: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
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
  const [referenceId, setReferenceId] = useState<string | undefined>();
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
      contactEmail: "",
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
      email: data.contactEmail || "",
      pillar: data.subsidiary,
      propertyType: data.propertyType,
      suburb: data.location,
      preferredDate: data.preferredDate || "",
      notes: data.scope,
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
    setReferenceId(result.id);
    setSubmitted(true);
  };

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <SuccessPanel
          key="success"
          title="Quote Request Logged"
          referenceId={referenceId}
          whatsappHref={whatsappPrefill}
          message={
            photoFile
              ? "Charles and our operations team have received your job details and will respond within 1 business day. If you would like to send site photos directly right now, tap WhatsApp below."
              : "Charles and our operations team have received your job details and will respond within 1 business day with a clear, honest quote. Every job directly supports R.E.A.C.H. youth training."
          }
          onReset={() => {
            reset();
            setPhotoFile(null);
            setPhotoError(null);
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
          {lockSubsidiary ? (
            <input type="hidden" {...register("subsidiary")} />
          ) : (
            <div>
              <label htmlFor="quote-subsidiary" className={labelBase}>
                Service Needed <span className="text-[#C43B00]">*</span>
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

          {/* Row 1: Contact Name & Phone */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="quote-name" className={labelBase}>
                Full Name <span className="text-[#C43B00]">*</span>
              </label>
              <input
                id="quote-name"
                type="text"
                autoComplete="name"
                aria-invalid={Boolean(errors.contactName)}
                placeholder="Your full name"
                className={inputBase}
                {...register("contactName")}
              />
              <FieldError message={errors.contactName?.message} />
            </div>

            <div>
              <label htmlFor="quote-phone" className={labelBase}>
                Phone / WhatsApp <span className="text-[#C43B00]">*</span>
              </label>
              <input
                id="quote-phone"
                type="tel"
                autoComplete="tel"
                aria-invalid={Boolean(errors.contactPhone)}
                placeholder="082 555 1234"
                className={inputBase}
                {...register("contactPhone")}
              />
              <FieldError message={errors.contactPhone?.message} />
            </div>
          </div>

          {/* Row 2: Email & Suburb */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="quote-email" className={labelBase}>
                Email{" "}
                <span className="font-normal text-[#6B7280]">(optional)</span>
              </label>
              <input
                id="quote-email"
                type="email"
                autoComplete="email"
                aria-invalid={Boolean(errors.contactEmail)}
                placeholder="you@example.co.za"
                className={inputBase}
                {...register("contactEmail")}
              />
              <FieldError message={errors.contactEmail?.message} />
            </div>

            <div>
              <label htmlFor="quote-location" className={labelBase}>
                Location / Suburb <span className="text-[#C43B00]">*</span>
              </label>
              <input
                id="quote-location"
                type="text"
                autoComplete="address-level2"
                aria-invalid={Boolean(errors.location)}
                placeholder="e.g. Durbanville, Claremont, Century City"
                className={inputBase}
                {...register("location")}
              />
              <FieldError message={errors.location?.message} />
            </div>
          </div>

          {/* Row 3: Property Type & Preferred Date */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="quote-property" className={labelBase}>
                Property / Business Type <span className="text-[#C43B00]">*</span>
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

            <div>
              <label htmlFor="quote-date" className={labelBase}>
                Preferred Date{" "}
                <span className="font-normal text-[#6B7280]">(optional)</span>
              </label>
              <input
                id="quote-date"
                type="date"
                className={inputBase}
                {...register("preferredDate")}
              />
            </div>
          </div>

          {/* Row 4: Scope of Work */}
          <div>
            <label htmlFor="quote-scope" className={labelBase}>
              Scope of Work <span className="text-[#C43B00]">*</span>
            </label>
            <textarea
              id="quote-scope"
              rows={3}
              aria-invalid={Boolean(errors.scope)}
              placeholder="Briefly describe what you need done (e.g. lawn & tree felling, 2-bedroom move, full garage clear-out)..."
              className={inputBase}
              {...register("scope")}
            />
            <FieldError message={errors.scope?.message} />
          </div>

          {/* Row 5: Clean Optional Photo Attachment */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-dashed border-[#D8D1C6] bg-[#F7F3EC]/55 px-3.5 py-2.5">
              <label
                htmlFor="quote-photo"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#2C180B] cursor-pointer hover:text-[#C43B00]"
              >
                <ImagePlus className="h-4 w-4 text-[#653819]" strokeWidth={1.9} />
                <span>
                  {photoFile ? photoFile.name : "Attach a site photo"}
                </span>
                {!photoFile && (
                  <span className="font-normal text-[#6B7280]">
                    (optional, max 5MB)
                  </span>
                )}
              </label>
              <input
                id="quote-photo"
                type="file"
                accept="image/*"
                className="sr-only"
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
              {photoFile ? (
                <button
                  type="button"
                  onClick={() => {
                    setPhotoFile(null);
                    setPhotoError(null);
                  }}
                  aria-label="Remove attached photo"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#653819] hover:text-[#C43B00] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>Remove</span>
                </button>
              ) : (
                <label
                  htmlFor="quote-photo"
                  className="rounded-md border border-[#D8D1C6] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1C1E21] hover:border-[#653819] cursor-pointer"
                >
                  Choose file
                </label>
              )}
            </div>
            {photoError && <FieldError message={photoError} />}
          </div>

          <div>
            <label className="flex items-start gap-2.5 text-xs text-[#4B5563] cursor-pointer">
              <input
                type="checkbox"
                aria-invalid={Boolean(errors.popiaConsent)}
                className="mt-0.5 h-4 w-4 rounded border-[#D8D1C6] accent-[#C43B00]"
                {...register("popiaConsent")}
              />
              <span>
                I consent to Old School using these details to prepare my quote in line with the{" "}
                <Link
                  href="/privacy"
                  className="font-semibold text-[#653819] underline underline-offset-2 hover:text-[#C43B00]"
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
              className="rounded-xl border border-[#B83200]/30 bg-[#FFF1EA] px-3.5 py-2.5 text-xs font-semibold text-[#B83200]"
            >
              {submitError}
            </div>
          )}

          <div className="flex flex-col gap-3 pt-1 sm:flex-row">
            {accentColor ? (
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={isSubmitting ? undefined : { y: -1.5 }}
                whileTap={isSubmitting ? undefined : { scale: 0.98 }}
                transition={SPRING_PHYSICS}
                style={{
                  backgroundColor:
                    accentColor === "#FE5000" ? "#C43B00" : accentColor,
                }}
                className="btn-sheen inline-flex min-h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
              >
                <Send className="h-4 w-4 shrink-0" strokeWidth={1.9} />
                <span>{isSubmitting ? "Submitting..." : "Get Free Quote"}</span>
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
                <span>{isSubmitting ? "Submitting..." : "Get Free Quote"}</span>
              </MagneticButton>
            )}

            <MagneticButton
              href={whatsappPrefill}
              external
              variant="secondary"
              size="md"
              className="whitespace-nowrap rounded-full"
              onClick={() =>
                trackEvent("whatsapp_cta_click", {
                  sourcePage: `${sourcePage}#quote-form`,
                })
              }
            >
              <MessageCircle className="h-4 w-4 shrink-0 text-[#006747]" strokeWidth={1.9} />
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
  organisationName: z
    .string()
    .trim()
    .min(2, "Please enter your organisation or business name."),
  contactPerson: z.string().trim().min(2, "Please enter your full name."),
  role: z.string().trim().min(2, "Please share your role or title."),
  contactEmail: z.string().trim().email("Please enter a valid business email address."),
  contactPhone: z
    .string()
    .trim()
    .min(9, "Please enter a valid South African phone or WhatsApp number."),
  partnershipModel: z.enum([
    "Hire IT & Business Solutions / Flexible Funding",
    "Sponsor & Fund R.E.A.C.H. Learners (CSI / B-BBEE)",
    "Co-Deliver Empowerment Programmes (Ecosystem)",
  ]),
  brief: z.string().trim().min(10, "Share a short note on your goals or funding needs."),
  preferredCallDate: z.string().optional(),
  popiaConsent: z.literal(true, {
    errorMap: () => ({
      message: "Please accept the privacy notice to submit your enquiry.",
    }),
  }),
  website: z.string().max(0).optional(),
});

type LocalPartnerFormData = z.infer<typeof partnerSchema>;

export function PartnerFundingForm({
  defaultModel = "Hire IT & Business Solutions / Flexible Funding",
  isGeneralContact = false,
}: {
  defaultModel?: LocalPartnerFormData["partnershipModel"];
  isGeneralContact?: boolean;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState<string | undefined>();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LocalPartnerFormData>({
    resolver: zodResolver(partnerSchema),
    defaultValues: {
      partnershipModel: defaultModel,
      preferredCallDate: "",
      popiaConsent: undefined,
      website: "",
    },
  });

  const onSubmit = async (data: LocalPartnerFormData) => {
    setSubmitError(null);
    const result = await submitToApi({
      type: "partner",
      fullName: data.contactPerson,
      role: data.role,
      companyName: data.organisationName,
      phone: data.contactPhone,
      email: data.contactEmail,
      interestArea: data.partnershipModel,
      preferredCallDate: data.preferredCallDate || "",
      notes: data.brief,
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
    setReferenceId(result.id);
    setSubmitted(true);
  };

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <SuccessPanel
          key="success"
          title="Partnership Brief Received"
          referenceId={referenceId}
          message="Thank you for connecting with Old School Business Development. Charles Carstens will review your brief personally and confirm your strategy call slot within 1 business day."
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
                autoComplete="organization"
                aria-invalid={Boolean(errors.organisationName)}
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
                autoComplete="name"
                aria-invalid={Boolean(errors.contactPerson)}
                placeholder="Your full name"
                className={inputBase}
                {...register("contactPerson")}
              />
              <FieldError message={errors.contactPerson?.message} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="partner-email" className={labelBase}>
                Business Email *
              </label>
              <input
                id="partner-email"
                type="email"
                autoComplete="email"
                aria-invalid={Boolean(errors.contactEmail)}
                placeholder="name@company.co.za"
                className={inputBase}
                {...register("contactEmail")}
              />
              <FieldError message={errors.contactEmail?.message} />
            </div>

            <div>
              <label htmlFor="partner-phone" className={labelBase}>
                Phone / WhatsApp *
              </label>
              <input
                id="partner-phone"
                type="tel"
                autoComplete="tel"
                aria-invalid={Boolean(errors.contactPhone)}
                placeholder="082 000 0000"
                className={inputBase}
                {...register("contactPhone")}
              />
              <FieldError message={errors.contactPhone?.message} />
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
                autoComplete="organization-title"
                aria-invalid={Boolean(errors.role)}
                placeholder="e.g. Founder, CSI Lead, Operations Director"
                className={inputBase}
                {...register("role")}
              />
              <FieldError message={errors.role?.message} />
            </div>

            <div>
              <label htmlFor="partner-date" className={labelBase}>
                Preferred Call Date (Optional)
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
            <label htmlFor="partner-brief" className={labelBase}>
              Brief / Goals *
            </label>
            <textarea
              id="partner-brief"
              rows={3}
              aria-invalid={Boolean(errors.brief)}
              placeholder="Tell us about your IT needs, funding introduction goals, or CSI / learner sponsorship targets..."
              className={inputBase}
              {...register("brief")}
            />
            <FieldError message={errors.brief?.message} />
          </div>

          <div>
            <label className="flex items-start gap-2.5 text-xs text-[#4B5563] cursor-pointer">
              <input
                type="checkbox"
                aria-invalid={Boolean(errors.popiaConsent)}
                className="mt-0.5 h-4 w-4 rounded border-[#E2DDD5] accent-[#C43B00]"
                {...register("popiaConsent")}
              />
              <span>
                I consent to Old School processing my enquiry details in line with the{" "}
                <Link
                  href="/privacy"
                  className="font-semibold text-[#653819] underline underline-offset-2 hover:text-[#C43B00]"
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
              className="rounded-xl border border-[#B83200]/30 bg-[#FFF1EA] px-3.5 py-2.5 text-xs font-semibold text-[#B83200]"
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
          referenceId={referenceId}
          message="Thank you for contacting Old School Business Development. Charles Carstens or the relevant division lead will respond within 1 business day."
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
                aria-invalid={Boolean(errors.fullName)}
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
                aria-invalid={Boolean(errors.email)}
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
                aria-invalid={Boolean(errors.phone)}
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
              aria-invalid={Boolean(errors.message)}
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
                aria-invalid={Boolean(errors.popiaConsent)}
                className="mt-0.5 h-4 w-4 rounded border-[#E2DDD5] accent-[#C43B00]"
                {...register("popiaConsent")}
              />
              <span>
                I consent to Old School Business Development processing my enquiry in line with the{" "}
                <Link
                  href="/privacy"
                  className="font-semibold text-[#653819] underline underline-offset-2 hover:text-[#C43B00]"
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
              className="rounded-xl border border-[#B83200]/30 bg-[#FFF1EA] px-3.5 py-2.5 text-xs font-semibold text-[#B83200]"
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
