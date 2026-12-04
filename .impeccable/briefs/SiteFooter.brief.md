# Surface Brief: SiteFooter

**Target:** `src/components/SiteFooter.tsx`
**Mode:** Operate
**Platform:** Web (Next.js 16, React 19, Tailwind CSS 4)

## Scope and Visitor Mode

The footer is the secondary navigation and trust signal for TaxCalcBase. Visitors scroll to it when:
- They can't find what they need in the header
- They want to verify credibility (sources, legal, contact)
- They're on mobile and the header collapsed
- They want to browse all countries/states systematically

**Visitor jobs:**
- Browse all calculators by category
- Find a specific country/state quickly
- Access legal pages (privacy, terms)
- Verify trust (copyright, brand name)

**Frequency:** Medium — appears on every page but not primary nav.

## Audience, Job, Action/Task, Proof/Content, Constraints

- **Audience:** Same as header — professionals, freelancers, small business owners, expats
- **Job:** "Give me my take-home pay / VAT amount / freelance rate right now, with confidence the numbers are current and correct."
- **Action:** Click through to calculator → enter numbers → get result
- **Proof:** 18 countries × 7 silo links, 26 VAT countries, 51 US states, official sources
- **Constraints:**
  - Static export
  - Tailwind CSS 4 utility-first
  - WCAG 2.1 AA
  - Trailing slash URLs
  - 7-column grid on desktop (lg:grid-cols-7), responsive down to 2-col
  - Must mirror header's information architecture

## Current State Analysis

**What works:**
- 7-column grid: Salary, Tax, Freelance, Popular Countries, VAT Countries, US States, Compare & Guides
- Semantic nav with aria-label on each section
- All major calculators linked
- Popular countries/states curated (top 6/5)
- "View all" links to index pages
- Legal links (Privacy, Terms)
- Copyright with dynamic year

**Problems:**
1. **Visual inconsistency:** Same `border-t border-border bg-background` as header — no distinction
2. **No brand reinforcement:** Just copyright line, no logo/mark repeat
3. **Density mismatch:** 7 columns is cramped on desktop; some columns have 3 links, others 7+
4. **Duplicate content:** Popular Countries duplicates Salary dropdown; VAT Countries duplicates Tax dropdown
5. **Missing trust signals:** No source citations, no "last updated" in footer
6. **No social/external links:** PRODUCT.md says "No press mentions, no testimonials" but GitHub repo link would build trust
7. **Mobile stacking:** 7 columns → 2 columns creates very long page on mobile
8. **No newsletter/signup:** Not needed per PRODUCT.md (no tracking, no accounts) but could have "Bookmark this page" hint
9. **Accessibility:** Column headers are h3 but no landmark regions
10. **Color strategy undefined:** Same as header — no committed palette

## Chosen Direction

**THESIS:** Footer as a documented artifact: registration marks at corners prove alignment. Each navigation group is a 'plate' with crosshair registration, hairline dividers, mono labels. One grotesque throughout. Sticky token bar for quick jump. Refuses the category-default column grid in favor of a reference-document metaphor that rewards scanning and verifies precision.

**OWN-WORLD:** Uncoated near-white drifting warm/cool (#f5f4f6), near-black ink (#16181a), periwinkle stamp (#5a5ec0), 1px hairlines (#d4d4d4). One typeface: Geist for everything (UI, mono, display). Flat surfaces, hairline rules, registration geometry. No elevation shadows — the hairlines and corners carry the structure. The periwinkle stamp rotates slowly (25s infinite) as the single animated element, marking the document as live.

**STORY:** The visitor understands: "This is a reference document." They scan four plates — Salary, Tax, Freelance, Compare/Guides — each with crosshair corners and a hairline divider, labels in mono uppercase. The sticky token bar at bottom offers instant jump to any silo or popular country/state. They click through to their calculator. The rotating stamp says: this data is current, this page is maintained.

**FIRST VIEWPORT:** Max-width 1200px, generous margins (24px). Top: registration crosshairs at 4 corners (SVG, 1px) proving the footer sits on the page grid. 2×2 plate grid: each plate has crosshair corners, hairline bottom rule, mono uppercase label + count, links in Geist 13px. Sticky bottom bar (72px): mono tokens for each silo + top countries/states — tap to scroll. Copyright in Pearl 11px small caps. Periwinkle stamp fixed bottom-right, rotated 25s infinite. Mobile: plates stack 1-col, token bar becomes horizontal scroll with snap, registration marks hidden, stamp hidden.

**FORM:** Dealt direction (dealt-2), seed:65582dfe767413d5. Code-led build (Operate mode default), buildPath toggle available.

**FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved Decisions

- [ ] Color strategy: Match header's green accent or keep periwinkle as footer's own accent?
- [ ] Registration marks: Keep all 4 or reduce to 2 (tl/br) for less visual noise?
- [ ] Token bar: Include all 16 tokens or curate to top 10?
- [ ] Stamp: Is "TCB" the right abbreviation or use full "TaxCalcBase"?
- [ ] Plate count: 4 plates (current) or split VAT/US States into separate plates?
- [ ] Build path: Code-led (current) — no comp owed, but finish review will reference the HTML sketch