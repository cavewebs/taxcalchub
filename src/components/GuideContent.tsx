"use client";

import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { buildBreadcrumbList } from "@/lib/seo";

export interface GuideSection {
  id: string;
  title: string;
  content: React.ReactNode;
}

export interface GuideContentProps {
  title: string;
  description: string;
  breadcrumbItems: { label: string; href: string }[];
  canonicalPath: string;
  sections: GuideSection[];
  faqs?: Array<{ question: string; answer: string }>;
  relatedLinks?: Array<{ label: string; href: string }>;
}

export function GuideContent({
  title,
  description,
  breadcrumbItems,
  canonicalPath,
  sections,
  faqs = [],
  relatedLinks = [],
}: GuideContentProps) {
  const breadcrumbSchema = buildBreadcrumbList(breadcrumbItems);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description: description,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalPath,
    },
    author: {
      "@type": "Organization",
      name: "TaxCalcBase",
    },
    publisher: {
      "@type": "Organization",
      name: "TaxCalcBase",
    },
  };

  const faqSchema =
    faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <Breadcrumbs
        items={breadcrumbItems.map((item, index) =>
          index === breadcrumbItems.length - 1 ? { label: item.label } : item
        )}
      />

      <article>
        <header className="max-w-[72ch] border-b border-[#d4d4d4] pb-6">
          <h1 className="text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[40px]">
            {title}
          </h1>
          <p className="mt-3 text-[17px] leading-relaxed text-[#374151]">{description}</p>
        </header>

        {sections.map((section, index) => (
          <section key={section.id} id={section.id} className="mt-10 scroll-mt-24">
            <div className="mb-4 flex items-baseline gap-3 border-b border-hairline pb-2">
              <span className="font-mono text-[10px] text-muted-foreground tnum">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2 className="text-[22px] font-semibold tracking-[-0.01em] text-ink">
                {section.title}
              </h2>
            </div>
            <div className="space-y-4 text-[15px] leading-[1.7] text-[#374151] [&_a]:text-primary [&_a:hover]:underline [&_h3]:mt-6 [&_h3]:font-semibold [&_h3]:text-ink [&_li]:mb-1.5 [&_strong]:font-semibold [&_strong]:text-ink [&_table]:w-full [&_table]:border-collapse [&_td]:border-b [&_td]:border-[#e5e5e5] [&_td]:py-2 [&_td]:text-[13px] [&_th]:border-b [&_th]:border-[#d4d4d4] [&_th]:py-2 [&_th]:text-left [&_th]:font-mono [&_th]:text-[10px] [&_th]:font-semibold [&_th]:uppercase [&_th]:tracking-[0.06em] [&_th]:text-muted-foreground [&_ul]:list-disc [&_ul]:pl-5">
              {section.content}
            </div>
          </section>
        ))}

        {faqs.length > 0 && (
          <section className="mt-12">
            <div className="mb-4 flex items-baseline justify-between gap-3 border-b border-[#d4d4d4] pb-2">
              <h2 className="text-[22px] font-semibold tracking-[-0.01em] text-ink">
                Frequently asked questions
              </h2>
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground tnum">
                {faqs.length} answers
              </span>
            </div>
            <div className="divide-y divide-[#e5e5e5] border-y border-[#e5e5e5]">
              {faqs.map((faq, index) => (
                <details key={faq.question} className="group">
                  <summary className="flex cursor-pointer list-none items-start gap-3 py-4 [&::-webkit-details-marker]:hidden">
                    <span className="mt-0.5 w-6 shrink-0 font-mono text-[10px] text-muted-foreground tnum">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 text-[15px] font-medium leading-snug text-ink">
                      {faq.question}
                    </span>
                    <span
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-[#e5e5e5] font-mono text-[11px] text-muted-foreground transition-transform duration-150 group-open:rotate-45"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <p className="pb-4 pl-9 pr-8 text-sm leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>
        )}

        {relatedLinks.length > 0 && (
          <section className="mt-12 border-t border-hairline pt-4">
            <h2 className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
              Related resources
            </h2>
            <ul>
              {relatedLinks.map((link) => {
                const isExternal = (() => {
                  try {
                    const url = new URL(link.href, "https://taxcalcbase.com");
                    return url.origin !== "https://taxcalcbase.com";
                  } catch {
                    return true;
                  }
                })();
                return (
                  <li key={link.href} className="border-b border-[#e5e5e5]">
                    {isExternal ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-baseline justify-between gap-3 py-2.5 text-[15px] text-ink transition-[padding,color] duration-150 hover:pl-1.5 hover:text-primary"
                      >
                        {link.label}
                        <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                          External ↗
                        </span>
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="group flex items-baseline justify-between gap-3 py-2.5 text-[15px] text-ink transition-[padding,color] duration-150 hover:pl-1.5 hover:text-primary"
                      >
                        {link.label}
                        <span className="text-muted-foreground" aria-hidden="true">
                          →
                        </span>
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        )}
      </article>
    </>
  );
}
