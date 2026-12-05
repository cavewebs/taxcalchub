import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import Document from "@/components/Document";
import { siteVerificationMetadata } from "@/lib/site-verification";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "../globals.css";

export const metadata: Metadata = {
  title: {
    default: "TaxCalcBase – Gehalts- und Steuerrechner",
    template: "%s | TaxCalcBase",
  },
  description:
    "Brutto-Netto-Rechner und Umsatzsteuerrechner für Deutschland. Sätze aus amtlichen Quellen für 2026.",
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: SITE_NAME,
  },
  robots: { index: true, follow: true },
  ...siteVerificationMetadata(),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fafafa",
};

export default function DeLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <Document lang="de">{children}</Document>;
}
