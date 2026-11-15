"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { Compass, HeartHandshake, Headphones, BadgeIndianRupee } from "lucide-react";
import { photos } from "@/lib/data";
import { Reveal, SplitWords } from "../ui/motion";

const reasons = [
  {
    icon: Compass,
    title: "Born & raised in Kashmir",
    text: "Our team grew up on these roads. We know which meadow is quiet at noon, which houseboat serves the best kahwa and when the gondola queue is shortest.",
    image: photos.boatman,
    color: "bg-pine-900",
  },
  {
    icon: HeartHandshake,
    title: "Handpicked stays",
    text: "Every houseboat, hotel and cottage is personally inspected — clean rooms, warm hosts, great views. No surprises on arrival.",
    image: photos.lakeHouses,
    color: "bg-lake-700",
  },
  {
    icon: BadgeIndianRupee,
    title: "Honest, tailored pricing",
    text: "Transparent quotes built around your budget, with no hidden charges. Change hotels, add days or swap destinations — it's your trip.",
    image: photos.pahalgamCottage,
    color: "bg-pine-800",
  },
  {
    icon: Headphones,
    title: "24×7 on-trip support",
    text: "From airport pick-up to the final drop, a real person is a WhatsApp message or call away — day or night.",
    image: photos.sonamargHorse,
    color: "bg-[#2b4a5a]",
  },
];

function Card({ i, progress, total, r }: { i: number; progress: MotionValue<number>; total: number; r: (typeof reasons)[number] }) {
  const start = i / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - i) * 0.05]);
  const Icon = r.icon;
  return (
    <div className="sticky flex h-screen items-center justify-center px-5 sm:px-8" style={{ top: i * 24 }}>
      <motion.article
        style={{ scale }}
        className={`relative grid w-full max-w-6xl origin-top overflow-hidden rounded-[2rem] text-cream-50 shadow-2xl md:h-[62vh] md:grid-cols-2 ${r.color}`}
      >
        <div className="flex flex-col justify-between p-8 sm:p-12">
          <div className="flex items-center justify-between">
            <span className="grid size-14 place-items-center rounded-2xl bg-cream-50/10 text-gold-300 ring-1 ring-cream-50/15">
              <Icon size={26} />
            </span>
            <span className="font-display text-6xl font-light text-cream-50/20">0{i + 1}</span>
          </div>
          <div className="mt-10">
            <h3 className="font-display text-4xl font-medium sm:text-5xl">{r.title}</h3>
            <p className="mt-5 max-w-md leading-relaxed text-cream-50/75">{r.text}</p>
          </div>
        </div>
        <div className="relative h-64 md:h-full">
          <Image src={r.image} alt="" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
        </div>
      </motion.article>
    </div>
  );
}

/** Stacking cards: each reason slides over the last as you scroll. */
export default function WhyUs() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section className="relative bg-cream-200/60 pt-28 sm:pt-36" aria-labelledby="why-heading">
      <div className="mx-auto max-w-7xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="eyebrow text-gold-600">Why Blessup Holidays</p>
        </Reveal>
        <h2 id="why-heading" className="mx-auto mt-4 max-w-3xl font-display text-5xl font-medium leading-[1.02] text-pine-900 sm:text-6xl">
          <SplitWords text="Travel with people" /> <SplitWords text="who call it home" wordClassName="italic text-lake-600" delay={0.2} />
        </h2>
      </div>
      <div ref={ref} className="relative mt-4">
        {reasons.map((r, i) => (
          <Card key={r.title} i={i} r={r} progress={scrollYProgress} total={reasons.length} />
        ))}
      </div>
    </section>
  );
}
