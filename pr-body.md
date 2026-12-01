## Summary

Implements comprehensive SEO improvements to make TaxCalcHub rank highly for tax calculation queries across 18 supported countries.

## Changes

### Data Trust & Metadata (Tasks 1-2)
- Extended Country, VatCountry, and UsState interfaces with `sources[]`, `lastUpdated`, `taxYear` fields
- All 18 countries, 26 VAT entries, 51 US states enriched with official source citations (IRS, GOV.UK, CRA, ATO, BZSt, PwC, Tax Foundation, etc.)
- Added `isSafeUrl()` guard to prevent XSS via javascript:/data: URLs in source links
- Dynamic pages display "Rates current as of {lastUpdated}" + clickable source links

### Sitemap Automation (Task 3)
- `src/app/sitemap.ts` now dynamically imports from data files
- 169 URLs including all dynamic routes, guide pages, and comparison pages
- No hardcoded slug arrays — stays in sync with data

### Canonical URLs & Structured Data (Task 4)
- Self-referencing canonical URLs on all dynamic pages with trailing slash
- BreadcrumbList JSON-LD schema on all dynamic pages matching visible breadcrumbs
- Article + FAQPage + BreadcrumbList schema on 43 guide pages

### Canada Provincial Tax (Task 5)
- New `src/data/canada-provinces.ts` with 13 provinces/territories (2025 brackets + sources)
- `calculateCombinedCanadaTax()` for federal + provincial tax
- Province selector in SalaryAfterTaxCalculator for Canada

### 5 New Countries (Task 6)
- Brazil, Mexico, Japan, Poland, Switzerland with complete tax bracket data
- Social security contributions and VAT rates for each
- All with official source citations

### Comparison Pages (Task 7)
- `/compare/vat-rates` — sortable/filterable table of 26+ countries
- `/compare/us-sales-tax` — interactive US map + sortable table (50 states + DC)

### Guide Pages (Task 8)
- `/salary/salary-after-tax/[country]/guide` for all 18 countries
- `/tax/vat-rates/[country]/guide` for 5 countries (Germany, UK, Canada, Australia, US)
- Comprehensive sections on rates, registration, filing, invoicing, cross-border rules
- FAQs targeting featured snippet queries

### Technical SEO Polish (Task 9)
- `robots.ts` with sitemap reference
- `next.config.ts`: `poweredByHeader: false`, `compress: true`, `generateEtags: true`
- Layout: Twitter cards, theme-color meta, OpenGraph url

### Security Fixes
- `isSafeUrl()` validation on all external source links
- `rel="noopener noreferrer"` on all external links with `target="_blank"`
- Robust URL parsing for external link detection (origin comparison)

## Verification
- `npm run lint` — clean
- `npm run build` — 174 static pages generated successfully
- Sitemap: 169 URLs verified in `out/sitemap.xml`
- Robots.txt verified in `out/robots.txt`
- Canonical + BreadcrumbList verified on all page types