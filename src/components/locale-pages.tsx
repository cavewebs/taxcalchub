import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import Link from "next/link";
import AdPlaceholder from "@/components/AdPlaceholder";
import Breadcrumbs from "@/components/Breadcrumbs";
import CalculatorCard from "@/components/CalculatorCard";
import Document from "@/components/Document";
import FAQSection from "@/components/FAQSection";
import { LocalePage } from "@/components/LocaleChrome";
import LocaleSalaryCalculator from "@/components/calculators/LocaleSalaryCalculator";
import VATCalculator from "@/components/calculators/VATCalculator";
import { getCountryBySlug } from "@/data/countries";
import { LOCALE_SITES } from "@/data/locale-sites";
import { vatRates } from "@/data/vat-rates";
import { isSafeUrl } from "@/lib/formatting";
import { formatLocaleMoney, formatLocalePercent } from "@/lib/i18n-format";
import { calculateSalaryBreakdown } from "@/lib/salary";
import {
  buildCanonical,
  buildWebApplicationSchema,
  pageMetadata,
} from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { siteVerificationMetadata } from "@/lib/site-verification";

export type NewLocale = keyof typeof LOCALE_SITES;

const NOT_FOUND: Record<NewLocale, { title: string; body: string; cta: string }> = {
  fr: {
    title: "Page introuvable",
    body: "Cette adresse n'existe pas dans la version française.",
    cta: "Retour à l'accueil français",
  },
  "es-ES": {
    title: "Página no encontrada",
    body: "Esta dirección no existe en la versión para España.",
    cta: "Volver al inicio de España",
  },
  "es-MX": {
    title: "Página no encontrada",
    body: "Esta dirección no existe en la versión para México.",
    cta: "Volver al inicio de México",
  },
  it: {
    title: "Pagina non trovata",
    body: "Questo indirizzo non esiste nella versione italiana.",
    cta: "Torna alla home italiana",
  },
  nl: {
    title: "Pagina niet gevonden",
    body: "Dit adres bestaat niet in de Nederlandse versie.",
    cta: "Naar de Nederlandse startpagina",
  },
  pl: {
    title: "Nie znaleziono strony",
    body: "Ten adres nie istnieje w polskiej wersji.",
    cta: "Wróć do polskiej strony głównej",
  },
  ja: {
    title: "ページが見つかりません",
    body: "このアドレスは日本語版にはありません。",
    cta: "日本語のトップへ",
  },
};

export const localeViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fafafa",
};

export function localeRootMetadata(locale: NewLocale): Metadata {
  const site = LOCALE_SITES[locale];
  return {
    title: {
      default: site.hub.title,
      template: "%s | TaxCalcBase",
    },
    description: site.hub.description,
    metadataBase: new URL(SITE_URL),
    applicationName: SITE_NAME,
    openGraph: {
      type: "website",
      locale: site.ogLocale,
      siteName: SITE_NAME,
    },
    robots: { index: true, follow: true },
    ...siteVerificationMetadata(),
  };
}

export function LocaleRootLayout({
  locale,
  children,
}: {
  locale: NewLocale;
  children: ReactNode;
}) {
  return <Document lang={LOCALE_SITES[locale].htmlLang}>{children}</Document>;
}

export function LocaleNotFound({ locale }: { locale: NewLocale }) {
  const site = LOCALE_SITES[locale];
  const copy = NOT_FOUND[locale];
  return (
    <main id="main" className="mx-auto max-w-xl px-6 py-24 text-center">
      <h1 className="text-3xl font-semibold tracking-[-0.02em] text-ink">{copy.title}</h1>
      <p className="mt-3 text-muted-foreground">{copy.body}</p>
      <Link href={site.paths.home} className="mt-6 inline-block text-primary hover:underline">
        {copy.cta}
      </Link>
    </main>
  );
}

function moneyFn(locale: NewLocale, currency: string) {
  return (value: number) => formatLocaleMoney(value, locale, currency);
}

function sampleParts(
  site: (typeof LOCALE_SITES)[NewLocale],
  sample: ReturnType<typeof calculateSalaryBreakdown>,
  money: (value: number) => string
) {
  const parts = [`${site.salary.taxLabel} ${money(sample.incomeTax / 12)}`];
  if (sample.socialSecurity) {
    parts.push(`${site.salary.socialLabel} ${money(sample.socialSecurity / 12)}`);
  }
  if (sample.healthContribution && site.salary.healthLabel) {
    parts.push(`${site.salary.healthLabel} ${money(sample.healthContribution / 12)}`);
  }
  return parts;
}

