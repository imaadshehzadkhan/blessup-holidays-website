import { ChinarLeaf } from "@/components/ui/icons";
import { ButtonLink, WhatsAppButton } from "@/components/ui/buttons";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[90svh] items-center justify-center overflow-hidden bg-pine-950 px-5 text-center text-cream-50">
      <ChinarLeaf veins={false} size={520} className="absolute text-pine-900 animate-float" />
      <div className="relative">
        <p className="eyebrow text-gold-400">Lost in the valley?</p>
        <h1 className="mt-4 font-display text-8xl font-medium sm:text-9xl">404</h1>
        <p className="mx-auto mt-4 max-w-md text-cream-50/70">This trail doesn&apos;t lead anywhere — but plenty of others do.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Back home</ButtonLink>
          <WhatsAppButton variant="ghost" className="text-cream-50">Ask us</WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
