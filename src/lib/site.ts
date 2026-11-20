/**
 * Central business configuration for Blessup Holidays.
 * Update contact details, socials and the live domain here; every page reads from this file.
 */
export const site = {
  name: "Blessup Holidays",
  tagline: "Explore Kashmir",
  description:
    "Blessup Holidays is a Kashmir travel agency crafting handpicked tour packages to Srinagar, Gulmarg, Pahalgam, Sonamarg and Leh Ladakh, plus holidays to Vietnam, Malaysia and Mauritius — houseboat stays, snow adventures, honeymoon escapes and private cabs, planned by locals.",
  // TODO: replace with the live domain once it is connected.
  url: "https://blessupholidays.com",
  contactPerson: "Md Taheena Kifayat",
  phones: [
    { label: "+91 95966 39935", raw: "+919596639935" },
    { label: "+91 96225 52867", raw: "+919622552867" },
  ],
  /** WhatsApp number used for every enquiry (country code, no "+"). */
  whatsapp: "919596639935",
  // TODO: replace with the business email address.
  email: "info@blessupholidays.com",
  address: {
    line: "Srinagar, Jammu & Kashmir",
    region: "Jammu and Kashmir",
    country: "India",
  },
  mapQuery: "Dal Lake, Srinagar, Jammu and Kashmir",
  hours: "Open daily · 9:00 AM – 9:00 PM",
  // TODO: replace with the real social profile links.
  socials: {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    youtube: "https://www.youtube.com/",
  },
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/packages", label: "Packages" },
  { href: "/transport", label: "Transport" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
] as const;

/** Build a wa.me link with a pre-filled message. */
export function waLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const defaultWaMessage =
  "Hello Blessup Holidays! 👋 I'd like to plan a trip to Kashmir. Please share the best packages and prices.";

export function packageWaMessage(title: string, duration?: string) {
  return `Hello Blessup Holidays! 👋\n\nI'm interested in the *${title}*${duration ? ` (${duration})` : ""} package.\n\nPlease share the itinerary, price and availability.`;
}

export function vehicleWaMessage(vehicle: string, seats?: string) {
  return `Hello Blessup Holidays! 👋\n\nI'd like to book a *${vehicle}*${seats ? ` (${seats} seats)` : ""}.\n\nPick-up: ___\nDrop / route: ___\nDates: ___\nTravellers: ___\n\nPlease share the fare.`;
}
