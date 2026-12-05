import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { calculators } from "@/lib/site-index";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-[1200px] px-6 py-16">
        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
          404 · Page not found
        </p>
        <h1 className="mt-3 max-w-[24ch] text-[36px] font-semibold leading-tight tracking-[-0.03em] text-ink">
          That page isn&apos;t here.
        </h1>
        <p className="mt-3 max-w-[60ch] text-[17px] leading-relaxed text-[#374151]">
          The link may be out of date. These are the tools people usually want:
        </p>

        <ul className="mt-8 grid gap-x-12 border-t border-[#d4d4d4] sm:grid-cols-2 lg:grid-cols-3">
          {calculators.map((calc) => (
            <li key={calc.href} className="border-b border-[#e5e5e5]">
              <Link
                href={calc.href}
                className="group flex items-baseline justify-between gap-3 py-3 text-[15px] text-ink transition-[padding,color] duration-150 hover:pl-1.5 hover:text-primary"
              >
                {calc.title}
                <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                  {calc.group}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-sm">
          <Link href="/" className="text-primary hover:underline">
            Home →
          </Link>
          <Link href="/about" className="text-primary hover:underline">
            About and sources →
          </Link>
          <Link href="/guides" className="text-primary hover:underline">
            All guides →
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
