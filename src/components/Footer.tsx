"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";
import { nav, site, waLink, defaultWaMessage } from "@/lib/site";
import { packages } from "@/lib/data";
import { ChinarLeaf, FacebookIcon, InstagramIcon, WhatsAppIcon, YouTubeIcon } from "./ui/icons";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-30%", "0%"]);
  const leafRotate = useTransform(scrollYProgress, [0, 1], [-40, 0]);

  const socials = [
    { href: site.socials.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: site.socials.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: site.socials.youtube, label: "YouTube", Icon: YouTubeIcon },
    { href: waLink(defaultWaMessage), label: "WhatsApp", Icon: WhatsAppIcon },
  ];

  return (
    <footer ref={ref} className="relative overflow-hidden bg-pine-950 text-cream-100">
      <motion.div style={{ rotate: leafRotate }} className="pointer-events-none absolute -right-32 -top-32 text-pine-900" aria-hidden="true">
        <ChinarLeaf veins={false} size={520} />
      </motion.div>

      <motion.div style={{ y }} className="relative mx-auto max-w-7xl px-5 pb-10 pt-24 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo light size={64} />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream-100/70">{site.description}</p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-11 place-items-center rounded-full ring-1 ring-cream-50/15 transition-all duration-500 hover:-translate-y-1 hover:bg-gold-500 hover:text-pine-950 hover:ring-gold-500"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="eyebrow text-gold-400">Explore</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="group inline-flex items-center gap-2 text-cream-100/75 transition-colors hover:text-gold-300">
                    <span className="h-px w-0 bg-gold-400 transition-all duration-500 group-hover:w-4" />
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="eyebrow text-gold-400">Popular Packages</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {packages.slice(0, 5).map((p) => (
                <li key={p.slug}>
                  <Link href={`/packages/${p.slug}`} className="group inline-flex items-center gap-2 text-cream-100/75 transition-colors hover:text-gold-300">
                    <span className="h-px w-0 bg-gold-400 transition-all duration-500 group-hover:w-4" />
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="eyebrow text-gold-400">Get in touch</h3>
            <ul className="mt-5 space-y-4 text-sm text-cream-100/80">
              <li className="flex gap-3">
                <MapPin size={17} className="mt-0.5 shrink-0 text-gold-400" /> {site.address.line}, {site.address.country}
              </li>
              {site.phones.map((p) => (
                <li key={p.raw}>
                  <a href={`tel:${p.raw}`} className="flex gap-3 hover:text-gold-300">
                    <Phone size={17} className="shrink-0 text-gold-400" /> {p.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${site.email}`} className="flex gap-3 break-all hover:text-gold-300">
                  <Mail size={17} className="shrink-0 text-gold-400" /> {site.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock size={17} className="shrink-0 text-gold-400" /> {site.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 select-none overflow-hidden" aria-hidden="true">
          <motion.p
            initial={{ y: "100%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="text-center font-caps text-[17vw] font-semibold leading-[0.85] tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(212,176,114,.35)] lg:text-[15rem]"
          >
            BLESSUP
          </motion.p>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-cream-50/10 pt-6 text-xs text-cream-100/50 sm:flex-row">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <p className="font-caps tracking-[0.3em] text-gold-500/70">EXPLORE · KASHMIR</p>
        </div>
      </motion.div>
    </footer>
  );
}
