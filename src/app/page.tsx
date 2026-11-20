import Hero from "@/components/home/Hero";
import Intro from "@/components/home/Intro";
import DestinationMarquee from "@/components/home/DestinationMarquee";
import HorizontalDestinations from "@/components/home/HorizontalDestinations";
import FeaturedPackages from "@/components/home/FeaturedPackages";
import BeyondKashmir from "@/components/home/BeyondKashmir";
import SeasonalOffer from "@/components/home/SeasonalOffer";
import WhyUs from "@/components/home/WhyUs";
import GalleryRows from "@/components/home/GalleryRows";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";
import { ButtonLink } from "@/components/ui/buttons";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <DestinationMarquee />
      <div className="h-16 bg-cream-100" />
      <HorizontalDestinations />
      <FeaturedPackages />
      <BeyondKashmir />
      <SeasonalOffer />
      <WhyUs />
      <GalleryRows />
      <Testimonials />
      <section className="bg-cream-100 pb-28" aria-labelledby="faq-heading">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-3">
          <div>
            <p className="eyebrow text-gold-600">Good to know</p>
            <h2 id="faq-heading" className="mt-4 font-display text-5xl font-medium leading-[1.02] text-pine-900">
              Questions, <span className="italic text-lake-600">answered</span>
            </h2>
            <ButtonLink href="/gallery#faq" variant="dark" className="mt-8">
              All FAQs
            </ButtonLink>
          </div>
          <div className="lg:col-span-2">
            <Faq limit={4} />
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
