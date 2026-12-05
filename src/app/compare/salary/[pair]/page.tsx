import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import SiloLinks from "@/components/SiloLinks";
import TakeHomeCompare from "@/components/compare/TakeHomeCompare";
import {
  COMPARE_PAIRS,
  comparePairLabel,
  getComparePair,
} from "@/data/compare-pairs";
import { pageMetadata } from "@/lib/seo";
import { compareHref, compareTakeHome } from "@/lib/take-home-compare";
import { formatMoneyIso } from "@/lib/formatting";

interface PageProps {
  params: Promise<{ pair: string }>;
}

export function generateStaticParams() {
  return COMPARE_PAIRS.map((pair) => ({ pair: pair.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { pair: slug } = await params;
  const pair = getComparePair(slug);
  if (!pair) return {};
  return pageMetadata({
    title: pair.title,
    description: pair.description,
    path: `/compare/salary/${pair.slug}`,
  });
}

export default async function ComparePairPage({ params }: PageProps) {
  const { pair: slug } = await params;
  const pair = getComparePair(slug);
  if (!pair) notFound();

  const snapshot = compareTakeHome(pair.query);
  const start = snapshot.start;
  const other = snapshot.rows.find((row) => !row.isStart);
  const startNet = formatMoneyIso(start.display.net, pair.query.currency, 0);
  const otherNet = other
    ? formatMoneyIso(other.display.net, pair.query.currency, 0)
    : null;

  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-6xl px-4 py-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Compare", href: "/compare" },
            { label: "Take-home pay", href: "/compare/salary" },
            { label: comparePairLabel(pair) },
          ]}
        />

        <div className="mb-8 max-w-[68ch]">
          <h1 className="text-3xl font-bold tracking-[-0.02em] text-foreground">
            {pair.h1}
          </h1>
          <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
            {pair.intro}
          </p>
          {other && otherNet ? (
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              At {pair.query.salary.toLocaleString("en-GB")} {pair.query.currency}{" "}
              gross, {start.location.shortLabel} nets about {startNet} a year and{" "}
              {other.location.shortLabel} nets about {otherNet}, after tax and
              social contributions only.
            </p>
          ) : null}
        </div>

        <TakeHomeCompare initialQuery={pair.query} />

        <p className="mt-8 text-sm text-muted-foreground">
          <Link href={compareHref(pair.query)} className="text-primary hover:underline">
            Share this {comparePairLabel(pair)} comparison
          </Link>
          {" · "}
          <Link href="/compare/salary" className="text-primary hover:underline">
            Open the full take-home tool
          </Link>
        </p>

        <nav className="mt-8" aria-label="Other take-home comparisons">
          <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
            Other pairs
          </h2>
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
            {COMPARE_PAIRS.filter((item) => item.slug !== pair.slug).map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/compare/salary/${item.slug}`}
                  className="text-sm text-primary hover:underline"
                >
                  {comparePairLabel(item)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <FAQSection faqs={pair.faqs} />
        <SiloLinks silo="salary" currentPath="/compare/salary" />
      </main>
      <SiteFooter />
    </>
  );
}
