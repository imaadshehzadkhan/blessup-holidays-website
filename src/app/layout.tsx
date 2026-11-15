import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import Cursor from "@/components/Cursor";
import Preloader from "@/components/Preloader";
import { site } from "@/lib/site";
import { packages } from "@/lib/data";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});
const cinzel = Cinzel({ variable: "--font-cinzel", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Blessup Holidays — Kashmir Tour Packages, Houseboats & Honeymoon Trips",
    template: "%s · Blessup Holidays",
  },
  description: site.description,
  keywords: [
    "Kashmir tour packages",
    "Kashmir honeymoon package",
    "Srinagar houseboat",
    "Gulmarg tour",
    "Pahalgam trip",
    "Sonamarg tour",
    "Kashmir travel agency",
    "Dal Lake shikara",
    "Kashmir family trip",
    "Blessup Holidays",
  ],
  applicationName: site.name,
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title: "Blessup Holidays — Explore Kashmir",
    description: site.description,
  },
  twitter: { card: "summary_large_image", title: "Blessup Holidays — Explore Kashmir", description: site.description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#08241c",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: site.name,
  slogan: site.tagline,
  description: site.description,
  url: site.url,
  logo: `${site.url}/brand/logo-600.png`,
  image: `${site.url}/brand/logo-600.png`,
  telephone: site.phones.map((p) => p.raw),
  email: site.email,
  areaServed: { "@type": "Place", name: "Kashmir, India" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Srinagar",
    addressRegion: site.address.region,
    addressCountry: "IN",
  },
  founder: { "@type": "Person", name: site.contactPerson },
  sameAs: Object.values(site.socials),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Kashmir Tour Packages",
    itemListElement: packages.map((p) => ({
      "@type": "Offer",
      itemOffered: { "@type": "TouristTrip", name: p.title, url: `${site.url}/packages/${p.slug}` },
    })),
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${cormorant.variable} ${cinzel.variable} ${manrope.variable}`}>
      <body className="grain antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <SmoothScroll>
          <Preloader />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <FloatingActions />
          <Cursor />
        </SmoothScroll>
      </body>
    </html>
  );
}
