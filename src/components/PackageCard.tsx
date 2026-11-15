"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import type { TourPackage } from "@/lib/data";
import { packageWaMessage, waLink } from "@/lib/site";
import { WhatsAppIcon } from "./ui/icons";
import { Tilt } from "./ui/motion";

export default function PackageCard({ pkg, priority = false }: { pkg: TourPackage; priority?: boolean }) {
  return (
    <Tilt max={5} className="h-full">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-cream-50 shadow-[0_30px_60px_-30px_rgba(8,36,28,.35)] ring-1 ring-pine-900/5 transition-shadow duration-700 hover:shadow-[0_40px_80px_-30px_rgba(8,36,28,.55)]">
        <Link href={`/packages/${pkg.slug}`} className="relative block aspect-[4/3.4] overflow-hidden" data-cursor="view" aria-label={`View ${pkg.title}`}>
          <Image
            src={pkg.image}
            alt={pkg.title}
            fill
            preload={priority}
            sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
            className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-silk)] group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-pine-950/70 via-transparent to-transparent" />
          {pkg.tag && (
            <span className="absolute left-4 top-4 rounded-full bg-gold-500 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-pine-950">
              {pkg.tag}
            </span>
          )}
          <span className="absolute right-4 top-4 rounded-full bg-cream-50/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cream-50 ring-1 ring-cream-50/30 backdrop-blur">
            {pkg.category}
          </span>
          <span className="absolute bottom-4 left-4 flex items-center gap-1.5 text-sm font-medium text-cream-50">
            <Clock size={15} className="text-gold-300" /> {pkg.duration}
          </span>
          <span className="absolute bottom-4 right-4 grid size-11 translate-y-3 place-items-center rounded-full bg-cream-50 text-pine-900 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight size={18} />
          </span>
        </Link>

        <div className="flex flex-1 flex-col p-6">
          <p className="flex items-start gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-lake-600">
            <MapPin size={13} className="mt-px shrink-0" /> {pkg.route.join(" · ")}
          </p>
          <h3 className="mt-3 font-display text-[1.9rem] font-semibold leading-tight text-pine-900">
            <Link href={`/packages/${pkg.slug}`} className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-700 group-hover:bg-[length:100%_1px]">
              {pkg.title}
            </Link>
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-pine-900/70">{pkg.summary}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {pkg.highlights.slice(0, 3).map((h) => (
              <li key={h} className="rounded-full bg-lake-100 px-3 py-1 text-[11.5px] text-lake-700">
                {h}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex items-center justify-between gap-3 pt-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-pine-900/50">Best price</p>
              <p className="font-display text-xl font-semibold text-gold-600">On request</p>
            </div>
            <a
              href={waLink(packageWaMessage(pkg.title, pkg.duration))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-pine-900 px-5 py-3 text-sm font-semibold text-cream-50 transition-all duration-500 hover:bg-[#25D366] hover:text-white"
            >
              <WhatsAppIcon size={16} /> Enquire
            </a>
          </div>
        </div>
      </article>
    </Tilt>
  );
}
