# TaxCalcHub SEO Improvements Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement comprehensive SEO improvements to make TaxCalcHub rank highly for tax calculation queries across supported countries.

**Architecture:** Incremental enhancements to existing Next.js static export. Add data-driven metadata, automated sitemap generation, structured data schemas, expanded country coverage, sub-national tax detail, and comparison/guide pages. All changes preserve client-side calculation architecture.

**Tech Stack:** Next.js 16 (App Router, static export), TypeScript, Tailwind CSS. No new dependencies.

**Spec:** Derived from analysis in conversation — covers country metadata enrichment, sitemap automation, canonical URLs, BreadcrumbList JSON-LD, comparison pages, Canada provincial tax, 5 new countries (Brazil, Mexico, Japan, Poland, Switzerland), and guide page templates.

## Global Constraints

- Node.js 20.9+, Next.js 16, static export (`output: "export"`, `trailingSlash: true`)
- No backend, no database, no auth — all client-side calculations
- Keep existing file structure: `src/data/`, `src/app/`, `src/components/`, `src/lib/`
- Rate data must cite official sources with tax year in comments
- Preserve simplified models but document limitations honestly
- Run `npm run lint` and `npm run build` before any commit

## Review Focus

| Input / Condition | Expected Behavior |
|-------------------|-------------------|
| Missing country in sitemap | All dynamic routes from data files appear in sitemap automatically |
| Canonical URL on dynamic page | Self-referencing canonical with trailing slash, no duplicates |
| BreadcrumbList JSON-LD | Valid schema.org markup matching visible breadcrumbs |
| Provincial tax calculation (Canada) | Correct combined federal + provincial tax for ON, BC, QC, AB |
| New country data (BR, MX, JP, PL, CH) | Complete tax brackets, social security, VAT rates with sources |
| Guide page content | Unique, substantial (>500 words) per country, not template spam |
| Comparison page performance | Loads <2s, sortable tables work client-side |

---

### Task 1: Add Data Freshness & Source Metadata to Country & VAT Data

**Files:**
- Modify: `src/data/countries.ts` — add `sources`, `lastUpdated`, `taxYear` fields to `Country` interface and all entries
- Modify: `src/data/vat-rates.ts` — add `sources`, `lastUpdated`, `taxYear` fields to `VatCountry` interface and all entries
- Modify: `src/data/us-states.ts` — add `sources`, `lastUpdated`, `taxYear` fields to `UsState` interface and all entries

**Interfaces:**
- Consumes: Existing interfaces in each file
- Produces: Extended interfaces with metadata fields; updated data arrays

- [ ] **Step 1.1: Extend Country interface**
```typescript
// In src/data/countries.ts
export interface Country {
  // ...existing fields
  sources: { label: string; url: string; retrieved: string }[];
  lastUpdated: string; // ISO date "2025-01-15"
  taxYear: string; // "2025"
}
```

- [ ] **Step 1.2: Update all 13 country entries with sources, lastUpdated, taxYear**

- [ ] **Step 1.3: Extend VatCountry interface similarly**

- [ ] **Step 1.4: Update all 26 VAT entries**

- [ ] **Step 1.5: Extend UsState interface similarly**

- [ ] **Step 1.6: Update all 51 US state entries**

- [ ] **Step 1.7: Run lint and build**
```bash
npm run lint && npm run build
```
Expected: PASS

- [ ] **Step 1.8: Commit**

---

### Task 2: Display "Last Updated" + Source Links on Dynamic Pages

**Files:**
- Modify: `src/app/salary/salary-after-tax/[country]/page.tsx` — render metadata
- Modify: `src/app/tax/vat-rates/[country]/page.tsx` — render metadata
- Modify: `src/app/tax/sales-tax/[state]/page.tsx` — render metadata

**Interfaces:**
- Consumes: Extended data interfaces from Task 1
- Produces: UI showing "Rates current as of {lastUpdated}" + source links

- [ ] **Step 2.1: Add metadata display component** (reuse or inline) — shows lastUpdated, taxYear, source links list

