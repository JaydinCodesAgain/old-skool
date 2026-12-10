"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "motion/react";
import { Send, MessageCircle } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { trackEvent } from "@/lib/analytics";
import { SITE_CONFIG } from "@/data/site-config";
import { quoteFormSchema, type LocalQuoteFormData } from "@/lib/validation";
import { useSubmissionClient } from "@/lib/submissions/client";
import { FieldError, SuccessPanel, inputBase, labelBase } from "./FormPrimitives";
import { SPRING_PHYSICS } from "@/components/motion/MotionPrimitives";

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
  const submitToApi = useSubmissionClient();
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState<string | undefined>();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setError,
    setValue,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<LocalQuoteFormData>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: {
      subsidiary: defaultSubsidiary,
      propertyType: "Residential Home",
      preferredDate: "",
      contactEmail: "",
      scope: "",
      popiaConsent: undefined,
      website: "",
    },
  });

  const previousSubsidiary = useRef(defaultSubsidiary);
  useEffect(() => {
    if (!lockSubsidiary || previousSubsidiary.current === defaultSubsidiary) return;
    previousSubsidiary.current = defaultSubsidiary;
    setValue("subsidiary", defaultSubsidiary);
    setValue("scope", "");
    setValue("preferredDate", "");
    clearErrors(["scope", "preferredDate", "subsidiary"]);
  }, [defaultSubsidiary, lockSubsidiary, setValue, clearErrors]);

  const watchedSubsidiary = watch("subsidiary");
  const watchedLocation = watch("location");
  const watchedScope = watch("scope");

  const whatsappPrefill = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    `Hi Charles, I'd like a quote for ${watchedSubsidiary}${
      watchedLocation ? ` in ${watchedLocation}` : ""
    }.${selectedServices.length ? ` Services: ${selectedServices.join(", ")}.` : ""}${watchedScope ? ` Scope: ${watchedScope}` : ""}`
  )}`;

  const onSubmit = async (data: LocalQuoteFormData) => {
    setSubmitError(null);
    if (!selectedServices.length && data.scope.length < 8) {
      setError("scope", { type: "manual", message: "Select a service or briefly describe the job." }, { shouldFocus: true });
      return;
    }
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
      selectedServices,
      popiaConsent: data.popiaConsent,
      website: data.website || "",
    });
    if (!result.ok) {
      setSubmitError(result.error || "Could not submit your quote request.");
      return;
    }
    if (!result.duplicate) trackEvent("lp2_service_quote_submit", {
      subsidiary: data.subsidiary,
      location: data.location,
    });
    if (isGeneralContact && !result.duplicate) {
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
          title="Quote Request Submitted"
          referenceId={referenceId}
          whatsappHref={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(`Hi Charles, I would like to share site photos for quote ${referenceId ?? "request"}.`)}`}
          message="Your request has been accepted for processing. To share site photographs, tap WhatsApp below and include your reference number."
          onReset={() => {
            reset({ subsidiary: defaultSubsidiary, propertyType: "Residential Home", preferredDate: "", contactEmail: "", scope: "", website: "" });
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
                Service Needed <span className="text-brand-orange-cta">*</span>
              </label>
              <select
                aria-describedby={errors.subsidiary ? "quote-subsidiary-error" : undefined}
                aria-invalid={Boolean(errors.subsidiary)}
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
              <FieldError id="quote-subsidiary-error" message={errors.subsidiary?.message} />
            </div>
          )}

          {/* Row 1: Contact Name & Phone */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="quote-name" className={labelBase}>
                Full Name <span className="text-brand-orange-cta">*</span>
              </label>
              <input
                aria-describedby={errors.contactName ? "quote-name-error" : undefined}
                id="quote-name"
                type="text"
                autoComplete="name"
                aria-invalid={Boolean(errors.contactName)}
                placeholder="Your full name"
                className={inputBase}
                {...register("contactName")}
              />
              <FieldError id="quote-name-error" message={errors.contactName?.message} />
            </div>

            <div>
              <label htmlFor="quote-phone" className={labelBase}>
                Phone / WhatsApp <span className="text-brand-orange-cta">*</span>
              </label>
              <input
                aria-describedby={errors.contactPhone ? "quote-phone-error" : undefined}
                id="quote-phone"
                type="tel"
                autoComplete="tel"
                aria-invalid={Boolean(errors.contactPhone)}
                placeholder="082 555 1234"
                className={inputBase}
                {...register("contactPhone")}
              />
              <FieldError id="quote-phone-error" message={errors.contactPhone?.message} />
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
                aria-describedby={errors.contactEmail ? "quote-email-error" : undefined}
                id="quote-email"
                type="email"
                autoComplete="email"
                aria-invalid={Boolean(errors.contactEmail)}
                placeholder="you@example.co.za"
                className={inputBase}
                {...register("contactEmail")}
              />
              <FieldError id="quote-email-error" message={errors.contactEmail?.message} />
            </div>

            <div>
              <label htmlFor="quote-location" className={labelBase}>
                Location / Suburb <span className="text-brand-orange-cta">*</span>
              </label>
              <input
                aria-describedby={errors.location ? "quote-location-error" : undefined}
                id="quote-location"
                type="text"
                autoComplete="address-level2"
                aria-invalid={Boolean(errors.location)}
                placeholder="e.g. Durbanville, Claremont, Century City"
                className={inputBase}
                {...register("location")}
              />
              <FieldError id="quote-location-error" message={errors.location?.message} />
            </div>
          </div>

          {/* Row 3: Property Type & Preferred Date */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="quote-property" className={labelBase}>
                Property / Business Type <span className="text-brand-orange-cta">*</span>
              </label>
              <select
                aria-describedby={errors.propertyType ? "quote-property-error" : undefined}
                aria-invalid={Boolean(errors.propertyType)}
                id="quote-property"
                className={inputBase}
                {...register("propertyType")}
              >
                <option value="Residential Home">Residential Home</option>
                <option value="Commercial / Office">Commercial / Office</option>
                <option value="Estate / Complex">Estate / Complex</option>
              </select>
              <FieldError id="quote-property-error" message={errors.propertyType?.message} />
            </div>

            <div>
              <label htmlFor="quote-date" className={labelBase}>
                Preferred Date{" "}
                <span className="font-normal text-[#6B7280]">(optional)</span>
              </label>
              <input
                aria-describedby={errors.preferredDate ? "quote-date-error" : undefined}
                aria-invalid={Boolean(errors.preferredDate)}
                id="quote-date"
                type="date"
                className={inputBase}
                {...register("preferredDate")}
              />
              <FieldError id="quote-date-error" message={errors.preferredDate?.message} />
            </div>
          </div>

          {/* Row 4: Scope of Work */}
          <div>
            <label htmlFor="quote-scope" className={labelBase}>
              {selectedServices.length ? "Additional job details (optional)" : "Scope of Work *"}
            </label>
            <textarea
              id="quote-scope"
              rows={3}
              aria-invalid={Boolean(errors.scope)}
              aria-describedby={errors.scope ? "quote-scope-error" : undefined}
              placeholder="Briefly describe what you need done (e.g. lawn & tree felling, 2-bedroom move, full garage clear-out)..."
              className={inputBase}
              {...register("scope")}
            />
            <FieldError id="quote-scope-error" message={errors.scope?.message} />
          </div>

          <div className="rounded-lg border border-dashed border-[#D8D1C6] bg-canvas/55 px-3.5 py-3 text-xs text-muted">
            <p className="font-semibold text-brand-brown-dark">Have site photos?</p>
            <p className="mt-1">Photos are not uploaded through this form. Submit your quote, then use WhatsApp to send them with your reference number.</p>
          </div>

          <div>
            <label className="flex items-start gap-2.5 text-xs text-muted cursor-pointer">
              <input
                aria-describedby={errors.popiaConsent ? "servicequote-popiaConsent-error" : undefined}
                id="servicequote-popiaConsent"
                type="checkbox"
                aria-invalid={Boolean(errors.popiaConsent)}
                className="mt-0.5 h-4 w-4 rounded border-[#D8D1C6] accent-brand-orange-cta"
                {...register("popiaConsent")}
              />
              <span>
                I consent to Old School using these details to prepare my quote in line with the{" "}
                <Link
                  href="/privacy"
                  className="font-semibold text-brand-brown underline underline-offset-2 hover:text-brand-orange-cta"
                >
                  POPIA Privacy Notice
                </Link>
                . *
              </span>
            </label>
            <FieldError id="servicequote-popiaConsent-error" message={errors.popiaConsent?.message} />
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
              <MessageCircle className="h-4 w-4 shrink-0 text-brand-green" strokeWidth={1.9} />
              <span>WhatsApp Quote</span>
            </MagneticButton>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
