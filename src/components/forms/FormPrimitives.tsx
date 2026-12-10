"use client";
import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { AlertCircle, CheckCircle2, MessageCircle } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SITE_CONFIG } from "@/data/site-config";
import { SPRING_PHYSICS } from "@/components/motion/MotionPrimitives";

export const inputBase =
  "w-full min-h-11 rounded-lg border border-[#D8D1C6] bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-[#6B7280]/75 shadow-2xs transition-colors focus:border-brand-orange-cta focus:outline-none focus:ring-2 focus:ring-brand-orange-cta/15";

export const labelBase = "block text-xs font-semibold text-brand-brown-dark mb-1.5";

export function FieldError({ message, id }: { message?: string; id?: string }) {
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

export function SuccessPanel({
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
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => { panel.current?.focus(); }, []);
  return (
    <motion.div
      ref={panel}
      tabIndex={-1}
      role="status"
      aria-live="polite"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={SPRING_PHYSICS}
      className="rounded-2xl border border-brand-green/30 bg-brand-green-soft p-6 text-center"
    >
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-green text-white shadow-lg shadow-brand-green/30">
        <CheckCircle2 className="h-7 w-7" strokeWidth={1.75} />
      </div>
      <h3 className="mt-4 font-display text-2xl font-bold text-ink">
        {title}
      </h3>
      {referenceId && (
        <p className="mt-2 inline-flex items-center rounded-full bg-white px-3 py-1 text-xs font-bold text-brand-green border border-brand-green/20">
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
          className="rounded-xl px-4 py-2 text-xs font-semibold text-brand-brown underline underline-offset-4 hover:text-brand-orange-cta cursor-pointer"
        >
          Submit another entry
        </button>
      </div>
    </motion.div>
  );
}