- [ ] **Step 2.2: Integrate into salary-after-tax/[country] page** — place below calculator, above FAQ

- [ ] **Step 2.3: Integrate into vat-rates/[country] page**

- [ ] **Step 2.4: Integrate into sales-tax/[state] page**

- [ ] **Step 2.4: Run lint and build**
```bash
npm run lint && npm run build
```
Expected: PASS

- [ ] **Step 2.5: Commit**

---

### Task 3: Auto-Generate Sitemap from Data Files

**Files:**
- Modify: `src/app/sitemap.ts` — remove hardcoded slug arrays, import data directly

**Interfaces:**
- Consumes: `countries`, `vatRates`, `usStates`, `freelanceRoles` from data files
- Produces: Dynamic sitemap with all routes

- [ ] **Step 3.1: Update imports to use actual data arrays**

- [ ] **Step 3.2: Replace hardcoded `countrySlugs` with `countries.map(c => c.slug)`**

- [ ] **Step 3.3: Replace hardcoded `vatCountrySlugs` with `vatRates.map(c => c.slug)`**

- [ ] **Step 3.4: Replace hardcoded `usStateSlugs` with `usStates.map(s => s.slug)`**

- [ ] **Step 3.5: Replace hardcoded `freelanceRoleSlugs` with `freelanceRoles.map(r => r.slug)`**

- [ ] **Step 3.6: Run lint and build**
```bash
npm run lint && npm run build
```
Expected: PASS; verify `out/sitemap.xml` contains all routes

- [ ] **Step 3.7: Commit**

---

### Task 4: Add Canonical URLs + BreadcrumbList JSON-LD to All Pages

**Files:**
- Modify: `src/app/salary/salary-after-tax/[country]/page.tsx` — add canonical + BreadcrumbList
- Modify: `src/app/tax/vat-rates/[country]/page.tsx` — add canonical + BreadcrumbList
- Modify: `src/app/tax/sales-tax/[state]/page.tsx` — add canonical + BreadcrumbList
- Modify: `src/app/freelance/freelance-rate/[role]/page.tsx` — add canonical + BreadcrumbList
- Create: `src/lib/seo.ts` — helper functions for canonical URL, BreadcrumbList JSON-LD

**Interfaces:**
- Consumes: Page params, BASE_URL constant
- Produces: `metadata` with `alternates.canonical`, inline `<script type="application/ld+json">` for BreadcrumbList

- [ ] **Step 4.1: Create `src/lib/seo.ts` with `buildCanonical(path: string): string` and `buildBreadcrumbList(items: {label: string, href: string}[]): object`**

- [ ] **Step 4.2: Update salary-after-tax/[country] page — add canonical to generateMetadata, add BreadcrumbList script in component**

- [ ] **Step 4.3: Update vat-rates/[country] page**

- [ ] **Step 4.4: Update sales-tax/[state] page**

- [ ] **Step 4.5: Update freelance-rate/[role] page**

- [ ] **Step 4.6: Run lint and build**
```bash
npm run lint && npm run build
```
Expected: PASS; verify HTML output has canonical + BreadcrumbList JSON-LD

- [ ] **Step 4.7: Commit**

---

### Task 5: Add Canada Provincial Tax Data

**Files:**
- Create: `src/data/canada-provinces.ts` — provincial tax brackets for ON, BC, QC, AB, MB, SK, NB, NS, PE, NL, NT, NU, YT
- Modify: `src/data/countries.ts` — update Canada entry to reference provincial data (or add provincial field)
- Modify: `src/lib/calculators.ts` — add `calculateCombinedTax(income, federalBrackets, provincialBrackets, federalPA, provincialPA)` helper
- Modify: `src/components/calculators/SalaryAfterTaxCalculator.tsx` — add province selector for Canada
- Modify: `src/app/salary/salary-after-tax/[country]/page.tsx` — pass province options when country=canada

**Interfaces:**
- Consumes: Existing Canada federal data, new provincial data
- Produces: Province-aware calculator for Canada

- [ ] **Step 5.1: Create `src/data/canada-provinces.ts` with 13 provinces/territories, 2025 brackets, sources**

