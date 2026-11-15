"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { gallery } from "@/lib/data";
import { ButtonLink } from "../ui/buttons";
import { SplitWords } from "../ui/motion";

/** Two photo rows sliding in opposite directions with scroll. */
export default function GalleryRows() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], ["5%", "-35%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-35%", "5%"]);
  const rowA = gallery.slice(0, 8);
  const rowB = gallery.slice(8, 16);

  return (
    <section ref={ref} className="relative overflow-hidden bg-pine-950 py-28 text-cream-50 sm:py-36" aria-labelledby="gal-heading">
      <div className="mx-auto mb-16 flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-end">
        <h2 id="gal-heading" className="font-display text-5xl font-medium leading-[1.02] sm:text-6xl">
          <SplitWords text="Moments from" /> <br />
          <SplitWords text="the valley" wordClassName="italic text-gold-400" delay={0.15} />
        </h2>
        <ButtonLink href="/gallery" variant="light">Open gallery</ButtonLink>
      </div>

      <motion.div style={{ x: x1 }} className="flex w-max gap-5">
        {rowA.map((g) => (
          <div key={g.src} className="relative h-56 w-80 shrink-0 overflow-hidden rounded-3xl bg-pine-800 sm:h-72 sm:w-[26rem]" data-cursor="view">
            <Image src={g.src} alt={g.alt} fill sizes="420px" className="object-cover transition-transform duration-1000 hover:scale-110" />
          </div>
        ))}
      </motion.div>
      <motion.div style={{ x: x2 }} className="mt-5 flex w-max gap-5">
        {rowB.map((g) => (
          <div key={g.src} className="relative h-56 w-80 shrink-0 overflow-hidden rounded-3xl bg-pine-800 sm:h-72 sm:w-[26rem]" data-cursor="view">
            <Image src={g.src} alt={g.alt} fill sizes="420px" className="object-cover transition-transform duration-1000 hover:scale-110" />
          </div>
        ))}
      </motion.div>
    </section>
  );
}
