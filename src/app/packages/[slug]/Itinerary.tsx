"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import type { ItineraryDay } from "@/lib/data";

export default function Itinerary({ days }: { days: ItineraryDay[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });

  return (
    <div className="mt-20">
      <p className="eyebrow text-gold-600">Day-by-day itinerary</p>
      <h2 className="mt-3 font-display text-5xl font-medium text-pine-900">Your journey</h2>
      <ol ref={ref} className="relative mt-12 space-y-10 pl-16">
        <span className="absolute bottom-2 left-[22px] top-2 w-px bg-pine-900/10" aria-hidden="true" />
        <motion.span style={{ scaleY }} className="absolute bottom-2 left-[22px] top-2 w-px origin-top bg-gold-500" aria-hidden="true" />
        {days.map((d, i) => (
          <motion.li
            key={d.title}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <motion.span
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.1 }}
              className="absolute -left-16 top-0 grid size-11 place-items-center rounded-full bg-pine-900 font-caps text-xs font-semibold text-gold-300 ring-[6px] ring-cream-100"
            >
              {String(i + 1).padStart(2, "0")}
            </motion.span>
            <p className="text-xs uppercase tracking-[0.25em] text-lake-600">Day {i + 1}</p>
            <h3 className="mt-1 font-display text-3xl font-semibold text-pine-900">{d.title}</h3>
            <p className="mt-3 max-w-2xl leading-relaxed text-pine-900/70">{d.detail}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
