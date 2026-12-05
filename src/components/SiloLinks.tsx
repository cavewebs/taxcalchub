import Link from "next/link";

interface SiloPage {
  href: string;
  label: string;
  note?: string;
}

const SILO_MAP: Record<string, { hub: string; guides: string; pages: SiloPage[] }> = {
  salary: {
    hub: "/salary",
    guides: "/guides",
    pages: [
      { href: "/salary/salary-after-tax", label: "Salary after tax", note: "Net pay" },
      { href: "/salary/take-home-pay", label: "Take-home pay", note: "Every pay period" },
      { href: "/salary/salary-to-hourly", label: "Salary to hourly", note: "Rate converter" },
      { href: "/compare/salary", label: "Compare take-home", note: "States and countries" },
    ],
  },
  tax: {
    hub: "/tax",
    guides: "/guides#vat",
    pages: [
      { href: "/tax/vat-calculator", label: "VAT calculator", note: "Add or remove" },
      { href: "/tax/vat-rates", label: "VAT rates by country", note: "26 rates" },
      { href: "/tax/sales-tax", label: "US sales tax", note: "50 states + DC" },
    ],
  },
  freelance: {
    hub: "/freelance",
    guides: "/freelance/freelance-rate",
    pages: [
      { href: "/freelance/freelance-rate-calculator", label: "Freelance rate", note: "Set your rate" },
      { href: "/freelance/day-rate-to-salary", label: "Day rate to salary", note: "Annualise" },
      { href: "/freelance/hourly-to-annual", label: "Hourly to annual", note: "Annualise" },
    ],
  },
};

interface SiloLinksProps {
  silo?: "salary" | "tax" | "freelance";
  currentPath: string;
}

export default function SiloLinks({ silo, currentPath }: SiloLinksProps) {
  const siloKey = silo ?? "salary";
  const siloData = SILO_MAP[siloKey];
  if (!siloData) return null;

  return (
    <nav className="mt-10 border-t border-hairline pt-4" aria-label="Related calculators">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
          Related calculators
        </h2>
        <Link
          href={siloData.guides}
          className="font-mono text-[10px] uppercase tracking-[0.06em] text-primary transition-colors hover:text-primary-hover"
        >
          Read the guides →
        </Link>
      </div>

      <ul className="grid gap-x-8 gap-y-1 sm:grid-cols-2">
        {siloData.pages.map((page) => {
          const isCurrent = currentPath === page.href;
          return (
            <li key={page.href}>
              {isCurrent ? (
                <span className="flex items-baseline justify-between gap-3 border-b border-hairline py-2 text-sm font-medium text-primary">
                  {page.label}
                  <span className="font-mono text-[10px] uppercase tracking-[0.06em]">
                    You are here
                  </span>
                </span>
              ) : (
                <Link
                  href={page.href}
                  className="group flex items-baseline justify-between gap-3 border-b border-hairline py-2 text-sm text-ink transition-[color,padding] duration-150 hover:pl-1.5 hover:text-primary"
                >
                  <span>{page.label}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                    {page.note}
                  </span>
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