export function localeHubMetadata(locale: NewLocale): Metadata {
  const site = LOCALE_SITES[locale];
  return {
    ...pageMetadata({
      title: site.hub.title,
      description: site.hub.description,
      path: site.paths.home,
      locale: site.ogLocale,
    }),
    title: { absolute: site.hub.title },
  };
}

export function LocaleHubPage({ locale }: { locale: NewLocale }) {
  const site = LOCALE_SITES[locale];
  const country = getCountryBySlug(site.countrySlug)!;
  const sample = calculateSalaryBreakdown(country, site.sampleMonthly * 12);
  const money = moneyFn(locale, site.currency);
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.hub.title,
    inLanguage: site.htmlLang,
    url: buildCanonical(site.paths.home),
    description: site.hub.description,
  };

  return (
    <LocalePage locale={locale} path={site.paths.home}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
        {site.hub.kicker}
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-5xl">
        {site.hub.h1}
      </h1>
      <p className="mt-4 max-w-[52ch] text-[17px] leading-relaxed text-[#374151]">
        {site.hub.intro}
      </p>

      <section className="mt-8 rounded border border-[#e5e5e5] bg-card p-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
          {site.hub.sampleNote}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-[#374151]">
          {sampleParts(site, sample, money).join(". ")}. {site.salary.monthNet}{" "}
          <strong className="text-ink">{money(sample.net / 12)}</strong>. {site.salary.yearNet}{" "}
          {money(sample.net)}.
        </p>
        <Link
          href={site.paths.salary}
          className="mt-4 inline-flex items-center gap-2 bg-primary px-4 py-3 text-sm font-semibold text-white hover:bg-primary-hover"
          style={{ borderRadius: 4 }}
        >
          {site.hub.cta}
          <span aria-hidden="true">→</span>
        </Link>
      </section>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {site.hub.tools.map((tool) => (
          <li key={tool.href}>
            <Link
              href={tool.href}
              className="block h-full rounded border border-[#e5e5e5] bg-card p-5 hover:border-primary"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                {tool.note}
              </p>
              <h2 className="mt-1 text-lg font-semibold text-ink">{tool.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{tool.body}</p>
            </Link>
          </li>
        ))}
      </ul>
    </LocalePage>
  );
}

export function localeSalaryMetadata(locale: NewLocale): Metadata {
  const site = LOCALE_SITES[locale];
  return pageMetadata({
    title: site.salary.title,
    description: site.salary.description,
    path: site.paths.salary,
    locale: site.ogLocale,
  });
}

export function LocaleSalaryPage({ locale }: { locale: NewLocale }) {
  const site = LOCALE_SITES[locale];
  const country = getCountryBySlug(site.countrySlug)!;
  const money = moneyFn(locale, site.currency);
  const sample = calculateSalaryBreakdown(country, site.sampleMonthly * 12);
  const appSchema = buildWebApplicationSchema(
    site.salary.title,
    site.salary.description,
    buildCanonical(site.paths.salary)
  );

  return (
    <LocalePage locale={locale} path={site.paths.salary}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ ...appSchema, inLanguage: site.htmlLang }),
        }}
      />
      <Breadcrumbs items={site.salary.breadcrumbs} />
      <h1 className="text-3xl font-bold text-ink sm:text-4xl">{site.salary.title}</h1>
      <p className="mt-3 text-lg text-muted-foreground">{site.salary.lead}</p>

      <div className="mt-8">
        <LocaleSalaryCalculator
          locale={locale}
          countrySlug={site.countrySlug}
          currency={site.currency}
          defaultMonthly={String(site.sampleMonthly)}
          labels={{
            grossLabel: site.salary.grossLabel,
            netLabel: site.salary.netLabel,
            taxLabel: site.salary.taxLabel,
            socialLabel: site.salary.socialLabel,
            healthLabel: site.salary.healthLabel,
            monthGross: site.salary.monthGross,
            monthNet: site.salary.monthNet,
            yearGross: site.salary.yearGross,
            yearNet: site.salary.yearNet,
            empty: site.salary.empty,
            copy: site.salary.copy,
            yearPrefix: site.salary.yearPrefix,
            caveats: site.salary.caveats,
          }}
        />
      </div>

      <AdPlaceholder slot="below-calculator" className="mt-8" />

      <section className="mt-8 rounded border border-[#e5e5e5] bg-card p-4">
        <h2 className="text-sm font-semibold text-ink">
          {site.salary.exampleTitle}: {money(site.sampleMonthly)} {site.salary.monthGross.toLowerCase()}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {sampleParts(site, sample, money).join(". ")}. {site.salary.monthNet}{" "}
          {money(sample.net / 12)}. {site.salary.yearNet} {money(sample.net)}.
        </p>
      </section>

      <section className="mt-8 rounded border border-[#e5e5e5] bg-card p-4">
        <h2 className="text-sm font-semibold text-ink">{site.salary.sourcesTitle}</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          {country.sources.map((source, index) => (
            <li key={source.url}>
              {isSafeUrl(source.url) ? (
                <a href={source.url} className="text-primary hover:underline">
                  {site.salary.sourceLabels[index] ?? source.label}
                </a>
              ) : (
                site.salary.sourceLabels[index] ?? source.label
              )}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-muted-foreground">
          <Link href={site.paths.salaryGuide} className="text-primary hover:underline">
            {site.salary.guideLink}
          </Link>
        </p>
      </section>

      <FAQSection
        faqs={site.salary.faqs}
        heading={site.salary.faqHeading}
        inLanguage={site.htmlLang}
        countLabel={site.salary.faqCount(site.salary.faqs.length)}
      />
    </LocalePage>
  );
}

export function localeSalaryGuideMetadata(locale: NewLocale): Metadata {
  const site = LOCALE_SITES[locale];
  return pageMetadata({
    title: site.salary.guideTitle,
    description: site.salary.guideDescription,
    path: site.paths.salaryGuide,
    locale: site.ogLocale,
  });
}

export function LocaleSalaryGuidePage({ locale }: { locale: NewLocale }) {
  const site = LOCALE_SITES[locale];
  const country = getCountryBySlug(site.countrySlug)!;
  const money = moneyFn(locale, site.currency);
  const sample = calculateSalaryBreakdown(country, site.sampleMonthly * 12);

  return (
    <LocalePage locale={locale} path={site.paths.salaryGuide}>
      <Breadcrumbs
        items={[
          ...site.salary.breadcrumbs.slice(0, 1),
          {
            label: site.salary.breadcrumbs[1]?.label ?? site.salary.title,
            href: site.paths.salary,
          },
          { label: site.salary.guideTitle },
        ]}
      />
      <h1 className="text-3xl font-bold text-ink sm:text-4xl">{site.salary.guideTitle}</h1>
      <p className="mt-3 text-lg text-muted-foreground">{site.salary.guideLead}</p>

      <article className="mt-8 space-y-8 text-[15px] leading-relaxed text-[#374151]">
        {site.salary.guideSections.map((section, index) => (
          <section key={section.title}>
            <h2 className="text-xl font-semibold text-ink">{section.title}</h2>
            <p className="mt-2">{section.body}</p>
            {index === 0 ? (
              <p className="mt-3 rounded border border-[#e5e5e5] bg-card p-4 text-sm">
                {money(site.sampleMonthly)} · {sampleParts(site, sample, money).join(", ")},{" "}
                {site.salary.monthNet} {money(sample.net / 12)}.
              </p>
            ) : null}
          </section>
        ))}
      </article>

      <p className="mt-8 text-sm">
        <Link href={site.paths.salary} className="text-primary hover:underline">
          {site.salary.calculatorLink}
        </Link>
      </p>

      <FAQSection
        faqs={site.salary.faqs}
        heading={site.salary.faqHeading}
        inLanguage={site.htmlLang}
        countLabel={site.salary.faqCount(site.salary.faqs.length)}
      />
    </LocalePage>
  );
}

export function localeVatMetadata(locale: NewLocale): Metadata {
  const site = LOCALE_SITES[locale];
  return pageMetadata({
    title: site.vat.title,
    description: site.vat.description,
    path: site.paths.vat,
    locale: site.ogLocale,
  });
}

export function LocaleVatPage({ locale }: { locale: NewLocale }) {
  const site = LOCALE_SITES[locale];
  const data = vatRates.find((item) => item.slug === site.vatSlug)!;
  const money = moneyFn(locale, site.currency);
  const exampleNet = site.currency === "JPY" ? 10000 : 1000;
  const exampleVat = exampleNet * (data.standardRate / 100);
  const exampleGross = exampleNet + exampleVat;
  const rate = formatLocalePercent(data.standardRate, locale);
  const appSchema = buildWebApplicationSchema(
    site.vat.title,
    site.vat.description,
    buildCanonical(site.paths.vat)
  );

  return (
    <LocalePage locale={locale} path={site.paths.vat}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ ...appSchema, inLanguage: site.htmlLang }),
        }}
      />
      <Breadcrumbs items={site.vat.breadcrumbs} />
      <h1 className="text-3xl font-bold text-ink sm:text-4xl">{site.vat.title}</h1>
      <p className="mt-3 text-lg text-muted-foreground">{site.vat.lead}</p>

      <div
        className={`mb-8 mt-8 grid gap-4 ${data.reducedRates.length ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}
      >
        <div className="rounded border border-[#e5e5e5] bg-card p-5 text-center">
          <p className="text-sm text-muted-foreground">{site.vat.standardLabel}</p>
          <p className="mt-1 text-3xl font-bold text-primary">{rate}</p>
        </div>
        {data.reducedRates.length ? (
          <div className="rounded border border-[#e5e5e5] bg-card p-5 text-center">
            <p className="text-sm text-muted-foreground">{site.vat.reducedLabel}</p>
            <p className="mt-1 text-3xl font-bold text-ink">
              {data.reducedRates.map((item) => formatLocalePercent(item, locale)).join(", ")}
            </p>
          </div>
        ) : null}
        <div className="rounded border border-[#e5e5e5] bg-card p-5 text-center">
          <p className="text-sm text-muted-foreground">{site.vat.currencyLabel}</p>
          <p className="mt-1 text-3xl font-bold text-ink">
            {data.currency} ({data.currencySymbol})
          </p>
        </div>
      </div>

      <CalculatorCard>
        <VATCalculator
          defaultRate={data.standardRate}
          currencySymbol={data.currencySymbol}
          currency={site.currency}
          locale={locale}
        />
      </CalculatorCard>

      <AdPlaceholder slot="below-calculator" className="mt-8" />

      <section className="mt-8 rounded border border-[#e5e5e5] bg-card p-4">
        <h2 className="text-sm font-semibold text-ink">{site.vat.exampleTitle}</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {site.vat.exampleBody(money(exampleNet), rate, money(exampleVat), money(exampleGross))}
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          <Link href={site.paths.vatGuide} className="text-primary hover:underline">
            {site.vat.guideLink}
          </Link>
        </p>
      </section>

      <section className="mt-8 rounded border border-[#e5e5e5] bg-card p-4">
        <h2 className="text-sm font-semibold text-ink">{site.vat.sourcesTitle}</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          {data.sources.map((source) => (
            <li key={source.url}>
              {isSafeUrl(source.url) ? (
                <a href={source.url} className="text-primary hover:underline">
                  {site.vat.sourceLabel}
                </a>
              ) : (
                site.vat.sourceLabel
              )}
            </li>
          ))}
        </ul>
      </section>

      <FAQSection
        faqs={site.vat.faqs}
        heading={site.vat.faqHeading}
        inLanguage={site.htmlLang}
        countLabel={site.vat.faqCount(site.vat.faqs.length)}
      />
    </LocalePage>
  );
}

export function localeVatGuideMetadata(locale: NewLocale): Metadata {
  const site = LOCALE_SITES[locale];
  return pageMetadata({
    title: site.vat.guideTitle,
    description: site.vat.guideDescription,
    path: site.paths.vatGuide,
    locale: site.ogLocale,
  });
}

export function LocaleVatGuidePage({ locale }: { locale: NewLocale }) {
  const site = LOCALE_SITES[locale];

  return (
    <LocalePage locale={locale} path={site.paths.vatGuide}>
      <Breadcrumbs
        items={[
          ...site.vat.breadcrumbs.slice(0, 1),
          { label: site.vat.breadcrumbs[1]?.label ?? site.vat.title, href: site.paths.vat },
          { label: site.vat.guideTitle },
        ]}
      />
      <h1 className="text-3xl font-bold text-ink sm:text-4xl">{site.vat.guideTitle}</h1>
      <p className="mt-3 text-lg text-muted-foreground">{site.vat.guideDescription}</p>

      <article className="mt-8 space-y-8 text-[15px] leading-relaxed text-[#374151]">
        {site.vat.guideSections.map((section) => (
          <section key={section.title}>
            <h2 className="text-xl font-semibold text-ink">{section.title}</h2>
            <p className="mt-2">{section.body}</p>
          </section>
        ))}
      </article>

      <p className="mt-8 text-sm">
        <Link href={site.paths.vat} className="text-primary hover:underline">
          {site.vat.calculatorLink}
        </Link>
      </p>

      <FAQSection
        faqs={site.vat.faqs}
        heading={site.vat.faqHeading}
        inLanguage={site.htmlLang}
        countLabel={site.vat.faqCount(site.vat.faqs.length)}
      />
    </LocalePage>
  );
}
