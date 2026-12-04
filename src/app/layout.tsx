import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import GoogleOneTap from "@/components/GoogleOneTap/GoogleOneTap";

// Fonts are self-hosted (src/app/fonts, Latin subset from Google Fonts, all SIL Open Font
// License) so the build never fetches from Google: next/font/google broke on Vercel when Google
// started serving font URLs without a file extension.

// Headlines only, all at 800: one static weight keeps the hero's LCP font small.
const archivo = localFont({
  src: "./fonts/archivo-800.woff2",
  weight: "800",
  variable: "--font-archivo",
  display: "swap",
});

// Variable font, every weight in one file
const inter = localFont({
  src: "./fonts/inter.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: [
    { path: "./fonts/jetbrains-mono-400.woff2", weight: "400" },
    { path: "./fonts/jetbrains-mono-600.woff2", weight: "600" },
    { path: "./fonts/jetbrains-mono-700.woff2", weight: "700" },
  ],
  variable: "--font-jetbrains",
  display: "swap",
  // Numbers only; the fallback mono is fine for the first paint.
  preload: false,
  adjustFontFallback: false,
});

const caveat = localFont({
  src: "./fonts/caveat-500.woff2",
  weight: "500",
  variable: "--font-caveat",
  display: "swap",
  // Only the scanned challan further down the page uses it.
  preload: false,
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://billpromax.com"),
  title: "Bill Pro Max — Scaffolding Rental Management Platform",
  description:
    "AI assistant, instant global search, automated billing, challan tracking, PDF statements, client portals, and business analytics for scaffolding rental businesses.",
  keywords: [
    "scaffolding rental management",
    "billing software",
    "challan tracking",
    "rental business management",
    "GST billing",
    "inventory management",
    "scaffolding business",
    "rental billing platform",
    "AI assistant for rental business",
    "AI challan scanning",
  ],
  openGraph: {
    title: "Bill Pro Max — Scaffolding Rental Management Platform",
    description:
      "AI assistant, global search, automated billing, challan tracking, client portals, and business analytics for scaffolding rental businesses.",
    url: "https://billpromax.com",
    siteName: "Bill Pro Max",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Bill Pro Max — Scaffolding Rental Management Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bill Pro Max — Scaffolding Rental Management Platform",
    description:
      "AI assistant, global search, automated billing, challan tracking, and business analytics for scaffolding rental businesses.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${inter.variable} ${jetbrainsMono.variable} ${caveat.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                name: "Bill Pro Max",
                url: "https://billpromax.com",
                description:
                  "Scaffolding rental management platform with automated billing, challan tracking, and business analytics.",
              },
              {
                "@context": "https://schema.org",
                "@type": "SoftwareApplication",
                name: "Bill Pro Max",
                applicationCategory: "BusinessApplication",
                operatingSystem: "Web",
                description:
                  "Automated billing, challan tracking, PDF statements, client portals, and business analytics for scaffolding rental businesses.",
                offers: {
                  "@type": "Offer",
                  price: "0",
                  priceCurrency: "INR",
                  description: "Free to start",
                },
              },
            ]),
          }}
        />
      </head>
      <body>
        {children}
        <GoogleOneTap />
      </body>
    </html>
  );
}
