import Link from "next/link";
import {
  clusterForPath,
  LOCALES,
  LOCALE_HREFLANG,
  LOCALE_PREFIX,
  LOCALE_SWITCH_LABEL,
  type Locale,
} from "@/data/locale-routes";

const SWITCHER_LABEL: Partial<Record<Locale, string>> = {
  en: "Language",
  "pt-BR": "Idioma",
  de: "Sprache",
  fr: "Langue",
  "es-ES": "Idioma",
  "es-MX": "Idioma",
  it: "Lingua",
  nl: "Taal",
  pl: "Język",
  ja: "言語",
};

function homeFor(locale: Locale): string {
  return LOCALE_PREFIX[locale] || "/";
}

export default function LocaleSwitcher({
  locale,
  path,
}: {
  locale: Locale;
  path: string;
}) {
  const cluster = clusterForPath(path);
  const items = LOCALES.map((item) => ({
    locale: item,
    href: cluster?.pages[item] ?? homeFor(item),
  }));

  return (
    <nav aria-label={SWITCHER_LABEL[locale] ?? "Language"}>
      <ul className="flex max-w-[220px] flex-wrap items-center justify-end gap-0.5 font-mono text-[11px] uppercase tracking-[0.08em] sm:max-w-none">
        {items.map((item) => (
          <li key={item.locale}>
            {item.locale === locale ? (
              <span className="px-1.5 py-1 font-semibold text-primary" aria-current="page">
                {LOCALE_SWITCH_LABEL[item.locale]}
              </span>
            ) : (
              <Link
                href={item.href}
                hrefLang={LOCALE_HREFLANG[item.locale]}
                className="px-1.5 py-1 text-muted-foreground hover:text-primary"
              >
                {LOCALE_SWITCH_LABEL[item.locale]}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
