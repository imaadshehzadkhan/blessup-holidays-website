"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Mountain, Sun } from "lucide-react";
import { destinations } from "@/lib/data";
import { waLink } from "@/lib/site";
import { WhatsAppIcon } from "../ui/icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Pinned section: vertical scroll drives a horizontal journey through the valley. */
export default function HorizontalDestinations() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        gsap.to(progress.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: section.current, start: "top top", end: () => `+=${distance()}`, scrub: true },
        });

        // inner parallax on each image while the track moves
        gsap.utils.toArray<HTMLElement>("[data-h-img]").forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -12 },
            {
              xPercent: 12,
              ease: "none",
              scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
            },
          );
        });
        gsap.utils.toArray<HTMLElement>("[data-h-text]").forEach((t) => {
          gsap.from(t, {
            y: 60,
            opacity: 0,
            ease: "power3.out",
            scrollTrigger: { trigger: t, containerAnimation: tween, start: "left 85%", end: "left 50%", scrub: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: section },
  );

  return (
    <section ref={section} className="relative overflow-hidden bg-pine-950 text-cream-50 md:h-screen" aria-labelledby="dest-heading">
      <div
        ref={track}
        className="no-scrollbar flex h-full snap-x snap-mandatory scroll-px-5 items-center gap-6 overflow-x-auto px-5 py-24 will-change-transform md:snap-none md:gap-10 md:overflow-visible md:px-[6vw] md:py-0"
      >
        {/* intro panel */}
        <div className="flex w-[85vw] shrink-0 snap-start flex-col justify-center md:w-[34vw]">
          <p className="eyebrow text-gold-400">Destinations</p>
          <h2 id="dest-heading" className="mt-5 font-display text-5xl font-medium leading-[1] md:text-7xl">
            A journey <br />
            <span className="italic text-gold-400">through the valley</span>
          </h2>
          <p className="mt-6 max-w-sm text-cream-50/70">
            From still lakes to glaciers and the high passes of Ladakh, every corner has its own mood. Scroll to wander through our favourite places.
          </p>
          <p className="mt-10 hidden items-center gap-3 text-xs uppercase tracking-[0.3em] text-cream-50/50 md:flex">
            Scroll <span className="h-px w-16 bg-gold-500" /> Explore
          </p>
        </div>

        {destinations.map((d, i) => (
          <article
            key={d.slug}
            className={`group relative h-[68vh] w-[80vw] shrink-0 snap-center overflow-hidden rounded-[2rem] md:h-[72vh] md:w-[38vw] ${i % 2 ? "md:mt-24" : "md:-mt-16"}`}
            data-cursor="view"
          >
            <div className="absolute inset-0 overflow-hidden">
              <div data-h-img className="absolute inset-y-0 -left-[15%] w-[130%]">
                <Image
                  src={d.image}
                  alt={`${d.name} — ${d.tagline}`}
                  fill
                  sizes="(min-width:768px) 45vw, 90vw"
                  className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-silk)] group-hover:scale-110"
                />
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-pine-950/95 via-pine-950/20 to-transparent" />
            <span className="absolute right-6 top-5 font-display text-8xl font-light text-cream-50/20">0{i + 1}</span>
            <div data-h-text className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
              <p className="eyebrow text-gold-300">{d.tagline}</p>
              <h3 className="mt-2 font-display text-5xl font-medium sm:text-6xl">{d.name}</h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-cream-50/80">{d.description}</p>
              <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-cream-50/70">
                <span className="flex items-center gap-1.5"><Mountain size={14} className="text-gold-400" /> {d.altitude}</span>
                <span className="flex items-center gap-1.5"><Sun size={14} className="text-gold-400" /> {d.bestTime}</span>
              </div>
              <a
                href={waLink(`Hello Blessup Holidays! 👋 I'd like to visit ${d.name}. Please suggest a package.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-cream-50/10 px-5 py-2.5 text-sm font-semibold ring-1 ring-cream-50/25 backdrop-blur transition-all duration-500 hover:bg-gold-500 hover:text-pine-950 hover:ring-gold-500"
              >
                <WhatsAppIcon size={15} /> Plan {d.name}
                <ArrowUpRight size={15} className="transition-transform duration-500 group-hover:rotate-45" />
              </a>
            </div>
          </article>
        ))}

        <div className="flex w-[70vw] shrink-0 snap-center flex-col items-start justify-center md:w-[28vw]">
          <p className="font-display text-4xl italic leading-tight text-cream-50/90 md:text-5xl">
            “Gar firdaus bar-rue zameen ast, hami ast-o hami ast-o hami ast.”
          </p>
          <p className="mt-4 text-sm text-gold-400">If there is a paradise on earth, it is here — Amir Khusrau</p>
        </div>
      </div>

      <div className="absolute inset-x-[6vw] bottom-10 hidden h-px bg-cream-50/15 md:block" aria-hidden="true">
        <div ref={progress} className="h-full origin-left scale-x-0 bg-gold-500" />
      </div>
    </section>
  );
}
