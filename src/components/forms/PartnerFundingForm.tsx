"use client";
import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "motion/react";
import { Send } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { trackEvent } from "@/lib/analytics";
import { partnerFormSchema, type LocalPartnerFormData } from "@/lib/validation";
import { useSubmissionClient } from "@/lib/submissions/client";
import { FieldError, SuccessPanel, inputBase, labelBase } from "./FormPrimitives";

export function PartnerFundingForm({
  defaultModel = "Hire IT & Business Solutions / Flexible Funding",
  isGeneralContact = false,
}: {
  defaultModel?: LocalPartnerFormData["partnershipModel"];
  isGeneralContact?: boolean;
}) {
  const submitToApi = useSubmissionClient();
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState<string | undefined>();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LocalPartnerFormData>({
    resolver: zodResolver(partnerFormSchema),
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
    if (!result.duplicate) trackEvent("lp3_partner_funding_submit", {
      partnershipModel: data.partnershipModel,
    });
    if (isGeneralContact && !result.duplicate) {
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
          message="Thank you for connecting with Old School Business Development. Your brief has been recorded for review. Our team will contact you to discuss next steps."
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
                aria-describedby={errors.organisationName ? "partner-org-error" : undefined}
                id="partner-org"
                type="text"
                autoComplete="organization"
                aria-invalid={Boolean(errors.organisationName)}
                placeholder="e.g. Horizon Logistics (Pty) Ltd"
                className={inputBase}
                {...register("organisationName")}
              />
              <FieldError id="partner-org-error" message={errors.organisationName?.message} />
            </div>

            <div>
              <label htmlFor="partner-person" className={labelBase}>
                Contact Person *
              </label>
              <input
                aria-describedby={errors.contactPerson ? "partner-person-error" : undefined}
                id="partner-person"
                type="text"
                autoComplete="name"
                aria-invalid={Boolean(errors.contactPerson)}
                placeholder="Your full name"
                className={inputBase}
                {...register("contactPerson")}
              />
              <FieldError id="partner-person-error" message={errors.contactPerson?.message} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="partner-email" className={labelBase}>
                Business Email *
              </label>
              <input
                aria-describedby={errors.contactEmail ? "partner-email-error" : undefined}
                id="partner-email"
                type="email"
                autoComplete="email"
                aria-invalid={Boolean(errors.contactEmail)}
                placeholder="name@company.co.za"
                className={inputBase}
                {...register("contactEmail")}
              />
              <FieldError id="partner-email-error" message={errors.contactEmail?.message} />
            </div>

            <div>
              <label htmlFor="partner-phone" className={labelBase}>
                Phone / WhatsApp *
              </label>
              <input
                aria-describedby={errors.contactPhone ? "partner-phone-error" : undefined}
                id="partner-phone"
                type="tel"
                autoComplete="tel"
                aria-invalid={Boolean(errors.contactPhone)}
                placeholder="082 000 0000"
                className={inputBase}
                {...register("contactPhone")}
              />
              <FieldError id="partner-phone-error" message={errors.contactPhone?.message} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="partner-role" className={labelBase}>
                Your Role / Title *
              </label>
              <input
                aria-describedby={errors.role ? "partner-role-error" : undefined}
                id="partner-role"
                type="text"
                autoComplete="organization-title"
                aria-invalid={Boolean(errors.role)}
                placeholder="e.g. Founder, CSI Lead, Operations Director"
                className={inputBase}
                {...register("role")}
              />
              <FieldError id="partner-role-error" message={errors.role?.message} />
            </div>

            <div>
              <label htmlFor="partner-date" className={labelBase}>
                Preferred Call Date (Optional)
              </label>
              <input
                aria-describedby={errors.preferredCallDate ? "partner-date-error" : undefined}
                aria-invalid={Boolean(errors.preferredCallDate)}
                id="partner-date"
                type="date"
                className={inputBase}
                {...register("preferredCallDate")}
              />
              <FieldError id="partner-date-error" message={errors.preferredCallDate?.message} />
            </div>
          </div>

          <div>
            <label htmlFor="partner-model" className={labelBase}>
              Engagement Model *
            </label>
            <select
                aria-describedby={errors.partnershipModel ? "partner-model-error" : undefined}
                aria-invalid={Boolean(errors.partnershipModel)}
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
            <FieldError id="partner-model-error" message={errors.partnershipModel?.message} />
          </div>

          <div>
            <label htmlFor="partner-brief" className={labelBase}>
              Brief / Goals *
            </label>
            <textarea
                aria-describedby={errors.brief ? "partner-brief-error" : undefined}
              id="partner-brief"
              rows={3}
              aria-invalid={Boolean(errors.brief)}
              placeholder="Tell us about your IT needs, funding introduction goals, or CSI / learner sponsorship targets..."
              className={inputBase}
              {...register("brief")}
            />
            <FieldError id="partner-brief-error" message={errors.brief?.message} />
          </div>

          <div>
            <label className="flex items-start gap-2.5 text-xs text-muted cursor-pointer">
              <input
                aria-describedby={errors.popiaConsent ? "partnerfunding-popiaConsent-error" : undefined}
                id="partnerfunding-popiaConsent"
                type="checkbox"
                aria-invalid={Boolean(errors.popiaConsent)}
                className="mt-0.5 h-4 w-4 rounded border-border accent-brand-orange-cta"
                {...register("popiaConsent")}
              />
              <span>
                I consent to Old School processing my enquiry details in line with the{" "}
                <Link
                  href="/privacy"
                  className="font-semibold text-brand-brown underline underline-offset-2 hover:text-brand-orange-cta"
                >
                  POPIA Privacy Notice
                </Link>
                . *
              </span>
            </label>
            <FieldError id="partnerfunding-popiaConsent-error" message={errors.popiaConsent?.message} />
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
            <span>{isSubmitting ? "Sending..." : "Book Strategy & Partnership Call"}</span>
          </MagneticButton>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
