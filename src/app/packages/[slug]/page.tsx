import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CalendarRange, Check, Clock, Heart, MapPin, X } from "lucide-react";
import PageHero from "@/components/PageHero";
import PackageCard from "@/components/PackageCard";
import { Reveal } from "@/components/ui/motion";
import { WhatsAppButton } from "@/components/ui/buttons";
import { packages } from "@/lib/data";
import { packageWaMessage, site } from "@/lib/site";
import Itinerary from "./Itinerary";
import EnquiryCard from "./EnquiryCard";

// Only the packages listed in generateStaticParams exist in the static export.
export const dynamicParams = false;

export function generateStaticParams() {
  return packages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/packages/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const pkg = packages.find((p) => p.slug === slug);
  if (!pkg) return {};
  return {
    title: `${pkg.title} — ${pkg.duration} ${pkg.category === "Ladakh" ? "Ladakh Tour" : pkg.category === "International" ? "Holiday Package" : "Kashmir Tour"}`,
    description: `${pkg.summary} Route: ${pkg.route.join(", ")}. Best for ${pkg.bestFor.toLowerCase()}. Enquire on WhatsApp with Blessup Holidays.`,
    alternates: { canonical: `/packages/${pkg.slug}` },
    openGraph: { title: `${pkg.title} · Blessup Holidays`, description: pkg.summary, images: [{ url: pkg.image }] },
  };
}

export default async function PackagePage({ params }: PageProps<"/packages/[slug]">) {
  const { slug } = await params;
  const pkg = packages.find((p) => p.slug === slug);
  if (!pkg) notFound();

  // Same-category trips first (e.g. other international holidays), then the rest.
  const others = packages.filter((p) => p.slug !== pkg.slug);
  const related = [...others.filter((p) => p.category === pkg.category), ...others.filter((p) => p.category !== pkg.category)].slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: pkg.title,
    description: pkg.summary,
    image: `${site.url}${pkg.image}`,
    url: `${site.url}/packages/${pkg.slug}`,
    touristType: pkg.bestFor,
    itinerary: {
      "@type": "ItemList",
      itemListElement: pkg.itinerary.map((d, i) => ({ "@type": "ListItem", position: i + 1, name: `Day ${i + 1}: ${d.title}`, description: d.detail })),
    },
    provider: { "@type": "TravelAgency", name: site.name, telephone: site.phones[0].raw, url: site.url },
  };

  const facts = [
    { icon: Clock, label: "Duration", value: pkg.duration },
    { icon: MapPin, label: "Route", value: pkg.route.join(" → ") },
    { icon: CalendarRange, label: "Best season", value: pkg.season },
    { icon: Heart, label: "Ideal for", value: pkg.bestFor },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero
        eyebrow={`${pkg.category} · ${pkg.duration}`}
        title={pkg.title}
        text={pkg.summary}
        image={pkg.image}
        crumbs={[{ href: "/", label: "Home" }, { href: "/packages", label: "Packages" }, { label: pkg.title }]}
      >
        <WhatsAppButton message={packageWaMessage(pkg.title, pkg.duration)}>Enquire on WhatsApp</WhatsAppButton>
      </PageHero>

      <section className="bg-cream-100 pb-28 pt-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {facts.map((f, i) => (
              <Reveal key={f.label} delay={i * 0.06} className="rounded-3xl bg-cream-50 p-6 ring-1 ring-pine-900/5">
                <f.icon size={20} className="text-gold-600" />
                <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-pine-900/50">{f.label}</p>
                <p className="mt-1 font-display text-xl font-semibold text-pine-900">{f.value}</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-20 grid gap-16 lg:grid-cols-[1fr_380px]">
            <div>
              <Reveal>
                <p className="eyebrow text-gold-600">Highlights</p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {pkg.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3 rounded-2xl bg-lake-100/70 px-5 py-4 text-pine-900">
                      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-lake-600 text-cream-50">
                        <Check size={14} />
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <div className="mt-14 grid grid-cols-3 gap-3">
                {pkg.gallery.map((g, i) => (
                  <Reveal key={g} delay={i * 0.1} className={`relative overflow-hidden rounded-3xl ${i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"}`}>
                    <Image src={g} alt={`${pkg.title} photo ${i + 1}`} fill sizes="(min-width:1024px) 40vw, 66vw" className="object-cover transition-transform duration-1000 hover:scale-110" />
                  </Reveal>
                ))}
              </div>

              <Itinerary days={pkg.itinerary} />

              <div className="mt-20 grid gap-6 md:grid-cols-2">
                <Reveal className="rounded-[2rem] bg-pine-900 p-8 text-cream-50">
                  <h2 className="font-display text-3xl">Inclusions</h2>
                  <ul className="mt-6 space-y-3 text-sm">
                    {pkg.inclusions.map((x) => (
                      <li key={x} className="flex gap-3">
                        <Check size={18} className="shrink-0 text-gold-400" /> {x}
                      </li>
                    ))}
                  </ul>
                </Reveal>
                <Reveal delay={0.1} className="rounded-[2rem] bg-cream-50 p-8 ring-1 ring-pine-900/10">
                  <h2 className="font-display text-3xl text-pine-900">Exclusions</h2>
                  <ul className="mt-6 space-y-3 text-sm text-pine-900/75">
                    {pkg.exclusions.map((x) => (
                      <li key={x} className="flex gap-3">
                        <X size={18} className="shrink-0 text-[#a2543a]" /> {x}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <EnquiryCard title={pkg.title} duration={pkg.duration} />
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-cream-200/60 py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="eyebrow text-gold-600">You may also love</p>
            <h2 className="mt-3 font-display text-5xl font-medium text-pine-900">More journeys</h2>
          </Reveal>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.1}>
                <PackageCard pkg={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
