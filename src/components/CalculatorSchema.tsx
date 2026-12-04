import { buildCanonical } from "@/lib/seo";

interface CalculatorSchemaProps {
  name: string;
  description: string;
  path: string;
  category?: "FinanceApplication" | "BusinessApplication";
}

/**
 * WebApplication markup for tool pages. BreadcrumbList is emitted by
 * <Breadcrumbs />; FAQPage by <FAQSection />.
 */
export default function CalculatorSchema({
  name,
  description,
  path,
  category = "FinanceApplication",
}: CalculatorSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    description,
    url: buildCanonical(path),
    applicationCategory: category,
    operatingSystem: "Web Browser",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
