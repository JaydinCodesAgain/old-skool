"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { FaWhatsapp } from "react-icons/fa6";
import { SITE_CONFIG } from "@/data/site-config";
import { trackEvent } from "@/lib/analytics";
import { SPRING_PHYSICS } from "@/components/motion/MotionPrimitives";

export function FloatingWhatsApp() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    let shown = false;

    const triggerShow = () => {
      if (shown) return;
      shown = true;
      timer = setTimeout(() => setVisible(true), 1500);
    };

    const onScroll = () => {
      if (window.scrollY > 40) {
        triggerShow();
      }
    };

    // Also reveal gently after 2.8s even on short viewports so learners always see it
    const fallbackTimer = setTimeout(() => setVisible(true), 2800);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (timer) clearTimeout(timer);
      clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={SITE_CONFIG.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Let's chat with ${SITE_CONFIG.contact.founderName} on WhatsApp`}
          title="Chat on WhatsApp"
          onClick={() =>
            trackEvent("whatsapp_cta_click", {
              sourcePage: pathname || "/",
            })
          }
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.9 }}
          whileHover={{ y: -3, scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          transition={SPRING_PHYSICS}
          className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 inline-flex size-12 items-center justify-center rounded-full border border-white/25 bg-brand-green text-sm font-bold text-white shadow-lg shadow-black/25 transition-colors hover:bg-[#087853] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange sm:right-6 sm:bottom-6 sm:w-auto sm:gap-2 sm:pr-4 sm:pl-3"
        >
          <FaWhatsapp aria-hidden="true" className="size-6 shrink-0" />
          <span className="hidden sm:inline">Let&apos;s chat</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
