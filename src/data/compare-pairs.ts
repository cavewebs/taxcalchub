import type { CompareQuery } from "@/lib/take-home-compare";
import { getLocationById } from "@/lib/compare-locations";

export interface ComparePairFaq {
  question: string;
  answer: string;
}

export interface ComparePair {
  slug: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  query: CompareQuery;
  faqs: ComparePairFaq[];
}

function vsTitle(fromId: string, toId: string): string {
  const from = getLocationById(fromId)?.shortLabel ?? fromId;
  const to = getLocationById(toId)?.shortLabel ?? toId;
  return `${from} vs ${to}`;
}

export const COMPARE_PAIRS: ComparePair[] = [
  {
    slug: "alabama-new-york",
    title: "Alabama vs New York Take-Home 2026",
    description:
      "Compare take-home pay in Alabama and New York on the same gross salary. Federal plus 2025 state wage tax, with New York City local tax called out separately.",
    h1: "Alabama vs New York take-home pay",
    intro:
      "Same gross salary, two US states. Alabama has a low flat-style wage tax; New York taxes wages more heavily at state level. New York City local income tax is not in these figures.",
    query: {
      salary: 80000,
      currency: "USD",
      from: "us-al",
      to: ["us-ny"],
    },
    faqs: [
      {
        question: "Does the New York figure include New York City tax?",
        answer:
          "No. The engine models New York State wage tax for a single filer. New York City and Yonkers levy extra local income tax, so a city resident keeps less than this New York row.",
      },
      {
        question: "What salary does this Alabama vs New York page use?",
        answer:
          "The published snapshot uses $80,000 USD gross. Change the amount, add DC or another country, and copy the URL to share a different comparison.",
      },
      {
        question: "Is this cost of living in New York versus Alabama?",
        answer:
          "No. It is income tax, FICA, and state wage tax only. Rent, health insurance, and sales tax are outside this tool.",
      },
    ],
  },
  {
    slug: "new-york-dc",
    title: "New York vs DC Take-Home Pay 2026",
    description:
      "Compare take-home pay in New York State and Washington, DC on the same US dollar salary. Federal tax plus each jurisdiction's wage tax.",
    h1: "New York vs Washington, DC take-home pay",
    intro:
      "New York State and the District of Columbia both tax wages, with different brackets and deductions. NYC local tax is still not included in the New York row.",
    query: {
      salary: 80000,
      currency: "USD",
      from: "us-ny",
      to: ["us-dc"],
    },
    faqs: [
      {
        question: "Is DC treated as a state in this comparison?",
        answer:
          "Yes. The District of Columbia has its own individual income tax. The row uses the same 2025 Tax Foundation wage-tax tables as the US states.",
      },
      {
        question: "Why might a New York City job look better here than it pays?",
        answer:
          "City residents pay New York City local income tax on top of state tax. That local tax is not modelled, so the New York take-home is an upstate / non-city figure.",
      },
      {
        question: "Can I add another state to New York vs DC?",
        answer:
          "Yes. Use Add a location on this page, or open the main take-home comparison and mix states with countries in the same run.",
      },
    ],
  },
  {
    slug: "germany-france",
    title: "Germany vs France Take-Home 2026",
    description:
      "Compare take-home pay in Germany and France on the same euro salary. Income tax plus social contributions from each country's calculator.",
    h1: "Germany vs France take-home pay",
    intro:
      "A euro salary taxed in Germany next to the same amount taxed in France. Social contributions are a large share in both systems. This is tax only, not rent or health-insurance shopping.",
    query: {
      salary: 60000,
      currency: "EUR",
      from: "germany",
      to: ["france"],
    },
    faqs: [
      {
        question: "Are Germany and France compared in euros?",
        answer:
          "Yes. The snapshot uses €60,000 gross. Both countries use the euro, so no FX conversion is applied on this pair unless you change the display currency.",
      },
      {
        question: "How accurate is the German social-insurance figure?",
        answer:
          "It is an approximate employee share. The income-tax formula is also averaged by zone rather than the full progressive Tarif. Treat the Germany row as a planning estimate.",
      },
      {
        question: "Does this include French CSG or German church tax?",
        answer:
          "Employee social and health contributions that the salary engine models are included. Church tax in Germany is not. Open each country calculator for the deduction list.",
      },
    ],
  },
  {
    slug: "germany-uk",
    title: "Germany vs UK Take-Home Pay 2026",
    description:
      "Compare take-home pay in Germany and the United Kingdom. Enter a salary in euros or pounds; figures convert with ECB reference rates dated 4 December 2026.",
    h1: "Germany vs United Kingdom take-home pay",
    intro:
      "Germany (euro) against the UK (pounds) on the same entered salary. Each location is taxed in its own currency, then converted with the ECB euro reference rates shown on the page.",
    query: {
      salary: 60000,
      currency: "EUR",
      from: "germany",
      to: ["uk"],
    },
    faqs: [
      {
        question: "How is a euro salary taxed in the UK on this page?",
        answer:
          "The €60,000 is converted to pounds at the ECB rate, UK income tax and National Insurance are applied, then the net is converted back to euros so you can compare it with Germany.",
      },
      {
        question: "Does the UK row include Scottish rates or student loan?",
        answer:
          "No. The UK engine is the England, Wales and Northern Ireland bands, without student loan or pension salary sacrifice.",
      },
      {
        question: "Where do the euro–pound rates come from?",
        answer:
          "European Central Bank euro reference rates for 4 December 2026, stored in this site. They are not live market quotes.",
      },
    ],
  },
  {
    slug: "uk-france",
    title: "UK vs France Take-Home Pay 2026",
    description:
      "Compare take-home pay in the United Kingdom and France on the same salary. Pound and euro figures use ECB reference rates dated 4 December 2026.",
    h1: "United Kingdom vs France take-home pay",
    intro:
      "A sterling salary run through UK income tax and National Insurance, beside the same amount taxed in France. Cross-currency totals use the ECB rates cited below the form.",
    query: {
      salary: 50000,
      currency: "GBP",
      from: "uk",
      to: ["france"],
    },
    faqs: [
      {
        question: "What salary is used for UK vs France?",
        answer:
          "The published snapshot uses £50,000 gross. Switch the currency to euros if you have a euro offer, or add Germany as a third location.",
      },
      {
        question: "Is French take-home lower because of social charges?",
        answer:
          "France's employee social contributions are a large deduction in the engine. Compare the social-contribution line on each card, not only the income-tax line.",
      },
      {
        question: "Does this tell me where I should live?",
        answer:
          "No. It compares tax and social deductions on a salary. Housing, childcare, and public services are not priced here.",
      },
    ],
  },
];

export function getComparePair(slug: string): ComparePair | undefined {
  return COMPARE_PAIRS.find((pair) => pair.slug === slug);
}

export function comparePairLabel(pair: ComparePair): string {
  const from = pair.query.from;
  const to = pair.query.to[0];
  if (!to) return vsTitle(from, from);
  return vsTitle(from, to);
}
