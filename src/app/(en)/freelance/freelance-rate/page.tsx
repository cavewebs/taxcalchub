import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumbs from "@/components/Breadcrumbs";
import { freelanceRoles } from "@/data/freelance-roles";
import { formatCurrency } from "@/lib/formatting";
import { pageMetadata, buildCanonical } from "@/lib/seo";
import { siteStats } from "@/lib/site-index";

export const metadata: Metadata = pageMetadata({
  title: "Freelance Rates by Role",
  description: `Average freelance hourly and day rates for ${siteStats.roles} roles, with a calculator pre-filled for each one. Benchmarks are a starting point, not a quote.`,
  path: "/freelance/freelance-rate",
});

export default function FreelanceRateIndexPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Freelance rates by role",
    url: buildCanonical("/freelance/freelance-rate"),
    hasPart: freelanceRoles.map((role) => ({
      "@type": "WebPage",
      name: `${role.name} freelance rates`,
      url: buildCanonical(`/freelance/freelance-rate/${role.slug}`),
    })),
  };

  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-[1200px] px-6 py-8">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Freelance", href: "/freelance" },
            { label: "Rates by role" },
          ]}
        />

        <div className="max-w-[68ch]">
          <h1 className="text-[32px] font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-[40px]">
            Freelance rates by role
          </h1>
          <p className="mt-3 text-lg leading-relaxed text-[#374151]">
            Average hourly benchmarks for {siteStats.roles} roles, each with a
            calculator you can adjust. These are starting points, not quotes.
          </p>
        </div>

        <ul className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {freelanceRoles.map((role) => (
            <li key={role.slug} className="border-b border-[#e5e5e5]">
              <Link
                href={`/freelance/freelance-rate/${role.slug}`}
                className="group flex items-baseline justify-between gap-3 py-3 transition-[padding,color] duration-150 hover:pl-1.5 hover:text-primary"
              >
                <span className="text-[15px] text-ink transition-colors group-hover:text-primary">
                  {role.name}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground tnum">
                  {formatCurrency(role.avgHourlyRate)}/hr
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-2 border-t border-hairline pt-4 text-sm">
          <Link href="/freelance/freelance-rate-calculator" className="text-primary hover:underline">
            Open the rate calculator →
          </Link>
          <Link href="/freelance" className="text-primary hover:underline">
            All freelance tools →
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
