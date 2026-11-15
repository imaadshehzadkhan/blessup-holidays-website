"use client";

import { Quote, Star } from "lucide-react";
import { testimonials } from "@/lib/data";
import { Reveal, SplitWords, VelocityMarquee } from "./ui/motion";

export default function Testimonials() {
  const half = Math.ceil(testimonials.length / 2);
  const rows = [testimonials.slice(0, half), testimonials.slice(half)];

  return (
    <section className="relative overflow-hidden bg-cream-100 py-28 sm:py-36" aria-labelledby="t-heading">
      <div className="mx-auto max-w-7xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="eyebrow text-gold-600">Traveller stories</p>
        </Reveal>
        <h2 id="t-heading" className="mx-auto mt-4 max-w-3xl font-display text-5xl font-medium leading-[1.02] text-pine-900 sm:text-6xl">
          <SplitWords text="Memories our guests" /> <SplitWords text="carry home" wordClassName="italic text-lake-600" delay={0.2} />
        </h2>
      </div>

      <div className="mt-16 space-y-6 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        {rows.map((row, r) => (
          <VelocityMarquee key={r} baseVelocity={r ? 1.2 : -1.2}>
            {row.map((t) => (
              <figure key={t.name} className="mx-3 w-[340px] shrink-0 whitespace-normal rounded-3xl bg-cream-50 p-7 shadow-[0_20px_50px_-30px_rgba(8,36,28,.4)] ring-1 ring-pine-900/5 sm:w-[420px]">
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5 text-gold-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={15} fill="currentColor" />
                    ))}
                  </div>
                  <Quote size={28} className="text-lake-300" />
                </div>
                <blockquote className="mt-4 font-display text-xl leading-snug text-pine-900">“{t.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-full bg-pine-900 font-caps text-sm text-gold-300">
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-pine-900">{t.name}</span>
                    <span className="text-xs text-pine-900/60">
                      {t.from} · {t.trip}
                    </span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </VelocityMarquee>
        ))}
      </div>
    </section>
  );
}
