import Image from "next/image";
import Link from "next/link";
import logo from "../../public/brand/logo.webp";

export default function Logo({ light = false, size = 52 }: { light?: boolean; size?: number }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="Blessup Holidays — home">
      <span
        className="relative block shrink-0 overflow-hidden rounded-full bg-cream-50 shadow-[0_6px_24px_-8px_rgba(8,36,28,.45)] ring-1 ring-gold-500/50 transition-transform duration-700 ease-[var(--ease-silk)] group-hover:rotate-[14deg]"
        style={{ width: size, height: size }}
      >
        <Image src={logo} alt="" fill sizes={`${size * 2}px`} className="scale-[1.14] object-cover" preload />
      </span>
      <span className="leading-none">
        <span className={`block font-caps text-[15px] font-semibold tracking-[0.18em] ${light ? "text-cream-50" : "text-pine-900"}`}>
          BLESSUP
        </span>
        <span className={`mt-1 block font-caps text-[9.5px] tracking-[0.42em] ${light ? "text-gold-200" : "text-gold-600"}`}>
          HOLIDAYS
        </span>
      </span>
    </Link>
  );
}
