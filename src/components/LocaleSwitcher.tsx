import Link from "next/link";
import {
  clusterForPath,
  LOCALES,
  LOCALE_PREFIX,
  type Locale,
} from "@/data/locale-routes";

const LABELS: Record<Locale, string> = {
  en: "EN",
  "pt-BR": "PT",
  de: "DE",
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
    <nav aria-label={locale === "de" ? "Sprache" : locale === "pt-BR" ? "Idioma" : "Language"}>
      <ul className="flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.08em]">
        {items.map((item) => (
          <li key={item.locale}>
            {item.locale === locale ? (
              <span className="px-2 py-1 font-semibold text-primary" aria-current="page">
                {LABELS[item.locale]}
              </span>
            ) : (
              <Link
                href={item.href}
                hrefLang={item.locale === "pt-BR" ? "pt-BR" : item.locale}
                className="px-2 py-1 text-muted-foreground hover:text-primary"
              >
                {LABELS[item.locale]}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
