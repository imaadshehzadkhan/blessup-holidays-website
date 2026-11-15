"use client";

import { VelocityMarquee } from "../ui/motion";
import { ChinarLeaf } from "../ui/icons";

const words = ["Srinagar", "Gulmarg", "Pahalgam", "Sonamarg", "Doodhpathri", "Gurez", "Yusmarg", "Dal Lake"];

export default function DestinationMarquee() {
  return (
    <section aria-label="Destinations we cover" className="relative -rotate-2 scale-105 bg-pine-900 py-6 text-cream-50 shadow-2xl">
      <VelocityMarquee baseVelocity={-3}>
        {words.map((w, i) => (
          <span key={w} className="flex items-center">
            <span className={`px-8 font-display text-5xl italic sm:text-7xl ${i % 2 ? "text-outline text-gold-400" : ""}`}>{w}</span>
            <ChinarLeaf size={30} className="text-gold-500" />
          </span>
        ))}
      </VelocityMarquee>
    </section>
  );
}
