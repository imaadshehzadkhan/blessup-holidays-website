"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ChevronRight } from "lucide-react";
import { SplitWords } from "./ui/motion";
import FallingLeaves from "./FallingLeaves";

export default function PageHero({
  eyebrow,
  title,
  accent,
  text,
  image,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  text?: string;
  image: string;
  crumbs: { href?: string; label: string }[];
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.25]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative flex min-h-[78svh] items-end overflow-hidden bg-pine-950 text-cream-50">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <motion.div initial={{ scale: 1.2, opacity: 0.4 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0">
          <Image src={image} alt="" fill preload sizes="100vw" quality={85} className="object-cover" />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-pine-950/70 via-pine-950/30 to-pine-950/90" />
      <FallingLeaves count={8} />

      <motion.div style={{ y: contentY, opacity }} className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 pt-40 sm:px-8">
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex flex-wrap items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-cream-50/60"
        >
          {crumbs.map((c, i) => (
            <span key={c.label} className="flex items-center gap-1.5">
              {c.href ? (
                <Link href={c.href} className="hover:text-gold-300">
                  {c.label}
                </Link>
              ) : (
                <span className="text-gold-300">{c.label}</span>
              )}
              {i < crumbs.length - 1 && <ChevronRight size={13} />}
            </span>
          ))}
        </motion.nav>
        <p className="eyebrow mt-6 text-gold-300">{eyebrow}</p>
        <h1 className="mt-4 max-w-5xl font-display text-[clamp(2.8rem,7.5vw,7rem)] font-medium leading-[0.95]">
          <SplitWords text={title} immediate delay={0.45} />
          {accent && (
            <>
              {" "}
              <SplitWords text={accent} immediate delay={0.6} wordClassName="italic text-gold-300" />
            </>
          )}
        </h1>
        {text && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-2xl text-base text-cream-50/80 sm:text-lg"
          >
            {text}
          </motion.p>
        )}
        {children && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 1 }} className="mt-8">
            {children}
          </motion.div>
        )}
      </motion.div>
      <svg className="absolute inset-x-0 -bottom-px z-10 h-16 w-full text-cream-100" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
        <path fill="currentColor" d="M0 60c160-40 320-50 480-20s320 50 480 10 320-60 480-30v80H0z" />
      </svg>
    </section>
  );
}
