"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { photos } from "@/lib/data";
import { site } from "@/lib/site";
import { CallButton, WhatsAppButton } from "./ui/buttons";
import { Magnetic, SplitWords } from "./ui/motion";
import FallingLeaves from "./FallingLeaves";

export default function FinalCta({ image = photos.canal }: { image?: string }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-pine-950 py-36 text-center text-cream-50 sm:py-48">
      <motion.div style={{ y }} className="absolute -inset-y-[20%] inset-x-0">
        <Image src={image} alt="" fill sizes="100vw" className="object-cover opacity-45" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-pine-950 via-pine-950/40 to-pine-950" />
      <FallingLeaves count={8} />
      <div className="relative mx-auto max-w-4xl px-5">
        <p className="eyebrow text-gold-300">Your Kashmir story begins here</p>
        <h2 className="mt-6 font-display text-5xl font-medium leading-[1] sm:text-7xl lg:text-8xl">
          <SplitWords text="Ready to see" /> <SplitWords text="paradise?" wordClassName="italic text-gold-gradient" delay={0.2} />
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-cream-50/80">
          Tell us your dates and dream — {site.contactPerson} and the Blessup team will send you a personalised plan.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Magnetic>
            <WhatsAppButton>Chat on WhatsApp</WhatsAppButton>
          </Magnetic>
          <Magnetic>
            <CallButton variant="ghost" className="text-cream-50" />
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
