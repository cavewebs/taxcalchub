import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";
import { comparisons } from "@/lib/site-index";

export const metadata: Metadata = pageMetadata({
  title: "Compare Tax Rates",
  description:
    "Compare take-home pay across US states and countries, plus VAT/GST and US sales tax tables. Figures match the calculators, with the tax year on every row.",
  path: "/compare",
});

export default function CompareIndexPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-[1200px] px-6 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Compare" }]} />

        <div className="max-w-[68ch]">
          <h1 className="text-[32px] font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-[40px]">
            Compare rates
          </h1>
          <p className="mt-3 text-lg leading-relaxed text-[#374151]">
            Compare take-home pay for a salary you enter, then VAT and US sales
            tax tables. The numbers are the same files the calculators use.
          </p>
        </div>

        <ul className="mt-10 border-t border-[#e5e5e5]">
          {comparisons.map((item) => (
            <li key={item.href} className="border-b border-[#e5e5e5]">
              <Link
                href={item.href}
                className="group flex items-baseline justify-between gap-3 py-4 transition-[padding] duration-150 hover:pl-1.5"
              >
                <span>
                  <span className="block text-[17px] font-medium text-ink transition-colors group-hover:text-primary">
                    {item.title}
                  </span>
                  <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                    {item.note}
                  </span>
                </span>
                <span className="text-muted-foreground" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </>
  );
}
