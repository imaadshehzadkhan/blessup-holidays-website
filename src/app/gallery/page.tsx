import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";
import { Reveal, SplitWords } from "@/components/ui/motion";
import { WhatsAppButton } from "@/components/ui/buttons";
import { faqs, photos } from "@/lib/data";
import GalleryGrid from "./GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery, Reviews & FAQs — Kashmir Through Our Lens",
  description:
    "Photos of Dal Lake, Gulmarg, Pahalgam, Sonamarg, Leh Ladakh, Vietnam, Malaysia and Mauritius, traveller reviews and answers to common questions about planning a Kashmir holiday with Blessup Holidays.",
  alternates: { canonical: "/gallery" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function GalleryPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <PageHero
        eyebrow="Gallery & testimonials"
        title="Kashmir through"
        accent="our lens"
        text="Mirror-still lakes, snowy slopes, flower meadows and the warm faces of the valley."
        image={photos.shikaraMountain}
        crumbs={[{ href: "/", label: "Home" }, { label: "Gallery" }]}
      />

      <section className="bg-cream-100 py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <GalleryGrid />
        </div>
      </section>

      <Testimonials />

      <section id="faq" className="scroll-mt-24 bg-cream-200/60 py-28 sm:py-36">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-3">
          <div>
            <Reveal>
              <p className="eyebrow text-gold-600">FAQs</p>
            </Reveal>
            <h2 className="mt-4 font-display text-5xl font-medium leading-[1.02] text-pine-900">
              <SplitWords text="Everything you" /> <SplitWords text="need to know" wordClassName="italic text-lake-600" delay={0.15} />
            </h2>
            <Reveal delay={0.2}>
              <p className="mt-6 text-pine-900/70">Still have a question? We&apos;re a message away.</p>
              <WhatsAppButton className="mt-6" variant="dark" message="Hello Blessup Holidays! 👋 I have a question about my Kashmir trip:">
                Ask on WhatsApp
              </WhatsAppButton>
            </Reveal>
          </div>
          <div className="lg:col-span-2">
            <Faq />
          </div>
        </div>
      </section>

      <FinalCta image={photos.houseboatReflection} />
    </>
  );
}
