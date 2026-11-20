"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { CalendarDays, MapPin, Users } from "lucide-react";
import { photos, destinations } from "@/lib/data";
import { waLink } from "@/lib/site";
import FallingLeaves from "../FallingLeaves";
import { useIntroDone } from "../Preloader";
import { ButtonLink, WhatsAppButton } from "../ui/buttons";
import { Magnetic } from "../ui/motion";
import { WhatsAppIcon } from "../ui/icons";

const silk = [0.22, 1, 0.36, 1] as const;

function Line({ children, delay, ready, className = "" }: { children: React.ReactNode; delay: number; ready: boolean; className?: string }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className={`block ${className}`}
        initial={{ y: "115%", rotate: 3 }}
        animate={ready ? { y: "0%", rotate: 0 } : undefined}
        transition={{ duration: 1.3, ease: silk, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const ready = useIntroDone();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const farY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const nearY = useTransform(scrollYProgress, [0, 1], ["0%", "-28%"]);

  const [dest, setDest] = useState("Srinagar");
  const [month, setMonth] = useState("");
  const [pax, setPax] = useState("2 Adults");

  const quickMsg = `Hello Blessup Holidays! 👋\n\nI'd like a trip quote.\n• Destination: ${dest}\n• Travel month: ${month || "Flexible"}\n• Travellers: ${pax}\n\nPlease share the best package.`;

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[680px] overflow-hidden bg-pine-950 text-cream-50">
      <motion.div className="absolute inset-0" style={{ y: bgY, scale: bgScale }}>
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.25 }}
          animate={ready ? { scale: 1 } : undefined}
          transition={{ duration: 2.8, ease: silk }}
        >
          <Image
            src={photos.heroHouseboat}
            alt="Houseboat on Dal Lake with snow-capped mountains, Srinagar"
            fill
            preload
            sizes="100vw"
            quality={85}
            className="object-cover"
          />
        </motion.div>
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-pine-950/70 via-pine-950/25 to-pine-950/80" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_60%,transparent_20%,rgba(8,36,28,.55)_80%)]" />

      <FallingLeaves count={16} />

      {/* Layered mountain silhouettes that separate as you scroll */}
      <motion.svg style={{ y: farY }} className="absolute inset-x-0 bottom-0 h-[34%] w-full text-lake-700/55" viewBox="0 0 1440 320" preserveAspectRatio="none" aria-hidden="true">
        <path fill="currentColor" d="M0 230 140 140l90 60 140-120 120 90 80-50 150 110 110-80 130 70 120-110 140 100 100-40 120 70v120H0z" />
      </motion.svg>
      <motion.svg style={{ y: nearY }} className="absolute inset-x-0 -bottom-px h-[22%] w-full text-cream-100" viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true">
        <path fill="currentColor" d="M0 120c120-30 220-70 360-40s250 70 400 40 260-90 400-70 200 50 280 30v120H0z" />
      </motion.svg>

      <motion.div style={{ y: textY, opacity: textOpacity }} className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-5 pb-28 pt-28 sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1, ease: silk, delay: 0.1 }}
          className="eyebrow flex items-center gap-3 text-gold-200"
        >
          <span className="h-px w-10 bg-gold-400" /> Blessup Holidays · Explore Kashmir
        </motion.p>

        <h1 className="mt-6 max-w-5xl font-display text-[clamp(3rem,9vw,8.5rem)] font-medium leading-[0.92] tracking-[-0.01em]">
          <Line ready={ready} delay={0.2}>Discover the</Line>
          <Line ready={ready} delay={0.32} className="italic">
            <span className="text-gold-gradient pr-4">Paradise</span>
            <span className="font-light">on Earth</span>
          </Line>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1.1, ease: silk, delay: 0.6 }}
          className="mt-7 max-w-xl text-base leading-relaxed text-cream-50/85 sm:text-lg"
        >
          Houseboats on Dal Lake, gondolas over Gulmarg, golden meadows in Sonamarg — handcrafted Kashmir holidays planned by people who call the valley home.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1.1, ease: silk, delay: 0.75 }}
          className="mt-9 flex flex-wrap gap-3"
        >
          <Magnetic>
            <WhatsAppButton>Plan my trip on WhatsApp</WhatsAppButton>
          </Magnetic>
          <Magnetic>
            <ButtonLink href="/packages" variant="ghost" className="text-cream-50">
              Explore packages
            </ButtonLink>
          </Magnetic>
        </motion.div>
      </motion.div>

      {/* rotating badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={ready ? { opacity: 1, scale: 1 } : undefined}
        transition={{ duration: 1.2, ease: silk, delay: 0.9 }}
        className="absolute right-8 top-1/2 z-10 hidden -translate-y-1/2 lg:block xl:right-16"
        aria-hidden="true"
      >
        <div className="relative size-40">
          <svg viewBox="0 0 200 200" className="absolute inset-0 animate-spin-slow">
            <defs>
              <path id="badge-circle" d="M100 100m-80 0a80 80 0 1 1 160 0a80 80 0 1 1-160 0" />
            </defs>
            <text className="fill-cream-50 font-caps text-[15px] tracking-[0.42em]">
              <textPath href="#badge-circle">BLESSUP HOLIDAYS • EXPLORE KASHMIR •</textPath>
            </text>
          </svg>
          <div className="absolute inset-[38px] grid place-items-center rounded-full bg-gold-500 text-pine-950">
            <svg viewBox="0 0 100 100" className="size-12 animate-float" fill="currentColor">
              <path d="M50 3l6 19 10-11-1 19 17-8-7 18h20L79 52l11 10H70l4 17-16-11-6 13v15h-4V81l-6-13-16 11 4-17H10l11-10L5 40h20l-7-18 17 8-1-19 10 11z" />
            </svg>
          </div>
        </div>
      </motion.div>

      {/* quick planner */}
      <motion.form
        initial={{ opacity: 0, y: 40 }}
        animate={ready ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 1.2, ease: silk, delay: 1 }}
        onSubmit={(e) => {
          e.preventDefault();
          window.open(waLink(quickMsg), "_blank", "noopener,noreferrer");
        }}
        className="absolute inset-x-5 bottom-16 z-20 mx-auto hidden max-w-5xl border border-cream-50/15 bg-pine-950/70 shadow-[0_30px_60px_-20px_rgba(8,36,28,.7)] backdrop-blur-xl grid-cols-[1fr_1fr_1fr_auto] items-center gap-2 rounded-full p-2 pl-6 text-cream-50 md:grid"
        aria-label="Quick trip planner"
      >
        <label className="flex items-center gap-3 border-r border-cream-50/20 pr-4">
          <MapPin size={18} className="text-gold-300" />
          <span className="flex flex-1 flex-col">
            <span className="text-[10px] uppercase tracking-[0.2em] text-cream-50/60">Destination</span>
            <select value={dest} onChange={(e) => setDest(e.target.value)} className="bg-transparent text-sm font-semibold outline-none [&>option]:text-pine-950">
              {destinations.map((d) => (
                <option key={d.slug}>{d.name}</option>
              ))}
              <option>Complete Kashmir</option>
              <option>Vietnam</option>
              <option>Malaysia</option>
              <option>Mauritius</option>
            </select>
          </span>
        </label>
        <label className="flex items-center gap-3 border-r border-cream-50/20 px-4">
          <CalendarDays size={18} className="text-gold-300" />
          <span className="flex flex-1 flex-col">
            <span className="text-[10px] uppercase tracking-[0.2em] text-cream-50/60">Travel month</span>
            <select value={month} onChange={(e) => setMonth(e.target.value)} className="bg-transparent text-sm font-semibold outline-none [&>option]:text-pine-950">
              <option value="">Flexible</option>
              {months.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
          </span>
        </label>
        <label className="flex items-center gap-3 px-4">
          <Users size={18} className="text-gold-300" />
          <span className="flex flex-1 flex-col">
            <span className="text-[10px] uppercase tracking-[0.2em] text-cream-50/60">Travellers</span>
            <select value={pax} onChange={(e) => setPax(e.target.value)} className="bg-transparent text-sm font-semibold outline-none [&>option]:text-pine-950">
              {["1 Adult", "2 Adults", "2 Adults + Kids", "Family (4–6)", "Group (7+)"].map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </span>
        </label>
        <button type="submit" className="flex items-center gap-2 rounded-full bg-gold-500 px-6 py-4 text-sm font-semibold text-pine-950 transition-colors duration-500 hover:bg-cream-50">
          <WhatsAppIcon size={18} /> Get my quote
        </button>
      </motion.form>

      {/* scroll cue (mobile) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-pine-900 md:hidden"
        aria-hidden="true"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-pine-900/20">
          <motion.span className="absolute inset-x-0 top-0 h-1/2 bg-pine-900" animate={{ y: ["-100%", "200%"] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }} />
        </span>
      </motion.div>
    </section>
  );
}
