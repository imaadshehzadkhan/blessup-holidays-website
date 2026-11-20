"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Briefcase, Users } from "lucide-react";
import { fleet } from "@/lib/data";
import { vehicleWaMessage, waLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Pinned on desktop: scrolling down drives the fleet sideways. On mobile it is a swipeable row. */
export default function FleetScroller() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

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
        gsap.to(bar.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: section.current, start: "top top", end: () => `+=${distance()}`, scrub: true },
        });
        gsap.utils.toArray<HTMLElement>("[data-fleet-img]").forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -10 },
            {
              xPercent: 10,
              ease: "none",
              scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
            },
          );
        });
        gsap.utils.toArray<HTMLElement>("[data-fleet-card]").forEach((card) => {
          gsap.from(card, {
            rotate: 4,
            y: 80,
            opacity: 0.3,
            ease: "power2.out",
            scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 95%", end: "left 55%", scrub: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: section },
  );

  return (
    <section ref={section} className="relative overflow-hidden bg-cream-100 md:h-screen" aria-labelledby="fleet-heading">
      <div
        ref={track}
        className="no-scrollbar flex h-full snap-x snap-mandatory scroll-px-5 items-center gap-6 overflow-x-auto px-5 py-24 will-change-transform md:snap-none md:gap-8 md:overflow-visible md:px-[6vw] md:py-0"
      >
        <div className="flex w-[85vw] shrink-0 snap-start flex-col justify-center md:w-[30vw]">
          <p className="eyebrow text-gold-600">Our fleet</p>
          <h2 id="fleet-heading" className="mt-5 font-display text-5xl font-medium leading-[1] text-pine-900 md:text-7xl">
            A ride for <br />
            <span className="italic text-lake-600">every journey</span>
          </h2>
          <p className="mt-6 max-w-sm text-pine-900/70">
            Clean, well-serviced vehicles with experienced local drivers who know every hairpin bend from Gulmarg to Khardung La.
          </p>
          <p className="mt-10 hidden items-center gap-3 text-xs uppercase tracking-[0.3em] text-pine-900/50 md:flex">
            Scroll <span className="h-px w-16 bg-gold-500" /> Fleet
          </p>
        </div>

        {fleet.map((v, i) => (
          <article
            key={v.name}
            data-fleet-card
            className="group flex w-[80vw] shrink-0 snap-center flex-col overflow-hidden rounded-[2rem] bg-cream-50 shadow-[0_40px_80px_-40px_rgba(8,36,28,.45)] ring-1 ring-pine-900/5 md:w-[30vw] md:min-w-[360px]"
          >
            <div className="relative h-60 overflow-hidden bg-pine-800 md:h-[36vh]">
              <div data-fleet-img className="absolute inset-y-0 -left-[12%] w-[124%]">
                <Image src={v.image} alt={v.name} fill sizes="(min-width:768px) 36vw, 85vw" style={v.focus ? { objectPosition: v.focus } : undefined} className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-silk)] group-hover:scale-110" />
              </div>
              <span className="absolute inset-0 bg-gradient-to-t from-pine-950/60 to-transparent" />
              <span className="absolute bottom-4 left-5 font-display text-7xl font-light leading-none text-cream-50/40">0{i + 1}</span>
              {v.tag && (
                <span className="absolute left-4 top-4 rounded-full bg-gold-500 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-pine-950">{v.tag}</span>
              )}
            </div>
            <div className="flex flex-1 flex-col p-6 md:p-7">
              <h3 className="font-display text-3xl font-semibold text-pine-900">{v.name}</h3>
              <p className="mt-1 text-sm text-pine-900/60">{v.models}</p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium text-lake-700">
                <span className="flex items-center gap-1.5 rounded-full bg-lake-100 px-3 py-1.5">
                  <Users size={13} /> {v.seats} seats
                </span>
                <span className="flex items-center gap-1.5 rounded-full bg-lake-100 px-3 py-1.5">
                  <Briefcase size={13} /> {v.luggage}
                </span>
              </div>
              <p className="mb-6 mt-4 text-sm text-pine-900/75">
                <span className="font-semibold text-pine-900">Ideal for:</span> {v.idealFor}
              </p>
              <a
                href={waLink(vehicleWaMessage(v.name, v.seats))}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex w-max items-center gap-2 rounded-full bg-pine-900 px-5 py-3 text-sm font-semibold text-cream-50 transition-colors duration-500 hover:bg-gold-500 hover:text-pine-950"
              >
                <WhatsAppIcon size={15} /> Book this ride
              </a>
            </div>
          </article>
        ))}

        <div className="w-px shrink-0 md:w-[4vw]" aria-hidden="true" />
      </div>

      <div className="absolute inset-x-[6vw] bottom-10 hidden h-px bg-pine-900/10 md:block">
        <div ref={bar} className="h-full origin-left scale-x-0 bg-gold-500" />
      </div>
    </section>
  );
}
