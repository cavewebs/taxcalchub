import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import Document from "@/components/Document";
import { siteVerificationMetadata } from "@/lib/site-verification";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "../globals.css";

export const metadata: Metadata = {
  title: {
    default: "TaxCalcBase – Calculadoras de salário e imposto",
    template: "%s | TaxCalcBase",
  },
  description:
    "Calcule o salário líquido CLT, o INSS, o IRRF e o ICMS no Brasil. As alíquotas vêm de tabelas oficiais de 2026.",
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  openGraph: {
    type: "website",
    locale: "pt_BR",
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

export default function PtBrLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <Document lang="pt-BR">{children}</Document>;
}
