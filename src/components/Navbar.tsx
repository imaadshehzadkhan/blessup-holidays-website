"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import Logo from "./Logo";
import { nav, site, defaultWaMessage, waLink } from "@/lib/site";
import { ChinarLeaf, FacebookIcon, InstagramIcon, WhatsAppIcon, YouTubeIcon } from "./ui/icons";
import { useLenis } from "./SmoothScroll";

export default function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lenis = useLenis();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 60);
    setHidden(y > 400 && y > prev && !open);
  });

  // close the menu whenever the route changes
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }
  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open, lenis]);

  const light = !solid && !open;

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: hidden ? -110 : 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5"
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-3 py-2 pr-2 transition-all duration-700 ease-[var(--ease-silk)] sm:px-4 ${
            solid && !open
              ? "bg-cream-50/80 shadow-[0_10px_40px_-18px_rgba(8,36,28,.5)] ring-1 ring-pine-900/5 backdrop-blur-xl"
              : "bg-transparent"
          }`}
        >
          <Logo light={light || open} size={solid ? 44 : 50} />

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                    light ? "text-cream-50/90 hover:text-cream-50" : "text-pine-900/80 hover:text-pine-900"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className={`absolute inset-0 -z-10 rounded-full ${light ? "bg-cream-50/15 ring-1 ring-cream-50/25" : "bg-pine-900/[.07]"}`}
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${site.phones[0].raw}`}
              className={`hidden items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-colors md:flex lg:hidden xl:flex ${
                light ? "text-cream-50 hover:bg-cream-50/10" : "text-pine-900 hover:bg-pine-900/5"
              }`}
            >
              <Phone size={15} /> {site.phones[0].label}
            </a>
            <a
              href={waLink(defaultWaMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-gold-500 px-5 py-2.5 text-sm font-semibold text-pine-950 transition-all duration-500 hover:bg-pine-900 hover:text-cream-50 sm:flex"
            >
              <WhatsAppIcon size={16} /> Enquire
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className={`relative grid size-11 place-items-center rounded-full transition-colors lg:hidden ${
                light || open ? "bg-cream-50/15 text-cream-50 ring-1 ring-cream-50/30" : "bg-pine-900 text-cream-50"
              }`}
            >
              <span className="relative block h-3 w-5">
                <span className={`absolute left-0 h-[1.5px] w-5 bg-current transition-all duration-500 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-[1.5px] w-5 bg-current transition-all duration-500 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-pine-950 px-6 pb-10 pt-28 text-cream-50 lg:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 44px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            data-lenis-prevent
          >
            <ChinarLeaf veins={false} size={420} className="pointer-events-none absolute -bottom-24 -right-24 text-pine-800/60" />
            <nav aria-label="Mobile" className="relative flex flex-col gap-1">
              {nav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.25 + i * 0.07, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={item.href}
                    className={`flex items-baseline gap-4 py-2 font-display text-5xl font-medium ${pathname === item.href ? "text-gold-400" : ""}`}
                  >
                    <span className="font-caps text-xs text-gold-500">0{i + 1}</span>
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div
              className="relative mt-auto space-y-4 pt-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <div className="ornament-line" />
              {site.phones.map((p) => (
                <a key={p.raw} href={`tel:${p.raw}`} className="flex items-center gap-3 text-lg">
                  <Phone size={18} className="text-gold-400" /> {p.label}
                </a>
              ))}
              <a href={waLink(defaultWaMessage)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-lg">
                <WhatsAppIcon size={18} className="text-gold-400" /> Chat on WhatsApp
              </a>
              <div className="flex gap-3 pt-2">
                {[
                  [site.socials.instagram, InstagramIcon, "Instagram"],
                  [site.socials.facebook, FacebookIcon, "Facebook"],
                  [site.socials.youtube, YouTubeIcon, "YouTube"],
                ].map(([href, Icon, label]) => {
                  const I = Icon as typeof InstagramIcon;
                  return (
                    <a key={label as string} href={href as string} target="_blank" rel="noopener noreferrer" aria-label={label as string} className="grid size-11 place-items-center rounded-full ring-1 ring-cream-50/20">
                      <I size={18} />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
