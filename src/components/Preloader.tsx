"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import logo from "../../public/brand/logo.webp";

type IntroWindow = Window & { __bhIntro?: "playing" | "done" };

/** True once the intro curtain has lifted (immediately on repeat visits). */
export function useIntroDone() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const w = window as IntroWindow;
    if (w.__bhIntro !== "playing") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- browser-only value, read after hydration
      setDone(true);
      return;
    }
    const on = () => setDone(true);
    window.addEventListener("bh:intro-done", on);
    return () => window.removeEventListener("bh:intro-done", on);
  }, []);
  return done;
}

/** Brand intro shown once per browser session. */
export default function Preloader() {
  const [show, setShow] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const w = window as IntroWindow;
    let seen = false;
    try {
      seen = sessionStorage.getItem("bh-intro") === "1";
    } catch {}
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      w.__bhIntro = "done";
      // eslint-disable-next-line react-hooks/set-state-in-effect -- browser-only value, read after hydration
      setShow(false);
      return;
    }
    w.__bhIntro = "playing";
    const start = performance.now();
    const dur = 1400;
    let raf = 0;
    const loop = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(loop);
      else
        setTimeout(() => {
          setShow(false);
          document.documentElement.style.overflow = "";
          w.__bhIntro = "done";
          try {
            sessionStorage.setItem("bh-intro", "1");
          } catch {}
          window.dispatchEvent(new Event("bh:intro-done"));
        }, 350);
    };
    raf = requestAnimationFrame(loop);
    document.documentElement.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          className="preloader-failsafe fixed inset-0 z-[100] flex items-center justify-center bg-pine-950 text-cream-50"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex flex-col items-center">
            <motion.div
              initial={{ scale: 0.6, opacity: 0, rotate: -30 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative size-32 overflow-hidden rounded-full bg-cream-50 ring-2 ring-gold-500/60 sm:size-40"
            >
              <Image src={logo} alt="" fill sizes="160px" className="scale-[1.14] object-cover" preload />
            </motion.div>
            <div className="mt-8 overflow-hidden">
              <motion.p
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="font-caps text-sm tracking-[0.5em] text-gold-400"
              >
                EXPLORE · KASHMIR
              </motion.p>
            </div>
            <div className="mt-6 h-px w-48 overflow-hidden bg-cream-50/10">
              <div className="h-full bg-gold-500 transition-[width] duration-100" style={{ width: `${count}%` }} />
            </div>
          </div>
          <span className="absolute bottom-8 right-8 font-display text-7xl font-light tabular-nums text-cream-50/15 sm:text-9xl">
            {count}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
