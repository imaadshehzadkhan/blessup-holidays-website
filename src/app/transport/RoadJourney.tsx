"use client";

import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { Reveal } from "@/components/ui/motion";

// The Srinagar → Leh highway, drawn as a winding road. Stops sit on the path's anchor points.
const ROAD = "M 40 200 C 140 200, 160 80, 260 80 S 380 220, 480 200 S 600 60, 720 90 S 840 230, 940 200 S 1080 70, 1160 100";
const stops = [
  { x: 40, y: 200, name: "Srinagar", note: "1,585 m" },
  { x: 260, y: 80, name: "Sonamarg", note: "2,800 m" },
  { x: 480, y: 200, name: "Zoji La", note: "3,528 m" },
  { x: 720, y: 90, name: "Kargil", note: "2,676 m" },
  { x: 940, y: 200, name: "Lamayuru", note: "Moonland" },
  { x: 1160, y: 100, name: "Leh", note: "3,500 m" },
];

/** As you scroll, the road draws itself and a car drives from Srinagar to Leh. */
export default function RoadJourney() {
  const ref = useRef<HTMLElement>(null);
  const path = useRef<SVGPathElement>(null);
  const car = useRef<SVGGElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const progress = useSpring(useTransform(scrollYProgress, [0.05, 0.9], [0, 1], { clamp: true }), { stiffness: 120, damping: 30 });

  useMotionValueEvent(progress, "change", (p) => {
    const el = path.current;
    if (!el || !car.current) return;
    const len = el.getTotalLength();
    const a = el.getPointAtLength(p * len);
    const b = el.getPointAtLength(Math.min(len, p * len + 1));
    const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
    car.current.setAttribute("transform", `translate(${a.x} ${a.y}) rotate(${angle})`);
  });

  return (
    <section ref={ref} className="relative bg-pine-950 text-cream-50 md:h-[240vh]" aria-labelledby="road-heading">
      <div className="mx-auto flex max-w-7xl flex-col justify-center px-5 py-24 sm:px-8 md:sticky md:top-0 md:h-screen md:py-0">
        <Reveal>
          <p className="eyebrow text-gold-400">Signature route</p>
          <h2 id="road-heading" className="mt-4 font-display text-5xl font-medium leading-[1] sm:text-6xl">
            Srinagar <span className="italic text-gold-400">to</span> Leh
          </h2>
          <p className="mt-5 max-w-xl text-cream-50/70">
            Around 420 km and two unforgettable days over Zoji La and Fotu La. Our mountain-trained drivers have done this road hundreds of times.
          </p>
        </Reveal>

        {/* desktop: scroll-driven road */}
        <svg viewBox="0 0 1200 290" className="mt-14 hidden w-full overflow-visible md:block" role="img" aria-label="Route map from Srinagar via Sonamarg, Zoji La, Kargil and Lamayuru to Leh">
          <path d={ROAD} fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="18" strokeLinecap="round" />
          <path d={ROAD} fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="10 12" />
          <motion.path
            ref={path}
            d={ROAD}
            fill="none"
            stroke="var(--color-gold-500)"
            strokeWidth="4"
            strokeLinecap="round"
            style={{ pathLength: progress }}
          />
          {stops.map((s, i) => {
            const above = s.y > 150;
            return (
              <g key={s.name}>
                <circle cx={s.x} cy={s.y} r="9" fill="var(--color-pine-950)" stroke="var(--color-gold-400)" strokeWidth="3" />
                <text x={s.x} y={above ? s.y + 44 : s.y - 40} textAnchor={i === 0 ? "start" : i === stops.length - 1 ? "end" : "middle"} className="fill-cream-50 font-display text-[26px]">
                  {s.name}
                </text>
                <text x={s.x} y={above ? s.y + 66 : s.y - 18} textAnchor={i === 0 ? "start" : i === stops.length - 1 ? "end" : "middle"} className="fill-gold-300 text-[13px] tracking-[0.2em] uppercase">
                  {s.note}
                </text>
              </g>
            );
          })}
          {/* the car */}
          <g ref={car} transform="translate(40 200)">
            <g transform="translate(-22 -13)">
              <rect x="0" y="4" width="44" height="18" rx="7" fill="var(--color-gold-500)" />
              <path d="M8 5 L13 -4 H31 L37 5 Z" fill="var(--color-gold-400)" />
              <rect x="15" y="-2" width="7" height="6" rx="1.5" fill="var(--color-pine-900)" />
              <rect x="24" y="-2" width="7" height="6" rx="1.5" fill="var(--color-pine-900)" />
              <circle cx="11" cy="22" r="5" fill="var(--color-pine-900)" stroke="var(--color-cream-50)" strokeWidth="2" />
              <circle cx="33" cy="22" r="5" fill="var(--color-pine-900)" stroke="var(--color-cream-50)" strokeWidth="2" />
            </g>
          </g>
        </svg>

        {/* mobile: simple vertical route */}
        <ol className="mt-12 space-y-0 md:hidden">
          {stops.map((s, i) => (
            <Reveal as="li" key={s.name} delay={i * 0.06} className="relative flex gap-5 pb-8 pl-1 last:pb-0">
              {i < stops.length - 1 && <span className="absolute left-[11px] top-6 h-full w-px bg-gold-500/40" />}
              <span className="relative mt-1 size-[22px] shrink-0 rounded-full border-[3px] border-gold-400 bg-pine-950" />
              <span>
                <span className="block font-display text-3xl">{s.name}</span>
                <span className="text-xs uppercase tracking-[0.2em] text-gold-300">{s.note}</span>
              </span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
