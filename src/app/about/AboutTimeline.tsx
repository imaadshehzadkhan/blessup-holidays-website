"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { CalendarCheck, MessageCircle, Map, PlaneLanding } from "lucide-react";
import { Reveal, SplitWords } from "@/components/ui/motion";

const steps = [
  { icon: MessageCircle, title: "Say hello on WhatsApp", text: "Share your dates, number of travellers and the kind of trip you dream of." },
  { icon: Map, title: "Get a personal itinerary", text: "We craft a day-by-day plan with handpicked stays and a clear, honest quote." },
  { icon: CalendarCheck, title: "Fine-tune & confirm", text: "Tweak hotels, add experiences or change the pace until it feels just right." },
  { icon: PlaneLanding, title: "Arrive & relax", text: "We meet you at Srinagar airport and stay with you — on call 24×7 — until you fly home." },
];

/** How a trip comes together, with a gold line that draws itself on scroll. */
export default function AboutTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });

  return (
    <section className="bg-pine-950 py-28 text-cream-50 sm:py-36">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="text-center">
          <Reveal>
            <p className="eyebrow text-gold-400">How it works</p>
          </Reveal>
          <h2 className="mt-4 font-display text-5xl font-medium leading-[1.02] sm:text-6xl">
            <SplitWords text="From first message" /> <SplitWords text="to final goodbye" wordClassName="italic text-gold-400" delay={0.15} />
          </h2>
        </div>

        <div ref={ref} className="relative mt-20">
          <div className="absolute bottom-0 left-6 top-0 w-px bg-cream-50/10 md:left-1/2" aria-hidden="true" />
          <motion.div style={{ scaleY }} className="absolute bottom-0 left-6 top-0 w-px origin-top bg-gold-500 md:left-1/2" aria-hidden="true" />
          <ol className="space-y-16">
            {steps.map((s, i) => (
              <li key={s.title} className={`relative grid items-center gap-6 pl-20 md:grid-cols-2 md:pl-0 ${i % 2 ? "" : "md:[&>div]:col-start-2"}`}>
                <motion.span
                  initial={{ scale: 0, rotate: -90 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true, margin: "-20% 0px" }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className="absolute left-0 top-0 grid size-12 place-items-center rounded-full bg-gold-500 text-pine-950 ring-8 ring-pine-950 md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                >
                  <s.icon size={20} />
                </motion.span>
                <motion.div
                  initial={{ opacity: 0, x: i % 2 ? -60 : 60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-15% 0px" }}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  className={`rounded-3xl bg-pine-900 p-8 ring-1 ring-cream-50/10 ${i % 2 ? "md:mr-14 md:text-right" : "md:ml-14"}`}
                >
                  <p className="font-caps text-xs tracking-[0.3em] text-gold-400">Step 0{i + 1}</p>
                  <h3 className="mt-3 font-display text-3xl">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream-50/70">{s.text}</p>
                </motion.div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
