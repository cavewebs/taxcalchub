import type { ReactNode } from "react";
import { Geist, Geist_Mono, Noto_Sans_JP, Space_Grotesk } from "next/font/google";
import { LOCALE_HTML, type Locale } from "@/data/locale-routes";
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

const notoSansJp = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const skipLabel: Record<string, string> = {
  en: "Skip to content",
  "pt-BR": "Ir para o conteúdo",
  de: "Zum Inhalt springen",
  fr: "Aller au contenu",
  "es-ES": "Saltar al contenido",
  "es-MX": "Saltar al contenido",
  it: "Vai al contenuto",
  nl: "Naar de inhoud",
  pl: "Przejdź do treści",
  ja: "本文へスキップ",
};

export default function Document({
  lang,
  children,
}: {
  lang: Locale | (typeof LOCALE_HTML)[Locale];
  children: ReactNode;
}) {
  const organization = buildOrganizationSchema();
  const isJa = lang === "ja";

  return (
    <html lang={lang}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} ${notoSansJp.variable} ${isJa ? "font-[family-name:var(--font-noto-sans-jp)]" : "font-sans"} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:border focus:border-primary focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary"
        >
          {skipLabel[lang] ?? skipLabel.en}
        </a>
        {children}
      </body>
    </html>
  );
}
