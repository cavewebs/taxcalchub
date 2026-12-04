import type { MetadataRoute } from "next";
import { countries } from "@/data/countries";
import { vatRates } from "@/data/vat-rates";
import { usStates } from "@/data/us-states";
import { usStateTaxes } from "@/data/us-state-tax";
import { freelanceRoles } from "@/data/freelance-roles";

export const dynamic = "force-static";

const BASE_URL = "https://taxcalcbase.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, changeFrequency: "monthly", priority: 1.0 },
    { url: `${BASE_URL}/salary`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/salary/salary-after-tax`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/salary/take-home-pay`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/salary/salary-to-hourly`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/tax`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/tax/vat-calculator`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/tax/vat-rates`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/tax/sales-tax`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/freelance`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/freelance/freelance-rate`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/freelance/freelance-rate-calculator`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/freelance/day-rate-to-salary`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/freelance/hourly-to-annual`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/guides`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${BASE_URL}/terms`, changeFrequency: "yearly", priority: 0.2 },
  ];

  const countryPages: MetadataRoute.Sitemap = countries.map((c) => ({
    url: `${BASE_URL}/salary/salary-after-tax/${c.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const vatCountryPages: MetadataRoute.Sitemap = vatRates.map((c) => ({
    url: `${BASE_URL}/tax/vat-rates/${c.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const statePages: MetadataRoute.Sitemap = usStates.map((s) => ({
    url: `${BASE_URL}/tax/sales-tax/${s.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const stateSalaryPages: MetadataRoute.Sitemap = usStateTaxes.map((s) => ({
    url: `${BASE_URL}/salary/salary-after-tax/us/${s.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const rolePages: MetadataRoute.Sitemap = freelanceRoles.map((r) => ({
    url: `${BASE_URL}/freelance/freelance-rate/${r.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const countryGuidePages: MetadataRoute.Sitemap = countries.map((c) => ({
    url: `${BASE_URL}/salary/salary-after-tax/${c.slug}/guide`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const vatGuidePages: MetadataRoute.Sitemap = vatRates.map((c) => ({
    url: `${BASE_URL}/tax/vat-rates/${c.slug}/guide`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const comparePages: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/compare/vat-rates`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/compare/us-sales-tax`, changeFrequency: "monthly", priority: 0.8 },
  ];

  return [
    ...staticPages,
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