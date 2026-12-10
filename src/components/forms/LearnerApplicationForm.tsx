"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "motion/react";
import { Send, Sparkles, ShieldCheck } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { trackEvent } from "@/lib/analytics";
import { LEARNER_TRACK_OPTIONS, learnerApplicationSchema, type LearnerFormData } from "@/lib/validation";
import { useSubmissionClient } from "@/lib/submissions/client";
import { FieldError, SuccessPanel, inputBase, labelBase } from "./FormPrimitives";

export function LearnerApplicationForm({
  isGeneralContact = false,
  compact = false,
  defaultTrack = "Business Dev & Work Readiness",
}: {
  isGeneralContact?: boolean;
  compact?: boolean;
  defaultTrack?: string;
}) {
  const submitToApi = useSubmissionClient();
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
    if (!result.duplicate) trackEvent("lp1_learner_application_submit", {
      gradePassed: data.gradePassed,
      trackOfInterest: data.trackOfInterest,
    });
    if (isGeneralContact && !result.duplicate) {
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
              ? "Thank you for applying. Because you are under 18, guardian consent must be verified before enrolment. Our team will contact your parent or guardian about next steps."
              : "Thank you for stepping forward. Your application has been recorded for review. Our team will contact you about next steps."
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
          <div className="flex items-center gap-2 rounded-xl bg-brand-orange-soft px-3.5 py-2 text-xs font-semibold text-brand-orange-hover">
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
                aria-describedby={errors.gradePassed ? "learner-grade-error" : undefined}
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
              <FieldError id="learner-grade-error" message={errors.gradePassed?.message} />
            </div>
          </div>

          <div>
            <label htmlFor="learner-track" className={labelBase}>
              Track of Interest *
            </label>
            <select
                aria-describedby={errors.trackOfInterest ? "learner-track-error" : undefined}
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
            <FieldError id="learner-track-error" message={errors.trackOfInterest?.message} />
          </div>

          {/* Under-18 parent/guardian consent */}
          <div className="rounded-xl border border-border bg-[#F8F5F0]/75 p-3.5 space-y-3">
            <label className="flex items-start gap-2.5 text-xs font-semibold text-ink cursor-pointer">
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4 rounded border-border accent-brand-orange-cta"
                {...register("isUnder18")}
              />
              <span>
                I am under 18 years old (parent or legal guardian details and consent are required
                before enrolment).
              </span>
            </label>

            {isUnder18 && (
              <div className="space-y-3 border-t border-border pt-3">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold text-brand-brown">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-brand-green" />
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
                aria-describedby={errors.guardianConsent ? "learnerapplication-guardianConsent-error" : undefined}
                id="learnerapplication-guardianConsent"
                      type="checkbox"
                      aria-invalid={Boolean(errors.guardianConsent)}
                      className="mt-0.5 h-4 w-4 rounded border-border accent-brand-green"
                      {...register("guardianConsent")}
                    />
                    <span>
                      I confirm that my parent or legal guardian is aware of this application and
                      consents to Old School contacting them to verify enrolment before any training
                      begins. *
                    </span>
                  </label>
                  <FieldError id="learnerapplication-guardianConsent-error" message={errors.guardianConsent?.message} />
                </div>
              </div>
            )}
          </div>

          {/* POPIA consent */}
          <div>
            <label className="flex items-start gap-2.5 text-xs text-muted cursor-pointer">
              <input
                aria-describedby={errors.popiaConsent ? "learnerapplication-popiaConsent-error" : undefined}
                id="learnerapplication-popiaConsent"
                type="checkbox"
                aria-invalid={Boolean(errors.popiaConsent)}
                className="mt-0.5 h-4 w-4 rounded border-border accent-brand-orange-cta"
                {...register("popiaConsent")}
              />
              <span>
                I consent to Old School processing my application details in line with the{" "}
                <Link
                  href="/privacy"
                  className="font-semibold text-brand-brown underline underline-offset-2 hover:text-brand-orange-cta"
                >
                  POPIA Privacy Notice
                </Link>
                . *
              </span>
            </label>
            <FieldError id="learnerapplication-popiaConsent-error" message={errors.popiaConsent?.message} />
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
              className="rounded-xl border border-[#B83200]/30 bg-brand-orange-soft px-3.5 py-2.5 text-xs font-semibold text-[#B83200]"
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
