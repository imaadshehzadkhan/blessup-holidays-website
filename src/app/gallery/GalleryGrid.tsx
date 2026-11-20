"use client";

import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { gallery, galleryGroups, type GalleryItem } from "@/lib/data";
import { useLenis } from "@/components/SmoothScroll";

export default function GalleryGrid({
  photos = gallery,
  groups = galleryGroups,
  id = "gal",
}: {
  photos?: GalleryItem[];
  groups?: string[];
  /** Unique prefix so two grids never share a layoutId. */
  id?: string;
}) {
  const [group, setGroup] = useState("All");
  const [index, setIndex] = useState<number | null>(null);
  const lenis = useLenis();
  const items = group === "All" ? photos : photos.filter((g) => g.group === group);

  const close = useCallback(() => setIndex(null), []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (index === null) {
      lenis?.start();
      return;
    }
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, lenis, close, step]);

  return (
    <LayoutGroup>
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:justify-center sm:px-0" role="tablist" aria-label="Filter photos">
        {groups.map((g) => (
          <button
            key={g}
            type="button"
            role="tab"
            aria-selected={group === g}
            onClick={() => setGroup(g)}
            className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-500 ${
              group === g ? "text-cream-50" : "text-pine-900/70 ring-1 ring-pine-900/10 hover:text-pine-900"
            }`}
          >
            {group === g && <motion.span layoutId={`${id}-pill`} className="absolute inset-0 rounded-full bg-pine-900" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
            <span className="relative">{g}</span>
          </button>
        ))}
      </div>

      <motion.div layout className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:gap-4 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {items.map((g, i) => (
            <motion.button
              key={g.src}
              layout
              type="button"
              onClick={() => setIndex(i)}
              initial={{ opacity: 0, scale: 0.85, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: (i % 8) * 0.04 }}
              className={`group relative overflow-hidden rounded-3xl ${g.tall ? "row-span-2" : ""}`}
              aria-label={`Open photo: ${g.alt}`}
              data-cursor="view"
            >
              <Image src={g.src} alt={g.alt} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-silk)] group-hover:scale-110" />
              <span className="absolute inset-0 bg-gradient-to-t from-pine-950/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute inset-x-4 bottom-4 translate-y-4 text-left text-sm font-medium text-cream-50 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="eyebrow block text-[10px] text-gold-300">{g.group}</span>
                {g.alt}
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {index !== null && items[index] && (
          <motion.div
            className="fixed inset-0 z-[95] flex items-center justify-center bg-pine-950/95 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={items[index].alt}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={items[index].src}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-[78vh] w-full max-w-6xl"
                onClick={(e) => e.stopPropagation()}
              >
                <Image src={items[index].src} alt={items[index].alt} fill sizes="100vw" className="object-contain" />
              </motion.div>
            </AnimatePresence>
            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center text-sm text-cream-50/80">
              {items[index].alt} · {index + 1}/{items.length}
            </p>
            <button type="button" onClick={close} aria-label="Close" className="absolute right-5 top-5 grid size-12 place-items-center rounded-full bg-cream-50/10 text-cream-50 ring-1 ring-cream-50/20 hover:bg-gold-500 hover:text-pine-950">
              <X size={20} />
            </button>
            <button type="button" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous photo" className="absolute left-4 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-cream-50/10 text-cream-50 ring-1 ring-cream-50/20 hover:bg-gold-500 hover:text-pine-950">
              <ChevronLeft size={22} />
            </button>
            <button type="button" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next photo" className="absolute right-4 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-cream-50/10 text-cream-50 ring-1 ring-cream-50/20 hover:bg-gold-500 hover:text-pine-950">
              <ChevronRight size={22} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </LayoutGroup>
  );
}
