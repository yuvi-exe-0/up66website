import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/data";
import ScrollProgress from "@/components/ScrollProgress";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-playfair",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://up66cafe.com"),
  title: {
    default: "UP66 Cafe | Premium Vegetarian Cafe in Gyanpur, Bhadohi",
    template: "%s | UP66 Cafe",
  },
  description: siteConfig.description,
  keywords: [
    "UP66 Cafe",
    "cafe in Gyanpur",
    "restaurant in Bhadohi",
    "best cafe Bhadohi",
    "vegetarian cafe Uttar Pradesh",
  ],
  openGraph: {
    title: "UP66 Cafe | Adding Value To Your Food",
    description: siteConfig.description,
    url: "https://up66cafe.com",
    siteName: "UP66 Cafe",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "UP66 Cafe | Adding Value To Your Food",
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: "UP66 Cafe",
  image: "https://up66cafe.com/og-image.jpg",
  "@id": "https://up66cafe.com",
  url: "https://up66cafe.com",
  telephone: siteConfig.phone,
  servesCuisine: ["Cafe", "Vegetarian", "Fast Food", "Beverages"],
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.line1,
    addressLocality: "Gyanpur, Bhadohi",
    addressRegion: "Uttar Pradesh",
    postalCode: "221304",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 25.4167,
    longitude: 82.5667,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "10:00",
    closes: "21:00",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: siteConfig.rating,
    reviewCount: siteConfig.reviewCount,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${poppins.variable}`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-ink font-body text-cream antialiased selection:bg-gold selection:text-ink">
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <ScrollProgress />
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
