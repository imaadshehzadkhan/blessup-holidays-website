"use client";

import { useState } from "react";
import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { site, waLink } from "@/lib/site";
import { Reveal } from "@/components/ui/motion";

const field =
  "w-full rounded-2xl border border-pine-900/10 bg-cream-50 px-4 py-3 text-sm text-pine-900 outline-none transition focus:border-gold-500 focus:ring-4 focus:ring-gold-500/15";

/** Sticky sidebar form that turns package enquiries into a pre-filled WhatsApp message. */
export default function EnquiryCard({ title, duration }: { title: string; duration: string }) {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [adults, setAdults] = useState("2");
  const [kids, setKids] = useState("0");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = ["Hello Blessup Holidays! 👋", "", `I'd like to book the *${title}* (${duration}).`];
    if (name.trim()) lines.push(`• Name: ${name.trim()}`);
    lines.push(`• Travel date: ${date || "Flexible"}`, `• Adults: ${adults} · Children: ${kids}`, "", "Please share the price and availability.");
    const msg = lines.join("\n");
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <Reveal>
      <form onSubmit={submit} className="overflow-hidden rounded-[2rem] bg-cream-50 shadow-[0_30px_70px_-35px_rgba(8,36,28,.45)] ring-1 ring-pine-900/5">
        <div className="bg-pine-900 px-7 py-6 text-cream-50">
          <p className="eyebrow text-gold-400">Enquire now</p>
          <p className="mt-2 font-display text-2xl leading-tight">{title}</p>
          <p className="mt-1 text-sm text-cream-50/60">{duration} · Best price on request</p>
        </div>
        <div className="space-y-4 p-7">
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.15em] text-pine-900/60">Your name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} className={field} placeholder="Full name" autoComplete="name" />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.15em] text-pine-900/60">Travel date</span>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={field} />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.15em] text-pine-900/60">Adults</span>
              <select value={adults} onChange={(e) => setAdults(e.target.value)} className={field}>
                {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.15em] text-pine-900/60">Children</span>
              <select value={kids} onChange={(e) => setKids(e.target.value)} className={field}>
                {Array.from({ length: 7 }, (_, i) => i).map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </label>
          </div>
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#25D366]/30 transition-transform duration-300 hover:-translate-y-0.5"
          >
            <WhatsAppIcon size={18} /> Send enquiry on WhatsApp
          </button>
          <a
            href={`tel:${site.phones[0].raw}`}
            className="flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-pine-900 ring-1 ring-pine-900/15 transition-colors hover:bg-pine-900 hover:text-cream-50"
          >
            <Phone size={16} /> Call {site.phones[0].label}
          </a>
          <p className="text-center text-xs text-pine-900/50">No payment needed to enquire</p>
        </div>
      </form>
    </Reveal>
  );
}
