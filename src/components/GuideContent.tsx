"use client";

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

  const faqSchema = faqs.length > 0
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
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            canonicalUrl: canonicalPath,
          }),
        }}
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

      <nav className="mb-6" aria-label="Breadcrumb">
        <ol className="flex items-center space-x-2 text-sm text-muted-foreground">
          {breadcrumbItems.map((item, index) => (
            <li key={item.href} className="flex items-center">
              {index > 0 && <span className="mx-2">/</span>}
              <a href={item.href} className="hover:underline">
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <article className="prose prose-lg max-w-none">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4">{title}</h1>
          <p className="text-lg text-muted-foreground">{description}</p>
        </header>

        {sections.map((section) => (
          <section key={section.id} id={section.id} className="mb-12">
            <h2 className="text-2xl font-semibold text-foreground mb-4">{section.title}</h2>
            <div className="text-muted-foreground leading-relaxed">
              {section.content}
            </div>
          </section>
        ))}

        {faqs.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-foreground mb-6">Frequently Asked Questions</h2>
            <dl className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-card-border rounded-lg p-6">
                  <dt className="font-semibold text-foreground mb-2">{faq.question}</dt>
                  <dd className="text-muted-foreground leading-relaxed">{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {relatedLinks.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-foreground mb-4">Related Resources</h2>
            <ul className="space-y-2">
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
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-primary hover:underline flex items-center gap-2"
                      {...(isExternal
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                      {link.label}
                    </a>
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