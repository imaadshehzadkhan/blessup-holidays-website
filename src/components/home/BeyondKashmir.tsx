"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { ArrowUpRight, Plane } from "lucide-react";
import { beyond } from "@/lib/data";
import { Reveal, SplitWords } from "../ui/motion";

/** Ladakh and international holidays as expanding panels (desktop) or a swipeable row (mobile). */
export default function BeyondKashmir() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const planeX = useTransform(scrollYProgress, [0.1, 0.7], ["-10%", "110%"]);
  const planeY = useTransform(scrollYProgress, [0.1, 0.4, 0.7], ["30px", "-10px", "20px"]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-cream-200/60 py-28 sm:py-36" aria-labelledby="beyond-heading">
      {/* a little plane flies across as you scroll */}
      <motion.div style={{ x: planeX, y: planeY }} className="pointer-events-none absolute left-0 top-16 hidden w-full md:block" aria-hidden="true">
        <span className="flex w-max items-center gap-3 text-gold-600/70">
          <span className="h-px w-40 bg-[repeating-linear-gradient(90deg,currentColor_0_8px,transparent_8px_16px)]" />
          <Plane size={22} className="rotate-45" />
        </span>
      </motion.div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Reveal>
              <p className="eyebrow text-gold-600">Beyond the valley</p>
            </Reveal>
            <h2 id="beyond-heading" className="mt-4 max-w-2xl font-display text-5xl font-medium leading-[1.02] text-pine-900 sm:text-6xl">
              <SplitWords text="Ladakh &" /> <SplitWords text="the world" wordClassName="italic text-lake-600" delay={0.15} />
            </h2>
          </div>
          <Reveal delay={0.2} className="max-w-sm text-pine-900/70">
            The same Blessup care, further away — high-altitude road trips to Leh and handpicked holidays in Vietnam, Malaysia and Mauritius.
          </Reveal>
        </div>

        <div className="no-scrollbar -mx-5 mt-14 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 md:mx-0 md:h-[560px] md:overflow-visible md:px-0">
          {beyond.map((b, i) => {
            const open = active === i;
            return (
              <motion.div
                key={b.slug}
                initial={{ opacity: 0, y: 70, clipPath: "inset(18% 0% 0% 0% round 2rem)" }}
                whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0% round 2rem)" }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`relative h-[460px] w-[78vw] shrink-0 snap-center overflow-hidden rounded-[2rem] transition-[flex-grow] duration-700 ease-[var(--ease-silk)] md:h-full md:w-auto md:min-w-0 md:shrink md:basis-0 ${
                  open ? "md:grow-[3.2]" : "md:grow"
                }`}
              >
                <Link href={`/packages/${b.slug}`} className="group absolute inset-0 block" data-cursor="view" aria-label={`${b.name} holiday — ${b.note}`}>
                  <Image
                    src={b.image}
                    alt={`${b.name} — ${b.note}`}
                    fill
                    sizes="(min-width:768px) 55vw, 80vw"
                    className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-silk)] group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-pine-950/90 via-pine-950/20 to-transparent" />
                  <span className="absolute left-6 top-6 font-display text-6xl font-light text-cream-50/30">0{i + 1}</span>
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-7 text-cream-50">
                    <span className="min-w-0">
                      <span className={`eyebrow block text-gold-300 transition-opacity duration-500 ${open ? "md:opacity-100" : "md:opacity-0"}`}>{b.note}</span>
                      <span className={`mt-2 block whitespace-nowrap font-display font-medium leading-none transition-all duration-700 ${open ? "text-5xl" : "text-5xl md:text-3xl"}`}>
                        {b.name}
                      </span>
                    </span>
                    <span
                      className={`grid size-12 shrink-0 place-items-center rounded-full bg-gold-500 text-pine-950 transition-all duration-500 group-hover:rotate-45 ${
                        open ? "md:scale-100 md:opacity-100" : "md:scale-50 md:opacity-0"
                      }`}
                    >
                      <ArrowUpRight size={20} />
                    </span>
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
