import type { Metadata } from "next";
import Image from "next/image";
import { Compass, Gem, HandHeart, Leaf, ShieldCheck, Sparkles } from "lucide-react";
import PageHero from "@/components/PageHero";
import FinalCta from "@/components/FinalCta";
import { Counter, Parallax, Reveal, ScrollHighlight, SplitWords } from "@/components/ui/motion";
import { ChinarLeaf, Flourish } from "@/components/ui/icons";
import { WhatsAppButton } from "@/components/ui/buttons";
import { photos, stats } from "@/lib/data";
import { site } from "@/lib/site";
import AboutTimeline from "./AboutTimeline";

export const metadata: Metadata = {
  title: "About Us — Local Kashmir Travel Experts",
  description:
    "Meet Blessup Holidays, a Kashmir-born travel company crafting personal, honest and beautifully planned holidays across Srinagar, Gulmarg, Pahalgam and Sonamarg.",
  alternates: { canonical: "/about" },
};

const values = [
  { icon: HandHeart, title: "Mehmaan-nawazi", text: "Kashmiri hospitality is our heritage. Every guest is welcomed like family." },
  { icon: ShieldCheck, title: "Trust & safety", text: "Verified drivers, inspected stays and a local team on call through your trip." },
  { icon: Gem, title: "Thoughtful detail", text: "From the right houseboat view to the perfect sunset spot — the little things matter." },
  { icon: Leaf, title: "Respect for the valley", text: "We support local families, artisans and responsible travel that keeps Kashmir beautiful." },
  { icon: Compass, title: "Local expertise", text: "Real knowledge of seasons, roads and hidden corners you won't find in guidebooks." },
  { icon: Sparkles, title: "Made for you", text: "No copy-paste trips. Every itinerary is shaped around your pace and budget." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="Rooted in the valley,"
        accent="devoted to you"
        text="Blessup Holidays was born from a simple wish — to share the Kashmir we grew up with, the way it deserves to be seen."
        image={photos.dalIsland}
        crumbs={[{ href: "/", label: "Home" }, { label: "About" }]}
      />

      <section className="relative overflow-hidden bg-cream-100 py-28 sm:py-36">
        <ChinarLeaf veins={false} size={420} className="pointer-events-none absolute -right-20 top-10 text-pine-900/[.04]" />
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2">
          <div className="relative h-[520px] sm:h-[620px]">
            <Parallax offset={50} className="absolute inset-y-0 left-0 w-[72%]">
              <div className="relative h-full overflow-hidden rounded-t-full">
                <Image src={photos.houseboatReflection} alt="Traditional houseboat reflected on the lake" fill sizes="(min-width:1024px) 36vw, 72vw" className="object-cover" />
              </div>
            </Parallax>
            <Parallax offset={-70} className="absolute bottom-6 right-0 h-[48%] w-[48%]">
              <div className="relative h-full overflow-hidden rounded-[2rem] border-[6px] border-cream-100 shadow-2xl">
                <Image src={photos.shikaraFleet} alt="Shikaras waiting at the ghat" fill sizes="(min-width:1024px) 24vw, 48vw" className="object-cover" />
              </div>
            </Parallax>
          </div>
          <div>
            <Reveal>
              <p className="eyebrow text-gold-600">Who we are</p>
            </Reveal>
            <h2 className="mt-4 font-display text-5xl font-medium leading-[1.02] text-pine-900 sm:text-6xl">
              <SplitWords text="A Kashmiri family" /> <SplitWords text="of travel makers" wordClassName="italic text-lake-600" delay={0.15} />
            </h2>
            <ScrollHighlight
              className="mt-8 font-display text-2xl leading-snug text-pine-900"
              text="We started Blessup Holidays because we kept seeing travellers miss the real Kashmir — rushed itineraries, tired hotels and no one to call when plans changed. So we built the company we would want to travel with: local, honest and endlessly caring."
            />
            <Reveal delay={0.1}>
              <p className="mt-6 leading-relaxed text-pine-900/70">
                Today our team plans honeymoons, family holidays, snow trips and offbeat adventures across the valley. Whether it is your first shikara ride or your fifth visit, we promise the same thing: a trip that feels effortless, personal and blessed — just like our name.
              </p>
              <Flourish className="mt-8 justify-start" />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-pine-950 py-24 text-cream-50">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="border-l border-gold-500/40 pl-6">
              <Counter to={s.value} suffix={s.suffix} className="block font-display text-6xl font-semibold text-gold-400" />
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-cream-50/60">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-cream-100 py-28 sm:py-36">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <Reveal className="rounded-[2rem] bg-pine-900 p-10 text-cream-50 sm:p-14">
              <p className="eyebrow text-gold-400">Our mission</p>
              <p className="mt-6 font-display text-3xl leading-snug sm:text-4xl">
                To make every journey to Kashmir <span className="italic text-gold-300">effortless, authentic and unforgettable</span> — with local hearts guiding every step.
              </p>
            </Reveal>
            <Reveal delay={0.12} className="rounded-[2rem] bg-lake-100 p-10 text-pine-900 sm:p-14">
              <p className="eyebrow text-lake-600">Our promise</p>
              <p className="mt-6 font-display text-3xl leading-snug sm:text-4xl">
                Clear pricing, handpicked stays and a real person on WhatsApp <span className="italic text-lake-600">whenever you need us</span>.
              </p>
            </Reveal>
          </div>

          <div className="mt-28 text-center">
            <Reveal>
              <p className="eyebrow text-gold-600">What we stand for</p>
            </Reveal>
            <h2 className="mx-auto mt-4 max-w-3xl font-display text-5xl font-medium leading-[1.02] text-pine-900 sm:text-6xl">
              <SplitWords text="Values woven" /> <SplitWords text="into every trip" wordClassName="italic text-lake-600" delay={0.15} />
            </h2>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={(i % 3) * 0.1}>
                <div className="group h-full rounded-[1.75rem] bg-cream-50 p-8 ring-1 ring-pine-900/5 transition-all duration-700 hover:-translate-y-2 hover:bg-pine-900 hover:text-cream-50 hover:shadow-2xl">
                  <span className="grid size-14 place-items-center rounded-2xl bg-gold-200/60 text-pine-900 transition-all duration-700 group-hover:rotate-[10deg] group-hover:bg-gold-500">
                    <v.icon size={24} />
                  </span>
                  <h3 className="mt-6 font-display text-3xl font-semibold">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed opacity-70">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AboutTimeline />

      <section className="bg-cream-100 py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 md:grid-cols-[auto_1fr]">
          <Reveal>
            <div className="relative mx-auto size-56 overflow-hidden rounded-full bg-cream-50 ring-4 ring-gold-500/40 sm:size-64">
              <Image src="/brand/logo.webp" alt="Blessup Holidays emblem" fill sizes="256px" className="scale-[1.14] object-cover" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow text-gold-600">Your host</p>
            <h2 className="mt-3 font-display text-5xl font-medium text-pine-900">{site.contactPerson}</h2>
            <p className="mt-2 text-sm uppercase tracking-[0.2em] text-lake-600">Blessup Holidays</p>
            <p className="mt-6 max-w-2xl font-display text-2xl leading-snug text-pine-900/80">
              Every Blessup journey is planned personally — you get a direct line to the person arranging your stays, cabs and experiences, before and during your trip.
            </p>
            <WhatsAppButton className="mt-8" variant="dark">
              Message {site.contactPerson.split(" ").slice(-1)[0]}
            </WhatsAppButton>
          </Reveal>
        </div>
      </section>

      <FinalCta image={photos.sonamargField} />
    </>
  );
}
