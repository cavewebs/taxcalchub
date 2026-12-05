import type { MetadataRoute } from "next";
import { countries } from "@/data/countries";
import { vatRates } from "@/data/vat-rates";
import { usStates } from "@/data/us-states";
import { usStateTaxes } from "@/data/us-state-tax";
import { freelanceRoles } from "@/data/freelance-roles";
import { COMPARE_PAIRS } from "@/data/compare-pairs";
import { PAGE_CLUSTERS } from "@/data/locale-routes";
import { sitemapLastmod } from "@/lib/sitemap-dates";
import { buildCanonical, hreflangMapForPath } from "@/lib/seo";

export const dynamic = "force-static";

function entry(
  path: string,
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
  priority: number
): MetadataRoute.Sitemap[number] {
  const languages = hreflangMapForPath(path);
  return {
    url: buildCanonical(path),
    lastModified: sitemapLastmod(path),
    changeFrequency,
    priority,
    ...(languages ? { alternates: { languages } } : {}),
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    entry("/", "monthly", 1.0),
    entry("/about", "yearly", 0.6),
    entry("/salary", "monthly", 0.9),
    entry("/salary/salary-after-tax", "monthly", 0.8),
    entry("/salary/take-home-pay", "monthly", 0.8),
    entry("/salary/salary-to-hourly", "monthly", 0.8),
    entry("/tax", "monthly", 0.9),
    entry("/tax/vat-calculator", "monthly", 0.8),
    entry("/tax/vat-rates", "monthly", 0.8),
    entry("/tax/sales-tax", "monthly", 0.8),
    entry("/freelance", "monthly", 0.9),
    entry("/freelance/freelance-rate", "monthly", 0.8),
    entry("/freelance/freelance-rate-calculator", "monthly", 0.8),
    entry("/freelance/day-rate-to-salary", "monthly", 0.8),
    entry("/freelance/hourly-to-annual", "monthly", 0.8),
    entry("/guides", "monthly", 0.8),
    entry("/privacy", "yearly", 0.2),
    entry("/terms", "yearly", 0.2),
  ];

  const countryPages = countries.map((c) =>
    entry(`/salary/salary-after-tax/${c.slug}`, "monthly", 0.7)
  );
  const vatCountryPages = vatRates.map((c) =>
    entry(`/tax/vat-rates/${c.slug}`, "monthly", 0.7)
  );
  const statePages = usStates.map((s) =>
    entry(`/tax/sales-tax/${s.slug}`, "monthly", 0.7)
  );
  const stateSalaryPages = usStateTaxes.map((s) =>
    entry(`/salary/salary-after-tax/us/${s.slug}`, "monthly", 0.7)
  );
  const rolePages = freelanceRoles.map((r) =>
    entry(`/freelance/freelance-rate/${r.slug}`, "monthly", 0.7)
  );
  const countryGuidePages = countries.map((c) =>
    entry(`/salary/salary-after-tax/${c.slug}/guide`, "monthly", 0.6)
  );
  const vatGuidePages = vatRates.map((c) =>
    entry(`/tax/vat-rates/${c.slug}/guide`, "monthly", 0.6)
  );
  const localizedPages: MetadataRoute.Sitemap = PAGE_CLUSTERS.flatMap((cluster) =>
    Object.entries(cluster.pages)
      .filter(([locale]) => locale !== "en")
      .map(([, path]) => entry(path, "monthly", 0.8))
  );

  const comparePages: MetadataRoute.Sitemap = [
    entry("/compare", "monthly", 0.7),
    entry("/compare/salary", "monthly", 0.8),
    ...COMPARE_PAIRS.map((pair) =>
      entry(`/compare/salary/${pair.slug}`, "monthly", 0.7)
    ),
    entry("/compare/vat-rates", "monthly", 0.8),
    entry("/compare/us-sales-tax", "monthly", 0.8),
  ];

  return [
    ...staticPages,
    ...localizedPages,
    ...comparePages,
    ...countryPages,
    ...countryGuidePages,
    ...vatCountryPages,
    ...vatGuidePages,
    ...statePages,
    ...stateSalaryPages,
    ...rolePages,
  ];
}
