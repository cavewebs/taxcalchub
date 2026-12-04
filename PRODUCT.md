# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 16 (App Router, static export), React 19, Tailwind CSS 4, TypeScript

## Users

Primary: Professionals, freelancers, and small business owners who need quick, accurate financial calculations for salary, tax (VAT/sales tax), and freelance rates.

Secondary: Expats, digital nomads, and remote workers comparing tax implications across countries.

Situation: They need an instant answer without signing up, without spreadsheets, and without waiting for a server response. They may be on mobile at a coffee shop, desktop at work, or comparing scenarios late at night.

Job: "Give me my take-home pay / VAT amount / freelance rate right now, with confidence the numbers are current and correct."

## Product Purpose

TaxCalcBase provides free, client-side financial calculators for:
- Salary after tax (17 countries with official brackets)
- Monthly take-home pay
- Salary to hourly conversion
- VAT calculator + VAT rates by country (26 countries)
- US sales tax calculator + rates by state (50 states + DC)
- Freelance rate calculator + rates by role
- Day rate to salary, hourly to annual conversions
- Tax guides with FAQ schema for SEO

Success means: instant load, zero friction, numbers users trust enough to make decisions, and high search visibility for tax calculation queries.

## Positioning

The only free, fully client-side, static-export tax calculator suite with:
- Official source citations and "last updated" dates on every result
- Sub-national detail (Canada provinces, US states)
- Comparison pages for cross-country/state analysis
- SEO-optimized guide pages with structured data
- No tracking, no accounts, no server round-trip

Neighboring products either require sign-up, are server-rendered (slow), lack source transparency, or cover only one country.

## Operating Context

Workflows:
1. Visitor lands on homepage or deep-links from search to a specific calculator
2. Enters numbers → sees instant result
3. May click "guide" link for deeper context
4. May use comparison pages to evaluate alternatives
5. Bookmarks or shares URL with parameters

Environments: Desktop browser, mobile browser, potentially embedded in other sites via iframe (though not designed for it).

No server-side session, no auth, no database. All calculation logic in TypeScript, compiled to static HTML/JS.

## Capabilities and Constraints

Capabilities:
- 18 country salary calculators with progressive tax brackets
- 26 country VAT rates with standard/reduced rates
- 51 US state sales tax rates (state + avg local + combined)
- 13 Canada provincial tax calculations (federal + provincial combined)
- 5 new countries added (Brazil, Mexico, Japan, Poland, Switzerland)
- Comparison pages with sortable tables + US map visualization
- 43 guide pages (salary + VAT) with Article/FAQPage schema
- Automated sitemap (169 URLs) + robots.txt
- Canonical URLs + BreadcrumbList JSON-LD on all pages
- XSS-safe external link handling (isSafeUrl, noopener)

Constraints:
- Static export only (no server functions, no ISR)
- Client-side only calculations (no backend)
- Tailwind CSS 4 (no custom CSS files, utility-first)
- Must maintain trailing slash URLs
- Bundle size matters for static hosting
- Accessibility: WCAG AA minimum

Undecided:
- Whether to add more countries beyond 18
- Whether to add more freelance roles beyond 16
- Ad placement strategy (placeholders exist)

## Brand Commitments

Name: TaxCalcBase (not TaxCalcHub — repo name differs)
Voice: Direct, trustworthy, jargon-free. "Free Financial Calculators" is the tagline.
Assets: No logo yet — text mark only. No brand colors defined beyond Tailwind defaults.
Personality: Utility-first. Not playful, not corporate. Precision over personality.

## Evidence on Hand

Real content:
- 17 countries × tax brackets + social security + sources (src/data/countries.ts)
- 26 VAT entries × rates + sources (src/data/vat-rates.ts)
- 51 US states × rates + sources (src/data/us-states.ts)
- 13 Canada provinces × brackets + sources (src/data/canada-provinces.ts)
- 16 freelance roles × rate ranges (src/data/freelance-roles.ts)
- 43 guide pages with unique content (>500 words each)
- Comparison pages with interactive tables + map

Absences (must not fabricate):
- No user testimonials
- No case studies
- No press mentions
- No benchmark claims vs competitors
- No "trusted by X companies" badge

## Product Principles

1. **Instant trust**: Every result shows its source and date. No black boxes.
2. **Zero friction**: No sign-up, no cookie banner, no loading spinner. Type → see.
3. **Client-side privacy**: Calculations never leave the browser. No analytics on inputs.
4. **Depth on demand**: Calculator first, guide second, comparison third. Progressive disclosure.
5. **Search as a feature**: Every page structured for SEO (schema, canonical, sitemap). The content is the marketing.

## Accessibility & Inclusion

WCAG 2.1 AA target. Keyboard-navigable dropdowns, sufficient contrast, semantic HTML, ARIA labels on navigation, focus-visible outlines, reduced-motion respect.