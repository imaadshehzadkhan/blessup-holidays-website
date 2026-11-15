"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useState } from "react";
import { ArrowUp, Phone } from "lucide-react";
import { WhatsAppIcon } from "./ui/icons";
import { defaultWaMessage, site, waLink } from "@/lib/site";
import { useLenis } from "./SmoothScroll";

export default function FloatingActions() {
  const { scrollYProgress, scrollY } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const [showTop, setShowTop] = useState(false);
  const [hint, setHint] = useState(true);
  const lenis = useLenis();

  useMotionValueEvent(scrollY, "change", (y) => setShowTop(y > 900));

  return (
    <>
      {/* reading progress */}
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-gold-600 via-gold-400 to-lake-500"
        style={{ scaleX: bar }}
      />

      <div className="fixed bottom-5 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-7 sm:right-6">
        <AnimatePresence>
          {showTop && (
            <motion.button
              key="top"
              type="button"
              aria-label="Back to top"
              onClick={() => (lenis ? lenis.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: "smooth" }))}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="relative grid size-12 place-items-center rounded-full bg-cream-50 text-pine-900 shadow-lg ring-1 ring-pine-900/10"
            >
              <svg className="absolute inset-0 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
                <motion.circle cx="24" cy="24" r="22" fill="none" stroke="var(--color-gold-500)" strokeWidth="2" style={{ pathLength: bar }} />
              </svg>
              <ArrowUp size={18} />
            </motion.button>
          )}
        </AnimatePresence>

        <motion.a
          href={`tel:${site.phones[0].raw}`}
          aria-label={`Call ${site.phones[0].label}`}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.6, type: "spring" }}
          className="grid size-12 place-items-center rounded-full bg-pine-900 text-cream-50 shadow-lg shadow-pine-950/30 transition-transform hover:scale-110"
        >
          <Phone size={19} />
        </motion.a>

        <div className="relative flex items-center">
          <AnimatePresence>
            {hint && (
              <motion.button
                type="button"
                onClick={() => setHint(false)}
                initial={{ opacity: 0, x: 20, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 20, scale: 0.9 }}
                transition={{ delay: 3, duration: 0.6 }}
                className="absolute right-[72px] hidden w-max rounded-2xl rounded-br-sm bg-cream-50 px-4 py-2.5 text-left text-sm text-pine-900 shadow-xl ring-1 ring-pine-900/10 sm:block"
              >
                <span className="block font-semibold">Planning a Kashmir trip? 🏔️</span>
                <span className="text-pine-900/70">Chat with us on WhatsApp</span>
              </motion.button>
            )}
          </AnimatePresence>
          <motion.a
            href={waLink(defaultWaMessage)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 1.4, type: "spring", stiffness: 200, damping: 14 }}
            className="relative grid size-[60px] place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-[#25D366]/40 transition-transform hover:scale-110"
          >
            <span className="absolute inset-0 animate-ping-slow rounded-full bg-[#25D366]/50" aria-hidden="true" />
            <WhatsAppIcon size={30} className="relative" />
          </motion.a>
        </div>
      </div>
    </>
  );
}
