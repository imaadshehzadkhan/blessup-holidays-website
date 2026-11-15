import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import { Reveal } from "@/components/ui/motion";
import { FacebookIcon, InstagramIcon, WhatsAppIcon, YouTubeIcon } from "@/components/ui/icons";
import { photos } from "@/lib/data";
import { defaultWaMessage, site, waLink } from "@/lib/site";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us — Plan Your Kashmir Trip",
  description: `Call ${site.phones[0].label}, chat on WhatsApp or send an enquiry to plan your Kashmir holiday with Blessup Holidays, Srinagar.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const cards = [
    { icon: WhatsAppIcon, label: "WhatsApp", value: "Chat instantly", href: waLink(defaultWaMessage), external: true, accent: "bg-[#25D366] text-white" },
    ...site.phones.map((p, i) => ({ icon: Phone, label: i === 0 ? "Call us" : "Alternate number", value: p.label, href: `tel:${p.raw}`, external: false, accent: "bg-pine-900 text-gold-300" })),
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}`, external: false, accent: "bg-lake-600 text-cream-50" },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let's plan your"
        accent="Kashmir story"
        text={`Talk to ${site.contactPerson} and the Blessup Holidays team — on WhatsApp, on call or through the form below.`}
        image={photos.sonamargPeaks}
        crumbs={[{ href: "/", label: "Home" }, { label: "Contact" }]}
      />

      <section className="bg-cream-100 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((c, i) => (
              <Reveal key={c.label + c.value} delay={i * 0.07}>
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex h-full flex-col rounded-[1.75rem] bg-cream-50 p-7 ring-1 ring-pine-900/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
                >
                  <span className={`grid size-14 place-items-center rounded-2xl transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 ${c.accent}`}>
                    <c.icon size={24} />
                  </span>
                  <span className="mt-6 text-xs uppercase tracking-[0.2em] text-pine-900/50">{c.label}</span>
                  <span className="mt-1 break-all font-display text-2xl font-semibold text-pine-900">{c.value}</span>
                </a>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-[1.15fr_1fr]">
            <Reveal>
              <ContactForm />
            </Reveal>
            <div className="flex flex-col gap-6">
              <Reveal delay={0.1} className="relative min-h-[360px] flex-1 overflow-hidden rounded-[2rem] ring-1 ring-pine-900/10">
                <iframe
                  title="Blessup Holidays location — Srinagar, Kashmir"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
                  className="absolute inset-0 h-full w-full grayscale-[35%] contrast-[1.05]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </Reveal>
              <Reveal delay={0.15} className="rounded-[2rem] bg-pine-900 p-8 text-cream-50">
                <ul className="space-y-4 text-sm">
                  <li className="flex gap-3">
                    <MapPin size={18} className="shrink-0 text-gold-400" />
                    <span>
                      <span className="block font-semibold">{site.name}</span>
                      {site.address.line}, {site.address.country}
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <Clock size={18} className="shrink-0 text-gold-400" /> {site.hours}
                  </li>
                </ul>
                <div className="ornament-line my-6 opacity-50" />
                <p className="eyebrow text-gold-400">Follow our journeys</p>
                <div className="mt-4 flex gap-3">
                  {[
                    { href: site.socials.instagram, label: "Instagram", Icon: InstagramIcon },
                    { href: site.socials.facebook, label: "Facebook", Icon: FacebookIcon },
                    { href: site.socials.youtube, label: "YouTube", Icon: YouTubeIcon },
                  ].map(({ href, label, Icon }) => (
                    <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid size-11 place-items-center rounded-full ring-1 ring-cream-50/20 transition-all hover:-translate-y-1 hover:bg-gold-500 hover:text-pine-950">
                      <Icon size={18} />
                    </a>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