- [ ] **Step 5.2: Add `calculateProvincialTax` and `calculateCombinedTax` to `src/lib/calculators.ts`**

- [ ] **Step 5.3: Update Canada entry in `countries.ts` — add `provinces: string[]` field or similar**

- [ ] **Step 5.4: Update SalaryAfterTaxCalculator — add province select when country=canada, pass to calculation**

- [ ] **Step 5.5: Update salary-after-tax/[country] page — pass province options to calculator**

- [ ] **Step 5.6: Run lint and build**
```bash
npm run lint && npm run build
```
Expected: PASS; verify Canada calculator shows province selector and computes combined tax

- [ ] **Step 5.7: Commit**

---

### Task 6: Add 5 New Countries (Brazil, Mexico, Japan, Poland, Switzerland)

**Files:**
- Modify: `src/data/countries.ts` — add 5 new Country entries with 2025/2026 tax data
- Modify: `src/data/vat-rates.ts` — ensure VAT entries exist for these (CH, BR, MX, JP, PL already exist in vat-rates)

**Interfaces:**
- Consumes: Existing interfaces
- Produces: 5 new salary calculators

- [ ] **Step 6.1: Research and add Brazil — 2025 IRPF brackets, INSS, sources**

- [ ] **Step 6.2: Research and add Mexico — 2025 ISR brackets, IMSS, sources**

- [ ] **Step 6.3: Research and add Japan — 2025 income tax, social insurance, sources**

- [ ] **Step 6.4: Research and add Poland — 2025 PIT brackets, ZUS, sources**

- [ ] **Step 6.5: Research and add Switzerland — 2025 federal + canton note, AHV/IV/EO, sources**

- [ ] **Step 6.6: Verify VAT entries exist for all 5 in vat-rates.ts (add if missing)**

- [ ] **Step 6.7: Run lint and build**
```bash
npm run lint && npm run build
```
Expected: PASS; 5 new country pages generated at `/salary/salary-after-tax/{br,mx,jp,pl,ch}`

- [ ] **Step 6.8: Commit**

---

### Task 7: Create Comparison Pages

**Files:**
- Create: `src/app/compare/vat-rates/page.tsx` — sortable table of all 26 VAT countries
- Create: `src/app/compare/us-sales-tax/page.tsx` — sortable table + map of 50 states
- Create: `src/app/compare/salary-after-tax/page.tsx` — side-by-side country comparison (optional stretch)
- Create: `src/components/comparison/ComparisonTable.tsx` — reusable sortable table component
- Create: `src/components/comparison/USMap.tsx` — simple SVG/choropleth map component

**Interfaces:**
- Consumes: `vatRates`, `usStates` data
- Produces: Two new static pages with interactive tables

- [ ] **Step 7.1: Create `ComparisonTable` component — generic, sortable, filterable, responsive**

- [ ] **Step 7.2: Create `/compare/vat-rates` page — table with Country, Standard Rate, Reduced Rates, Currency**

- [ ] **Step 7.3: Create `USMap` component — SVG map, color by combined rate, tooltip on hover**

- [ ] **Step 7.4: Create `/compare/us-sales-tax` page — table + map, columns: State, Abbr, State Rate, Avg Local, Combined**

- [ ] **Step 7.5: (Stretch) Create `/compare/salary-after-tax` — input salary, show net in all 18 countries**

- [ ] **Step 7.6: Add comparison links to home page and silo pages**

- [ ] **Step 7.7: Run lint and build**
```bash
npm run lint && npm run build
```
Expected: PASS; pages render, tables sortable, map interactive

- [ ] **Step 7.8: Commit**

---

### Task 8: Create Guide Page Template & Top 5 Country Guides

**Files:**
- Create: `src/app/salary/salary-after-tax/[country]/guide/page.tsx` — dynamic guide page
- Create: `src/app/tax/vat-rates/[country]/guide/page.tsx` — VAT guide page
- Create: `src/components/GuideContent.tsx` — structured guide layout with schema
- Add guide content for: Germany, UK, Canada, Australia, US (5 countries × 2 guide types = 10 pages)

