import type { Metadata } from "next";
import { Geist, Space_Grotesk } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "TaxCalcBase – Free Financial Calculators",
    template: "%s | TaxCalcBase",
  },
  description:
    "Free online financial calculators for salary, tax, VAT, sales tax, and freelance rates. Calculate your take-home pay, tax obligations, and freelance earnings instantly.",
  metadataBase: new URL("https://taxcalcbase.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "TaxCalcBase",
    url: "https://taxcalcbase.com",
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
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#fafafa" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
