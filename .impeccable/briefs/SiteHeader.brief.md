# Surface Brief: SiteHeader

**Target:** `src/components/SiteHeader.tsx`
**Mode:** Operate
**Platform:** Web (Next.js 16, React 19, Tailwind CSS 4)

## Scope and Visitor Mode

The header is the primary navigation for TaxCalcBase, a free financial calculator suite. Visitors arrive from search (SEO landing pages), direct links, or bookmarks. They need to find calculators, compare rates, or read guides quickly.

**Visitor jobs:**
- Find a specific calculator (salary, VAT, sales tax, freelance)
- Compare rates across countries/states
- Access tax guides for a country
- Navigate back to homepage

**Frequency:** High — appears on every page. Must be lightweight, instantly scannable, and keyboard accessible.

## Audience, Job, Action/Task, Proof/Content, Constraints

- **Audience:** Professionals, freelancers, small business owners, expats, digital nomads
- **Job:** "Give me my take-home pay / VAT amount / freelance rate right now, with confidence the numbers are current and correct."
- **Action:** Navigate to calculator → enter numbers → get result
- **Proof:** 18 countries, 26 VAT rates, 51 US states, 13 Canada provinces, official sources cited
- **Constraints:**
  - Static export (no server functions)
  - Client-side only calculations
  - Tailwind CSS 4 utility-first
  - WCAG 2.1 AA minimum
  - Trailing slash URLs
  - Must work on mobile (hamburger) and desktop (mega menu)
  - "use client" directive required for dropdown state

## Current State Analysis

**What works:**
- Mega menu structure with 5 top-level categories (Salary, Tax, Freelance, Compare, Guides)
- Hover/touch dropdowns with popular items + "View all" links
- ARIA attributes (aria-haspopup, aria-expanded)
- Semantic nav with role="navigation"
- Sticky positioning with z-50

**Problems:**
1. **Visual inconsistency:** Header uses `border-border bg-background` but no distinct brand presence
2. **No logo/mark:** Only text "TaxCalcBase" — PRODUCT.md says "No logo yet — text mark only" but it's not styled distinctively
3. **Color strategy undefined:** Uses CSS variables but no committed palette strategy (Restrained/Committed/Full/Drenched)
4. **Mega menu density:** 18 salary countries, 26 VAT countries, 51 US states crammed into dropdowns
5. **Guides link misplaced:** Single link to Germany guide instead of hub
6. **Mobile UX:** No hamburger menu implementation — desktop-only hover dropdowns
7. **Touch targets:** 44×44px minimum not verified on mobile
8. **Focus states:** Basic hover only, no visible focus ring for keyboard nav
9. **No search:** 18+ countries hard to find in dropdown
10. **Brand voice:** "Free Financial Calculators" tagline present but not integrated into visual hierarchy

## Chosen Direction

**THESIS:** Navigation as a live typographic instrument — the header itself demonstrates precision by letting the visitor adjust weight/width of the brand mark, making "accuracy" tangible. Refuses the category-default static logo + dropdown arrangement.

**OWN-WORLD:** Near-white paper (#fafafa) and ink black (#111) with one foundry accent: brand green (#166534). Space Grotesk variable font (wght 300-700, wdth 100) for display; Geist for UI. Flat surfaces, generous negative space, no ornament — the letterforms carry everything. Subtle elevation shadows (0 4px 24px rgba(0,0,0,0.08)) for dropdowns.

**STORY:** The visitor understands: "This tool is precise." They believe the numbers because the interface itself behaves with typographic exactness. They scan the brand mark, see the weight slider respond to their cursor, and the mega menu drops as a clean sheet in the same type system. They click through to their calculator without friction.

**FIRST VIEWPORT:** Sticky top bar (16px vertical padding, max-width 1200px). Left: TaxCalcBase mark at 36px/600 weight, tagline revealed on hover. Subtle weight axis slider appears on brand hover/focus (300-700 range, live preview on mark). Center: 5 nav triggers (Salary, Tax, Freelance, Compare, Guides) with chevron, hover/focus shows mega menu as card (280-480px wide, 12px radius, elevation shadow). Mega menu: grid of links (minmax(140px,1fr)), section headers in uppercase/muted, "View all" primary link spans full width. Right: mobile menu button (hidden desktop). Below header: calculator demo shows the precision in action.

**FORM:** Assigned direction (dealt lead), seed:02374026ddd3fa75. Code-led build (Operate mode default), buildPath toggle available.

**FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved Decisions

- [ ] Color strategy: Restrained (neutrals + one accent) vs Committed (brand green carries 30-60%)
- [ ] Logo/mark: Text mark styling, possible SVG icon
- [ ] Mobile navigation pattern: Drawer vs accordion vs bottom sheet
- [ ] Mega menu: Keep full country lists or truncate with search/filter?
- [ ] Guides navigation: Single "Tax Guides" link to hub page vs per-country in Salary dropdown
- [ ] Sticky behavior: Always sticky or scroll-aware?