**Interfaces:**
- Consumes: Country/VAT data, static guide content (Markdown or TS objects)
- Produces: 10 guide pages with HowTo/Article schema

- [ ] **Step 8.1: Create `GuideContent` component with sections: Overview, How It Works, Deductions/Credits, Deadlines, Expats, FAQ**

- [ ] **Step 8.2: Create dynamic route `salary/salary-after-tax/[country]/guide/page.tsx` — generateStaticParams from countries, render GuideContent**

- [ ] **Step 8.3: Create dynamic route `tax/vat-rates/[country]/guide/page.tsx` — generateStaticParams from vatRates**

- [ ] **Step 8.3: Add Article/HowTo JSON-LD schema to GuideContent**

- [ ] **Step 8.4: Write guide content for Germany (salary + VAT)**

- [ ] **Step 8.5: Write guide content for UK (salary + VAT)**

- [ ] **Step 8.6: Write guide content for Canada (salary + VAT)**

- [ ] **Step 8.7: Write guide content for Australia (salary + VAT)**

- [ ] **Step 8.8: Write guide content for US (salary + sales tax)**

- [ ] **Step 8.9: Run lint and build**
```bash
npm run lint && npm run build
```
Expected: PASS; 10 guide pages generated, valid schema

- [ ] **Step 8.10: Commit**

---

### Task 9: Technical SEO Polish

**Files:**
- Modify: `next.config.ts` — add `generateEtags: true`, `poweredByHeader: false`, `compress: true`
- Create: `src/app/robots.ts` — dynamic robots.txt with all routes
- Modify: `src/app/layout.tsx` — ensure proper `<html lang>`, meta viewport, theme-color

**Interfaces:**
- Consumes: None new
- Produces: Improved technical SEO signals

- [ ] **Step 9.1: Update next.config.ts**

- [ ] **Step 9.2: Create `src/app/robots.ts` exporting `robots()` function with all dynamic routes**

- [ ] **Step 9.3: Verify layout.tsx has proper lang, viewport, charset**

- [ ] **Step 9.4: Run lint and build**
```bash
npm run lint && npm run build
```
Expected: PASS; `out/robots.txt` and `out/sitemap.xml` present and correct

- [ ] **Step 9.5: Commit**

---

### Task 10: Final Verification & Deploy Prep

**Files:**
- None new

**Interfaces:**
- Consumes: All previous tasks
- Produces: Verified production build

- [ ] **Step 10.1: Full build and serve locally**
```bash
npm run build && npx serve out
```
Verify: All pages load, calculators work, no console errors

- [ ] **Step 10.2: Validate sitemap.xml and robots.txt**

- [ ] **Step 10.3: Spot-check 5 random dynamic pages for canonical, BreadcrumbList, last-updated display**

- [ ] **Step 10.4: Run Lighthouse (performance, SEO, accessibility) on home + 2 calculator pages**

- [ ] **Step 10.5: Final commit and push**
```bash
git add -A && git commit -m "feat: comprehensive SEO improvements" && git push
```

---

## Task Dependencies

```
Task 1 → Task 2 (metadata display needs enriched data)
Task 1 → Task 3 (sitemap needs data imports)
Task 1 → Task 5 (Canada provinces need same metadata pattern)
Task 1 → Task 6 (new countries need same metadata pattern)
Task 3 → Task 9 (robots.txt can reuse sitemap logic)
Task 4 → independent (canonical/breadcrumbs on existing pages)
Task 5 → independent (Canada provincial tax)
Task 6 → independent (new countries)
Task 7 → independent (comparison pages)
Task 8 → Task 1,2 (guides use country data + metadata display)
Task 9 → Task 3 (robots.txt)
Task 10 → all (final verification)
```

## Execution Recommendation

**Use Subagent-driven development** — 10 tasks with clear boundaries, each independently testable via `npm run build`. Tasks 5, 6, 7, 8 are substantial and benefit from fresh context. A reviewer should verify each task's deliverable before the next begins.