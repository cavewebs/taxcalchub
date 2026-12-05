import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import Document from "@/components/Document";
import { siteVerificationMetadata } from "@/lib/site-verification";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "../globals.css";

export const metadata: Metadata = {
  title: {
    default: "TaxCalcBase – Free Financial Calculators",
    template: "%s | TaxCalcBase",
  },
  description:
    "Free online financial calculators for salary, tax, VAT, sales tax, and freelance rates. Calculate your take-home pay, tax obligations, and freelance earnings instantly.",
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  authors: [{ name: "TaxCalcBase" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
  ...siteVerificationMetadata(),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fafafa",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <Document lang="en">{children}</Document>;
}
