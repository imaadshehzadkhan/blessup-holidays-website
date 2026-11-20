import type { Metadata } from "next";
import { ArrowRight, Bike, Bus, MapPinned, Mountain, Plane, Snowflake } from "lucide-react";
import PageHero from "@/components/PageHero";
import FinalCta from "@/components/FinalCta";
import { CallButton, WhatsAppButton } from "@/components/ui/buttons";
import { Reveal, SplitWords } from "@/components/ui/motion";
import { WhatsAppIcon } from "@/components/ui/icons";
import { photos, transportGallery, transportGroups } from "@/lib/data";
import { waLink } from "@/lib/site";
import GalleryGrid from "../gallery/GalleryGrid";
import FleetScroller from "./FleetScroller";
import RoadJourney from "./RoadJourney";

export const metadata: Metadata = {
  title: "Transport & Cabs in Kashmir and Ladakh — Innova, SUV, Tempo Traveller",
  description:
    "Book private cabs with Blessup Holidays: Srinagar airport transfers, Innova Crysta, sedans, SUVs, Tempo Travellers, coaches and Royal Enfield bikes for Kashmir sightseeing and the Srinagar–Leh highway. Get a fare on WhatsApp.",
  alternates: { canonical: "/transport" },
};

const services = [
  { icon: Plane, title: "Airport & railway transfers", text: "Srinagar and Leh airport pick-ups, and Jammu Tawi railway station transfers, timed to your flight or train." },
  { icon: MapPinned, title: "Local sightseeing", text: "Full-day and half-day cabs for Gulmarg, Pahalgam, Sonamarg, Doodhpathri and the Mughal Gardens." },
  { icon: Mountain, title: "Srinagar – Leh highway", text: "One-way or round-trip drives over Zoji La, with permits and an oxygen cylinder in the car." },
  { icon: Snowflake, title: "Snow-ready 4×4s", text: "Winter vehicles with snow chains for Gulmarg, Sonamarg and Pahalgam when the roads turn white." },
  { icon: Bus, title: "Group coaches", text: "Tempo Travellers and coaches for weddings, corporate offsites, school trips and pilgrim groups." },
  { icon: Bike, title: "Bike rentals", text: "Royal Enfield Himalayan and Classic 350 bikes for riders, with backup vehicle on request." },
];

const transfers = [
  { from: "Srinagar Airport", to: "Dal Lake / City", km: "~14 km" },
  { from: "Srinagar", to: "Gulmarg", km: "~50 km" },
  { from: "Srinagar", to: "Sonamarg", km: "~80 km" },
  { from: "Srinagar", to: "Pahalgam", km: "~95 km" },
  { from: "Jammu", to: "Srinagar", km: "~250 km" },
  { from: "Leh", to: "Nubra · Pangong", km: "Circuit" },
];

export default function TransportPage() {
  return (
    <>
      <PageHero
        eyebrow="Transport & cabs"
        title="Ride the mountains"
        accent="in comfort"
        text="Private cabs, SUVs, Tempo Travellers and coaches across Kashmir and Ladakh — with friendly local drivers and fares sent straight to your WhatsApp."
        image={photos.suvPass}
        crumbs={[{ href: "/", label: "Home" }, { label: "Transport" }]}
      >
        <div className="flex flex-wrap gap-3">
          <WhatsAppButton message="Hello Blessup Holidays! 👋 I'd like to book a cab. Pick-up: ___ · Drop: ___ · Dates: ___ · Travellers: ___">
            Book a cab
          </WhatsAppButton>
          <CallButton className="text-cream-50" />
        </div>
      </PageHero>

      <FleetScroller />

      <RoadJourney />

      <section className="bg-cream-100 py-24 sm:py-32" aria-labelledby="services-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <Reveal>
              <p className="eyebrow text-gold-600">What we offer</p>
            </Reveal>
            <h2 id="services-heading" className="mt-4 font-display text-5xl font-medium leading-[1.02] text-pine-900 sm:text-6xl">
              <SplitWords text="Every transfer," /> <SplitWords text="sorted" wordClassName="italic text-lake-600" delay={0.15} />
            </h2>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal
                key={s.title}
                delay={(i % 3) * 0.08}
                className="group relative overflow-hidden rounded-[1.75rem] bg-cream-50 p-8 ring-1 ring-pine-900/5 transition-colors duration-700 hover:bg-pine-900"
              >
                <span className="grid size-14 place-items-center rounded-2xl bg-lake-100 text-lake-700 transition-all duration-700 group-hover:-rotate-6 group-hover:bg-gold-500 group-hover:text-pine-950">
                  <s.icon size={24} />
                </span>
                <h3 className="mt-6 font-display text-2xl font-semibold text-pine-900 transition-colors duration-700 group-hover:text-cream-50">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-pine-900/70 transition-colors duration-700 group-hover:text-cream-50/75">{s.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-20 rounded-[2rem] bg-pine-900 p-8 text-cream-50 sm:p-12">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="eyebrow text-gold-400">Popular transfers</p>
                <p className="mt-3 max-w-lg font-display text-3xl sm:text-4xl">Tap a route to get the fare on WhatsApp.</p>
              </div>
              <p className="text-sm text-cream-50/60">Distances are approximate.</p>
            </div>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {transfers.map((t) => (
                <li key={`${t.from}-${t.to}`}>
                  <a
                    href={waLink(`Hello Blessup Holidays! 👋\n\nPlease share the cab fare for *${t.from} → ${t.to}*.\n\nDate: ___\nTravellers: ___`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 rounded-2xl bg-cream-50/5 px-5 py-4 ring-1 ring-cream-50/10 transition-all duration-500 hover:bg-gold-500 hover:text-pine-950"
                  >
                    <span>
                      <span className="flex items-center gap-2 font-semibold">
                        {t.from} <ArrowRight size={15} className="transition-transform duration-500 group-hover:translate-x-1" /> {t.to}
                      </span>
                      <span className="text-xs opacity-60">{t.km}</span>
                    </span>
                    <WhatsAppIcon size={18} className="shrink-0 opacity-70" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream-200/60 py-24 sm:py-32" aria-labelledby="tgal-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 text-center">
            <Reveal>
              <p className="eyebrow text-gold-600">Transport gallery</p>
            </Reveal>
            <h2 id="tgal-heading" className="mt-4 font-display text-5xl font-medium leading-[1.02] text-pine-900 sm:text-6xl">
              <SplitWords text="On the road" /> <SplitWords text="with us" wordClassName="italic text-lake-600" delay={0.15} />
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm text-pine-900/60">Representative photos. We share the actual vehicle details before your trip.</p>
          </div>
          <GalleryGrid photos={transportGallery} groups={transportGroups} id="tr" />
        </div>
      </section>

      <FinalCta image={photos.mountainRoad} />
    </>
  );
}
