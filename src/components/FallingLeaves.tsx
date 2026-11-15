"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { ChinarLeaf } from "./ui/icons";

type Leaf = { left: number; size: number; delay: number; duration: number; drift: number; spin: number; hue: string };

const hues = ["#c29a55", "#a8823f", "#d4b072", "#b5652f", "#8f3f22"];

/** Autumn chinar leaves drifting down — a nod to the leaf in the logo. */
export default function FallingLeaves({ count = 14, className = "" }: { count?: number; className?: string }) {
  const [leaves, setLeaves] = useState<Leaf[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const n = window.innerWidth < 640 ? Math.ceil(count / 2) : count;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- browser-only value, read after hydration
    setLeaves(
      Array.from({ length: n }, (_, i) => ({
        left: Math.random() * 100,
        size: 14 + Math.random() * 22,
        delay: Math.random() * 12 + i * 0.4,
        duration: 12 + Math.random() * 10,
        drift: (Math.random() - 0.5) * 260,
        spin: (Math.random() > 0.5 ? 1 : -1) * (240 + Math.random() * 360),
        hue: hues[i % hues.length],
      })),
    );
  }, [count]);

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {leaves.map((l, i) => (
        <motion.div
          key={i}
          className="absolute -top-12"
          style={{ left: `${l.left}%`, color: l.hue, ["--leaf-vein" as string]: "rgba(255,240,210,.55)" }}
          initial={{ y: "-10vh", x: 0, rotate: 0, opacity: 0 }}
          animate={{ y: "115vh", x: [0, l.drift * 0.5, l.drift, l.drift * 0.4], rotate: l.spin, opacity: [0, 0.9, 0.9, 0] }}
          transition={{ duration: l.duration, delay: l.delay, repeat: Infinity, ease: "linear" }}
        >
          <ChinarLeaf size={l.size} />
        </motion.div>
      ))}
    </div>
  );
}
