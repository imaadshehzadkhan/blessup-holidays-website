"use client";

import { motion } from "motion/react";
import { ChinarLeaf } from "@/components/ui/icons";

/** Curtain wipe played on every route change. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center bg-pine-900"
        initial={{ clipPath: "inset(0 0 0 0)" }}
        animate={{ clipPath: "inset(0 0 100% 0)" }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.15 }}
      >
        <motion.span
          className="text-gold-500"
          initial={{ scale: 1, rotate: 0, opacity: 1 }}
          animate={{ scale: 0.4, rotate: 90, opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <ChinarLeaf size={64} />
        </motion.span>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
      >
        {children}
      </motion.div>
    </>
  );
}
