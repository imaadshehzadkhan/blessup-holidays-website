"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useState } from "react";
import { categories, packages } from "@/lib/data";
import PackageCard from "@/components/PackageCard";

export default function PackagesGrid() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const list = active === "All" ? packages : packages.filter((p) => p.category === active);

  return (
    <LayoutGroup>
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0" role="tablist" aria-label="Filter packages">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={active === c}
            onClick={() => setActive(c)}
            className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-500 ${
              active === c ? "text-cream-50" : "text-pine-900/70 ring-1 ring-pine-900/10 hover:text-pine-900"
            }`}
          >
            {active === c && (
              <motion.span layoutId="filter-pill" className="absolute inset-0 -z-0 rounded-full bg-pine-900" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
            )}
            <span className="relative">{c}</span>
          </button>
        ))}
      </div>

      <motion.div layout className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.06 }}
            >
              <PackageCard pkg={p} priority={i < 3} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </LayoutGroup>
  );
}
