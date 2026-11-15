"use client";

import { motion } from "motion/react";
import { packages } from "@/lib/data";
import PackageCard from "../PackageCard";
import { ButtonLink } from "../ui/buttons";
import { Reveal, SplitWords } from "../ui/motion";

export default function FeaturedPackages() {
  const featured = packages.slice(0, 3);
  return (
    <section className="relative bg-cream-100 py-28 sm:py-36" aria-labelledby="pkg-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Reveal>
              <p className="eyebrow text-gold-600">Tour packages</p>
            </Reveal>
            <h2 id="pkg-heading" className="mt-4 max-w-2xl font-display text-5xl font-medium leading-[1.02] text-pine-900 sm:text-6xl">
              <SplitWords text="Journeys crafted" /> <SplitWords text="with love" wordClassName="italic text-lake-600" delay={0.15} />
            </h2>
          </div>
          <Reveal delay={0.2} className="max-w-sm">
            <p className="text-pine-900/70">Every package is fully customisable — tap Enquire and your details reach us instantly on WhatsApp.</p>
            <ButtonLink href="/packages" variant="dark" className="mt-6">
              View all packages
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 80, rotate: i === 1 ? 0 : i === 0 ? -3 : 3 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: i * 0.12 }}
              className={i === 1 ? "lg:translate-y-12" : ""}
            >
              <PackageCard pkg={p} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
