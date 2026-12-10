"use client";
import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "motion/react";
import { Send, MessageCircle } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { trackEvent } from "@/lib/analytics";
import { SITE_CONFIG } from "@/data/site-config";
import { generalContactSchema, type GeneralContactFormData } from "@/lib/validation";
import { useSubmissionClient } from "@/lib/submissions/client";
import { FieldError, SuccessPanel, inputBase, labelBase } from "./FormPrimitives";

export function GeneralContactForm() {
  const submitToApi = useSubmissionClient();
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
    if (!result.duplicate) trackEvent("general_enquiry_submit", {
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
          title="Message Received"
          referenceId={referenceId}
          message="Thank you for contacting Old School Business Development. Your message has been recorded for review. Keep your reference number for follow-up."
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
                aria-describedby={errors.fullName ? "contact-name-error" : undefined}
                id="contact-name"
                type="text"
                autoComplete="name"
                aria-invalid={Boolean(errors.fullName)}
                placeholder="Your full name"
                className={inputBase}
                {...register("fullName")}
              />
              <FieldError id="contact-name-error" message={errors.fullName?.message} />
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
                aria-describedby={errors.email ? "contact-email-error" : undefined}
                id="contact-email"
                type="email"
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                placeholder="you@company.co.za"
                className={inputBase}
                {...register("email")}
              />
              <FieldError id="contact-email-error" message={errors.email?.message} />
            </div>

            <div>
              <label htmlFor="contact-phone" className={labelBase}>
                Phone / WhatsApp *
              </label>
              <input
                aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                id="contact-phone"
                type="tel"
                autoComplete="tel"
                aria-invalid={Boolean(errors.phone)}
                placeholder="082 000 0000"
                className={inputBase}
                {...register("phone")}
              />
              <FieldError id="contact-phone-error" message={errors.phone?.message} />
            </div>
          </div>

          <div>
            <label htmlFor="contact-topic" className={labelBase}>
              How Can We Help? *
            </label>
            <select
                aria-describedby={errors.enquiryType ? "contact-topic-error" : undefined}
                aria-invalid={Boolean(errors.enquiryType)}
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
            <FieldError id="contact-topic-error" message={errors.enquiryType?.message} />
          </div>

          <div>
            <label htmlFor="contact-message" className={labelBase}>
              Your Message *
            </label>
            <textarea
                aria-describedby={errors.message ? "contact-message-error" : undefined}
              id="contact-message"
              rows={5}
              aria-invalid={Boolean(errors.message)}
              placeholder="Tell us about your project, service requirement, business enquiry, or how we can assist..."
              className={inputBase}
              {...register("message")}
            />
            <FieldError id="contact-message-error" message={errors.message?.message} />
          </div>

          <div>
            <label className="flex items-start gap-2.5 text-xs text-muted cursor-pointer">
              <input
                aria-describedby={errors.popiaConsent ? "generalcontact-popiaConsent-error" : undefined}
                id="generalcontact-popiaConsent"
                type="checkbox"
                aria-invalid={Boolean(errors.popiaConsent)}
                className="mt-0.5 h-4 w-4 rounded border-border accent-brand-orange-cta"
                {...register("popiaConsent")}
              />
              <span>
                I consent to Old School Business Development processing my enquiry in line with the{" "}
                <Link
                  href="/privacy"
                  className="font-semibold text-brand-brown underline underline-offset-2 hover:text-brand-orange-cta"
                >
                  POPIA Privacy Notice
                </Link>
                . *
              </span>
            </label>
            <FieldError id="generalcontact-popiaConsent-error" message={errors.popiaConsent?.message} />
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
