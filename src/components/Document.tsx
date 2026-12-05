import type { ReactNode } from "react";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import { buildOrganizationSchema } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin", "latin-ext"],
});

const skipLabel: Record<string, string> = {
  en: "Skip to content",
  "pt-BR": "Ir para o conteúdo",
  de: "Zum Inhalt springen",
};

export default function Document({
  lang,
  children,
}: {
  lang: "en" | "pt-BR" | "de";
  children: ReactNode;
}) {
  const organization = buildOrganizationSchema();

  return (
    <html lang={lang}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} font-sans antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:border focus:border-primary focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary"
        >
          {skipLabel[lang]}
        </a>
        {children}
      </body>
    </html>
  );
}
