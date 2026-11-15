"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { CheckCircle2, Mail } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { packages } from "@/lib/data";
import { site, waLink } from "@/lib/site";

const field =
  "peer w-full rounded-2xl border border-pine-900/10 bg-cream-50 px-4 pb-2.5 pt-6 text-sm text-pine-900 outline-none transition placeholder:text-transparent focus:border-gold-500 focus:ring-4 focus:ring-gold-500/15";
const floatLabel =
  "pointer-events-none absolute left-4 top-4 origin-left text-sm text-pine-900/50 transition-all duration-300 peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-gold-600 peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[11px]";

type Form = { name: string; phone: string; email: string; date: string; travellers: string; interest: string; message: string };

const empty: Form = { name: "", phone: "", email: "", date: "", travellers: "2 Adults", interest: "Not sure yet — suggest something", message: "" };

function buildMessage(f: Form) {
  const lines = [
    "Hello Blessup Holidays! 👋 New trip enquiry from the website:",
    "",
    `• Name: ${f.name}`,
    `• Phone: ${f.phone}`,
  ];
  if (f.email) lines.push(`• Email: ${f.email}`);
  lines.push(`• Travel date: ${f.date || "Flexible"}`, `• Travellers: ${f.travellers}`, `• Interested in: ${f.interest}`);
  if (f.message.trim()) lines.push("", f.message.trim());
  return lines.join("\n");
}

/** Contact form: sends the enquiry straight to the Blessup WhatsApp, with email as a fallback. */
export default function ContactForm() {
  const [form, setForm] = useState<Form>(empty);
  const [sent, setSent] = useState(false);
  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(waLink(buildMessage(form)), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(`Trip enquiry — ${form.name || "Website"}`)}&body=${encodeURIComponent(buildMessage(form))}`;

  return (
    <form onSubmit={submit} className="relative rounded-[2rem] bg-cream-50 p-7 shadow-[0_40px_80px_-40px_rgba(8,36,28,.45)] ring-1 ring-pine-900/5 sm:p-10">
      <h2 className="font-display text-4xl font-medium text-pine-900">Send us an enquiry</h2>
      <p className="mt-2 text-sm text-pine-900/60">Fill in a few details — your message opens in WhatsApp, ready to send.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <label className="relative block">
          <input required value={form.name} onChange={set("name")} className={field} placeholder="Full name" autoComplete="name" />
          <span className={floatLabel}>Full name *</span>
        </label>
        <label className="relative block">
          <input required type="tel" value={form.phone} onChange={set("phone")} className={field} placeholder="Phone" autoComplete="tel" pattern="[0-9+\s\-]{7,}" />
          <span className={floatLabel}>Phone / WhatsApp *</span>
        </label>
        <label className="relative block">
          <input type="email" value={form.email} onChange={set("email")} className={field} placeholder="Email" autoComplete="email" />
          <span className={floatLabel}>Email (optional)</span>
        </label>
        <label className="relative block">
          <input type="date" value={form.date} onChange={set("date")} className={`${field} [&:not(:focus)]:text-pine-900`} placeholder="Date" />
          <span className="pointer-events-none absolute left-4 top-2 text-[11px] text-pine-900/50">Travel date</span>
        </label>
        <label className="relative block">
          <select value={form.travellers} onChange={set("travellers")} className={field}>
            {["1 Adult", "2 Adults", "2 Adults + Kids", "Family (4–6)", "Group (7+)"].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          <span className="pointer-events-none absolute left-4 top-2 text-[11px] text-pine-900/50">Travellers</span>
        </label>
        <label className="relative block">
          <select value={form.interest} onChange={set("interest")} className={field}>
            <option>Not sure yet — suggest something</option>
            {packages.map((p) => (
              <option key={p.slug}>{p.title}</option>
            ))}
            <option>Custom itinerary</option>
          </select>
          <span className="pointer-events-none absolute left-4 top-2 text-[11px] text-pine-900/50">Interested in</span>
        </label>
        <label className="relative block sm:col-span-2">
          <textarea rows={4} value={form.message} onChange={set("message")} className={`${field} resize-none`} placeholder="Message" />
          <span className={floatLabel}>Tell us about your dream trip</span>
        </label>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className="group relative flex flex-1 items-center justify-center gap-2 overflow-hidden rounded-full bg-[#25D366] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#25D366]/30"
        >
          <span className="absolute inset-0 -translate-x-full bg-pine-900 transition-transform duration-500 ease-[var(--ease-silk)] group-hover:translate-x-0" />
          <span className="relative flex items-center gap-2">
            <WhatsAppIcon size={18} /> Send on WhatsApp
          </span>
        </button>
        <a
          href={mailto}
          className="flex items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-semibold text-pine-900 ring-1 ring-pine-900/15 transition-colors hover:bg-pine-900 hover:text-cream-50"
        >
          <Mail size={17} /> Send by email
        </a>
      </div>

      <AnimatePresence>
        {sent && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-5 flex items-start gap-3 rounded-2xl bg-lake-100 p-4 text-sm text-lake-700"
            role="status"
          >
            <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
            WhatsApp opened with your enquiry — just press send. If it didn&apos;t open, call us on {site.phones[0].label}.
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
