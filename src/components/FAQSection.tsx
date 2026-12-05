interface FAQ {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  faqs: FAQ[];
  heading?: string;
  inLanguage?: string;
  countLabel?: string;
}

export default function FAQSection({
  faqs,
  heading = "Frequently asked questions",
  inLanguage,
  countLabel,
}: FAQSectionProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...(inLanguage ? { inLanguage } : {}),
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
        ...(inLanguage ? { inLanguage } : {}),
      },
    })),
  };

  return (
    <section className="mt-10">
      <div className="mb-4 flex items-baseline justify-between gap-3 border-b border-hairline pb-2">
        <h2 className="text-xl font-semibold tracking-[-0.01em] text-ink">
          {heading}
        </h2>
        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground tnum">
          {countLabel ?? `${faqs.length} answers`}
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

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </section>
  );
}
