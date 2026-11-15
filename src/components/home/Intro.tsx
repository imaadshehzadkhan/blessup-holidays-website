"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { photos, stats } from "@/lib/data";
import { Counter, Reveal, ScrollHighlight, SplitWords } from "../ui/motion";
import { ButtonLink } from "../ui/buttons";
import { ChinarLeaf, Flourish } from "../ui/icons";

export default function Intro() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [120, -120]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-60, 160]);
  const rot = useTransform(scrollYProgress, [0, 1], [-20, 60]);
  const clip = useTransform(scrollYProgress, [0.05, 0.4], ["inset(18% 18% 18% 18% round 200px)", "inset(0% 0% 0% 0% round 200px)"]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-cream-100 py-28 sm:py-36">
      <motion.div style={{ rotate: rot }} className="pointer-events-none absolute -left-24 top-20 text-pine-900/[.04]" aria-hidden="true">
        <ChinarLeaf veins={false} size={380} />
      </motion.div>

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow text-gold-600">Welcome to Blessup Holidays</p>
          </Reveal>
          <h2 className="mt-5 font-display text-5xl font-medium leading-[1.02] text-pine-900 sm:text-6xl lg:text-7xl">
            <SplitWords text="Kashmir, the way" />{" "}
            <SplitWords text="locals know it." wordClassName="italic text-lake-600" delay={0.2} />
          </h2>
          <ScrollHighlight
            className="mt-10 font-display text-2xl leading-snug text-pine-900 sm:text-[2rem]"
            text="We are a Kashmir-born travel company that turns your dream of the valley into a seamless journey — from the first WhatsApp message to the last cup of kahwa on your houseboat. Every itinerary is personal, every stay handpicked, every road one we know by heart."
          />
          <Reveal delay={0.1} className="mt-10 flex flex-wrap items-center gap-6">
            <ButtonLink href="/about" variant="dark">Our story</ButtonLink>
            <Flourish className="justify-start" />
          </Reveal>

          <div className="mt-16 grid grid-cols-2 gap-8 border-t border-pine-900/10 pt-10 sm:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <Counter to={s.value} suffix={s.suffix} className="block font-display text-5xl font-semibold text-pine-800" />
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-pine-900/60">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="relative h-[560px] sm:h-[640px] lg:col-span-5">
          <motion.div style={{ y: y1, clipPath: clip }} className="absolute right-0 top-0 h-[78%] w-[78%] overflow-hidden" data-cursor="view">
            <Image src={photos.shikaraLeaves} alt="Shikara gliding through autumn chinar leaves" fill sizes="(min-width:1024px) 35vw, 80vw" className="object-cover" />
          </motion.div>
          <motion.div style={{ y: y2 }} className="absolute bottom-0 left-0 h-[46%] w-[52%] overflow-hidden rounded-[2rem] border-[6px] border-cream-100 shadow-2xl">
            <Image src={photos.floatingMarket} alt="Floating vegetable market on Dal Lake" fill sizes="(min-width:1024px) 22vw, 50vw" className="object-cover" />
          </motion.div>
          <div className="absolute bottom-[38%] right-[-8px] z-10 grid size-28 place-items-center rounded-full bg-pine-900 text-center text-cream-50 shadow-xl sm:right-[-24px]">
            <div>
              <span className="block font-display text-3xl font-semibold text-gold-400">100%</span>
              <span className="text-[9px] uppercase tracking-[0.2em]">Local team</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
