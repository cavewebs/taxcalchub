import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Geist Mono is a separate family in next/font; using Geist here silently
// produced a second sans face, so labels were never actually mono.
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// No fixed weight list: the wordmark's weight slider rides the live wght axis.
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "TaxCalcBase – Free Financial Calculators",
    template: "%s | TaxCalcBase",
  },
  description:
    "Free online financial calculators for salary, tax, VAT, sales tax, and freelance rates. Calculate your take-home pay, tax obligations, and freelance earnings instantly.",
  metadataBase: new URL("https://taxcalcbase.com"),
  applicationName: "TaxCalcBase",
  authors: [{ name: "Timchosen Uzua" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "TaxCalcBase",
    url: "https://taxcalcbase.com",
    title: "TaxCalcBase – Free Financial Calculators",
    description:
      "Take-home pay, VAT, sales tax and freelance rates for 17 countries and 51 US states. Instant, private and sourced.",
  },
  twitter: {
    card: "summary",
    title: "TaxCalcBase – Free Financial Calculators",
    description:
      "Free online financial calculators for salary, tax, VAT, sales tax, and freelance rates.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://taxcalcbase.com/",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fafafa",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} font-sans antialiased`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:border focus:border-primary focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
