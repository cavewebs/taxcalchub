import type { ReactNode } from "react";
import Link from "next/link";
import LocaleSwitcher from "@/components/LocaleSwitcher";
import { LOCALE_PREFIX } from "@/data/locale-routes";
import { LOCALE_SITES, type HubLocale } from "@/data/locale-sites";

const LEGACY = {
  "pt-BR": {
    home: "Início",
    brandNote: "Calculadoras em português",
    nav: [
      { href: "/pt-br/salario-liquido", label: "Salário líquido" },
      { href: "/pt-br/salario-liquido/guia", label: "Guia CLT" },
      { href: "/pt-br/icms", label: "ICMS" },
      { href: "/pt-br/icms/guia", label: "Guia ICMS" },
    ],
    english: "English site",
    privacy: "Privacidade",
    sources: "Fontes",
  },
  de: {
    home: "Start",
    brandNote: "Rechner auf Deutsch",
    nav: [
      { href: "/de/brutto-netto-rechner", label: "Brutto-Netto" },
      { href: "/de/brutto-netto-rechner/leitfaden", label: "Leitfaden Gehalt" },
      { href: "/de/ust-rechner", label: "USt-Rechner" },
      { href: "/de/ust-rechner/leitfaden", label: "Leitfaden USt" },
    ],
    english: "English site",
    privacy: "Datenschutz",
    sources: "Quellen",
  },
} as const;

function chromeFor(locale: HubLocale) {
  if (locale === "pt-BR" || locale === "de") return LEGACY[locale];
  return LOCALE_SITES[locale].chrome;
}

function homeFor(locale: HubLocale) {
  return LOCALE_PREFIX[locale] || "/";
}

export function LocaleHeader({ locale, path }: { locale: HubLocale; path: string }) {
  const t = chromeFor(locale);
  const home = homeFor(locale);

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-paper">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-6">
        <Link href={home} className="flex items-baseline gap-3">
          <span
            className="text-[22px] font-semibold leading-none tracking-[-0.02em] text-ink sm:text-[26px]"
            style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
          >
            TaxCalcBase
          </span>
          <span className="hidden text-[11px] uppercase tracking-[0.08em] text-muted-foreground sm:inline">
            {t.brandNote}
          </span>
        </Link>
        <nav className="hidden items-center gap-4 text-sm md:flex" aria-label={t.home}>
          {t.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`hover:text-primary ${path === item.href ? "font-medium text-primary" : "text-ink"}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <LocaleSwitcher locale={locale} path={path} />
      </div>
      <nav
        className="flex gap-4 overflow-x-auto border-t border-hairline px-6 py-2 text-sm md:hidden"
        aria-label={t.home}
      >
        {t.nav.map((item) => (
          <Link key={item.href} href={item.href} className="shrink-0 text-ink hover:text-primary">
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function LocalePage({
  locale,
  path,
  children,
}: {
  locale: HubLocale;
  path: string;
  children: ReactNode;
}) {
  return (
    <>
      <LocaleHeader locale={locale} path={path} />
      <main id="main" className="mx-auto max-w-4xl px-6 py-8">
        {children}
      </main>
      <LocaleFooter locale={locale} />
    </>
  );
}

export function LocaleFooter({ locale }: { locale: HubLocale }) {
  const t = chromeFor(locale);
  const year = new Date().getFullYear();
  const home = homeFor(locale);

  return (
    <footer className="border-t border-hairline bg-footer">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm">
        <p className="text-muted-foreground">© {year} TaxCalcBase</p>
        <div className="flex flex-wrap gap-4">
          <Link href={home} className="hover:text-primary">
            {t.home}
          </Link>
          <Link href="/" className="hover:text-primary">
            {t.english}
          </Link>
          <Link href="/privacy" className="hover:text-primary">
            {t.privacy}
          </Link>
          <Link href="/about" className="hover:text-primary">
            {t.sources}
          </Link>
        </div>
      </div>
    </footer>
  );
}
