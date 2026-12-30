import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import GoogleOneTap from "@/components/GoogleOneTap/GoogleOneTap";
import { STRUCTURED_DATA } from "@/lib/structuredData";

// Fonts are self-hosted (src/app/fonts, Latin subset from Google Fonts, all SIL Open Font
// License) so the build never fetches from Google: next/font/google broke on Vercel when Google
// started serving font URLs without a file extension.

// Headlines only
const dmSerif = localFont({
  src: "./fonts/dm-serif-display-400.woff2",
  weight: "400",
  variable: "--font-dm-serif",
  display: "swap",
});

// Variable font, every weight in one file; includes the rupee sign
const figtree = localFont({
  src: "./fonts/figtree.woff2",
  weight: "300 900",
  variable: "--font-figtree",
  display: "swap",
});

const TITLE = "Bill Pro Max: scaffolding rental software for challans, stock and GST bills";
const DESCRIPTION =
  "Software for scaffolding rental businesses. Make a challan, and the app counts the rent, makes the GST bill and tracks your stock and payments. Free to start.";

export const metadata: Metadata = {
  metadataBase: new URL("https://billpromax.com"),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "scaffolding rental software",
    "scaffolding rental management",
    "challan software",
    "GST billing for rental business",
    "shuttering material rent software",
    "rental stock management",
    "challan photo scan",
    "AI assistant for rental business",
  ],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://billpromax.com",
    siteName: "Bill Pro Max",
    type: "website",
    locale: "en_IN",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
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
    <html lang="en" className={`${dmSerif.variable} ${figtree.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(STRUCTURED_DATA),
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
