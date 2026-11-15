import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { WhatsAppIcon } from "./icons";
import { defaultWaMessage, site, waLink } from "@/lib/site";
import type { ReactNode } from "react";

type Variant = "gold" | "light" | "dark" | "ghost";

const variants: Record<Variant, string> = {
  gold: "bg-gold-500 text-pine-950 hover:text-cream-50",
  light: "bg-cream-50 text-pine-900 hover:text-cream-50",
  dark: "bg-pine-900 text-cream-50 hover:text-pine-950",
  ghost: "border border-current/40 text-current hover:text-pine-950",
};
const fills: Record<Variant, string> = {
  gold: "bg-pine-900",
  light: "bg-pine-800",
  dark: "bg-gold-500",
  ghost: "bg-cream-50",
};

const base =
  "group relative isolate inline-flex items-center gap-3 overflow-hidden rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-500 ease-[var(--ease-silk)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-500";

function Inner({ children, variant, icon }: { children: ReactNode; variant: Variant; icon: ReactNode }) {
  return (
    <>
      <span
        aria-hidden="true"
        className={`absolute inset-0 -z-10 translate-y-full rounded-full ${fills[variant]} transition-transform duration-500 ease-[var(--ease-silk)] group-hover:translate-y-0`}
      />
      <span className="relative">{children}</span>
      <span className="relative grid size-7 place-items-center overflow-hidden rounded-full bg-current/10">
        <span className="transition-transform duration-500 ease-[var(--ease-silk)] group-hover:-translate-y-[150%] group-hover:translate-x-[150%]">{icon}</span>
        <span className="absolute -translate-x-[150%] translate-y-[150%] transition-transform duration-500 ease-[var(--ease-silk)] group-hover:translate-x-0 group-hover:translate-y-0">
          {icon}
        </span>
      </span>
    </>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "gold",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      <Inner variant={variant} icon={<ArrowUpRight size={16} />}>
        {children}
      </Inner>
    </Link>
  );
}

export function WhatsAppButton({
  message = defaultWaMessage,
  children = "Plan on WhatsApp",
  variant = "gold",
  className = "",
}: {
  message?: string;
  children?: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className={`${base} ${variants[variant]} ${className}`}>
      <Inner variant={variant} icon={<WhatsAppIcon size={15} />}>
        {children}
      </Inner>
    </a>
  );
}

export function CallButton({
  variant = "ghost",
  className = "",
  index = 0,
  children,
}: {
  variant?: Variant;
  className?: string;
  index?: number;
  children?: ReactNode;
}) {
  const phone = site.phones[index];
  return (
    <a href={`tel:${phone.raw}`} className={`${base} ${variants[variant]} ${className}`}>
      <Inner variant={variant} icon={<Phone size={15} />}>
        {children ?? `Call ${phone.label}`}
      </Inner>
    </a>
  );
}
