import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import FinalCta from "@/components/FinalCta";
import { WhatsAppButton } from "@/components/ui/buttons";
import { Reveal } from "@/components/ui/motion";
import { photos } from "@/lib/data";
import PackagesGrid from "./PackagesGrid";

export const metadata: Metadata = {
  title: "Kashmir Tour Packages — Honeymoon, Family, Winter & Offbeat",
  description:
    "Browse Blessup Holidays' Kashmir tour packages: Srinagar houseboats, Gulmarg gondola, Pahalgam and Sonamarg, honeymoon specials, snow trips and offbeat Gurez. Enquire instantly on WhatsApp.",
  alternates: { canonical: "/packages" },
};

export default function PackagesPage() {
  return (
    <>
      <PageHero
        eyebrow="Tour packages"
        title="Find your perfect"
        accent="Kashmir escape"
        text="Honeymoons, family holidays, snow adventures and offbeat valleys — every itinerary can be tailored to your dates and budget."
        image={photos.gondola}
        crumbs={[{ href: "/", label: "Home" }, { label: "Packages" }]}
      >
        <WhatsAppButton>Get a custom quote</WhatsAppButton>
      </PageHero>

      <section className="bg-cream-100 py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <PackagesGrid />
          <Reveal className="mt-20 flex flex-col items-center justify-between gap-6 rounded-[2rem] bg-pine-900 p-10 text-cream-50 md:flex-row md:p-14">
            <div>
              <p className="eyebrow text-gold-400">Can&apos;t find the right fit?</p>
              <p className="mt-3 max-w-xl font-display text-3xl sm:text-4xl">
                Tell us your dates and budget — we&apos;ll design a <span className="italic text-gold-300">custom itinerary</span> just for you.
              </p>
            </div>
            <WhatsAppButton message="Hello Blessup Holidays! 👋 I'd like a custom Kashmir itinerary. My dates are ___ and we are ___ travellers.">
              Design my trip
            </WhatsAppButton>
          </Reveal>
        </div>
      </section>
      <FinalCta image={photos.pahalgamRiver} />
    </>
  );
}
