"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Snowflake } from "lucide-react";
import { photos } from "@/lib/data";
import { packageWaMessage } from "@/lib/site";
import { ButtonLink, WhatsAppButton } from "../ui/buttons";
import { SplitWords } from "../ui/motion";

/** Seasonal highlight: the image window opens to full-bleed as you scroll. */
export default function SeasonalOffer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const inset = useTransform(scrollYProgress, [0, 0.85], [14, 0]);
  const radius = useTransform(scrollYProgress, [0, 0.85], [48, 0]);
  const clipPath = useTransform([inset, radius], ([i, r]) => `inset(${i}% ${i}% ${i}% ${i}% round ${r}px)`);
  const scale = useTransform(scrollYProgress, [0, 1], [1.3, 1]);
  const textY = useTransform(scrollYProgress, [0.3, 1], [80, 0]);
  const textOpacity = useTransform(scrollYProgress, [0.35, 0.8], [0, 1]);

  return (
    <section ref={ref} className="relative h-[180vh] bg-cream-100" aria-labelledby="offer-heading">
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div style={{ clipPath }} className="absolute inset-0">
          <motion.div style={{ scale }} className="absolute inset-0">
            <Image src={photos.snowField} alt="Snow-covered pine forest in Gulmarg" fill sizes="100vw" className="object-cover" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-pine-950/85 via-pine-950/45 to-transparent" />

          <motion.div style={{ y: textY, opacity: textOpacity }} className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-8 text-cream-50 sm:px-12">
            <span className="inline-flex w-max items-center gap-2 rounded-full bg-gold-500 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-pine-950">
              <Snowflake size={14} className="animate-spin-slow" /> Seasonal highlight · Winter 2026–27
            </span>
            <h2 id="offer-heading" className="mt-6 max-w-3xl font-display text-5xl font-medium leading-[0.98] sm:text-7xl lg:text-8xl">
              <SplitWords text="Winter Wonderland" /> <SplitWords text="in Gulmarg" wordClassName="italic text-gold-300" delay={0.15} />
            </h2>
            <p className="mt-6 max-w-lg text-cream-50/85 sm:text-lg">
              Fresh powder, the Apharwat gondola, sledge rides and cosy nights by the bukhari. Limited early-booking slots for the snow season — reserve yours on WhatsApp.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <WhatsAppButton message={packageWaMessage("Winter Wonderland Gulmarg", "3 Nights / 4 Days")}>Reserve snow dates</WhatsAppButton>
              <ButtonLink href="/packages/winter-wonderland-gulmarg" variant="ghost" className="text-cream-50">
                See itinerary
              </ButtonLink>
            </div>
          </motion.div>
          {/* snow */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            {Array.from({ length: 40 }).map((_, i) => (
              <motion.span
                key={i}
                className="absolute size-1.5 rounded-full bg-white/80"
                style={{ left: `${(i * 37) % 100}%`, top: "-2%" }}
                animate={{ y: ["0vh", "105vh"], x: [0, (i % 2 ? 1 : -1) * 30, 0] }}
                transition={{ duration: 8 + (i % 7), delay: (i * 0.37) % 8, repeat: Infinity, ease: "linear" }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
