---
name: TaxCalcBase
description: Free financial calculators as a printed type specimen — paper, hairlines, registration marks, one accent per front.
colors:
  paper: "#fafafa"
  ink: "#111111"
  primary: "#166534"
  primary-deep: "#14532d"
  border: "#e5e5e5"
  hairline: "#d4d4d4"
  card: "#ffffff"
  soft-neutral: "#f3f4f6"
  muted-text: "#6b7280"
  muted-strong: "#4b5563"
  footer-paper: "#f5f4f6"
  footer-ink: "#16181a"
  slate-text: "#374151"
  periwinkle: "#5a5ec0"
  periwinkle-soft: "#a5a8e0"
typography:
  display:
    fontFamily: "'Space Grotesk', sans-serif"
    fontSize: "28px"
    fontWeight: 600
    letterSpacing: "-0.02em"
    fontVariation: "'wght' 300-700"
  title:
    fontFamily: "Geist, Arial, Helvetica, sans-serif"
    fontSize: "14px"
    fontWeight: 500
  body:
    fontFamily: "Geist, Arial, Helvetica, sans-serif"
    fontSize: "13px"
    fontWeight: 400
  label:
    fontFamily: "'Geist Mono', monospace"
    fontSize: "10px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.1em"
  micro:
    fontFamily: "'Geist Mono', monospace"
    fontSize: "11px"
    fontWeight: 500
    letterSpacing: "0.05em"
rounded:
  xs: "1px"
  sm: "2px"
  md: "4px"
  lg: "6px"
  xl: "8px"
  2xl: "12px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  2xl: "48px"
components:
  brand-mark:
    textColor: "{colors.ink}"
    typography: "{typography.display}"
  nav-trigger:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.xl}"
    padding: "8px 12px"
  mega-menu-panel:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.2xl}"
    padding: "16px"
  mega-menu-link:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "8px 12px"
  mega-menu-link-hover:
    backgroundColor: "rgba(22, 101, 52, 0.08)"
    textColor: "{colors.primary}"
  view-all-link:
    backgroundColor: "rgba(22, 101, 52, 0.08)"
    textColor: "{colors.primary}"
    rounded: "{rounded.xl}"
    padding: "12px"
  view-all-link-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.card}"
  plate:
    backgroundColor: "{colors.card}"
    textColor: "{colors.footer-ink}"
    rounded: "{rounded.md}"
    padding: "24px"
  token-chip:
    backgroundColor: "{colors.footer-paper}"
    textColor: "{colors.footer-ink}"
    typography: "{typography.micro}"
    rounded: "{rounded.full}"
    padding: "6px 12px"
  token-chip-hover:
    backgroundColor: "{colors.card}"
    textColor: "{colors.pinkPlaceholder}"
---

# Design System: TaxCalcBase

## Overview

**Creative North Star: "The Type Specimen Book"**

TaxCalcBase is set like a specimen book turned reference document. The page is near-white paper, the content sits on hairlines instead of shadows, and every data-bearing surface — a menu, a plate, a chip — is printed like a card from a catalogue: crisp white fill, 1px border, small radii, mono annotation. The letterforms do the branding: the wordmark is set in the only display face in the product (Space Grotesk, variable weight 300–700) and can be driven live by a weight slider, so the brand literally demonstrates its claim of precision.

The system has two committed fronts. The **header front** is a foundry instrument: paper (#fafafa), ink (#111111), one accent — brand green (#166534) — spent only on interactive states (hover, focus, view-all links). The **footer front** is a design-annual plate page: cool paper (#f5f4f6), near-black ink (#16181a), one accent — periwinkle (#5a5ec0) — spent on metadata marks, dots, and hover states, plus a slowly rotating stamp and registration corner ticks. The division is load-bearing: each accent stays inside its own front, and that restraint is what makes either one legible at a glance.

Density is compact and even. Type runs 28 / 14 / 13 / 11 / 10px, spacing on a 4-8-12-16-24-48 rhythm inside a 1200px container with 24px gutters. Motion is limited to 100–200ms state transitions and exactly one continuous animation (the stamp); a global reduced-motion kill switch collapses all of it.

**Key Characteristics:**
- Paper-and-hairline surfaces; white cards float forward only with a single soft shadow
- Two committed accents, one per front: green (header, interaction) and periwinkle (footer, metadata)
- Mono type (Geist Mono, uppercase, tracked 0.05–0.1em) is the voice for all data, counts, and labels
- Registration geometry (corner ticks, registration marks, stamp) is the only ornament
- Variable-weight brand mark as the site's signature instrument

## Colors

A quiet, near-neutral sheet: warm and cool near-white papers, two near-blacks, two gray borders, and exactly two chromatic accents.

### Primary
- **Brand Green** (#166534): The header's only accent. Interactive states only: focus outlines (2px, 2px offset), link hovers, the weight-slider accent and weight readout, and the view-all link (tinted at rest via rgba(22, 101, 52, 0.08), solid on hover).
- **Green Deep** (#14532d): Declared in `:root` as the primary hover token; shipped markup hovers are currently the base green — treat as the sanctioned one-step deepening when hover needs to separate from rest.

### Tertiary
- **Periwinkle** (#5a5ec0): The footer's only accent. Plate label dots, reference-strip dots, footer link hovers, token-chip hover (text + border), and the stamp ring/lettering.
- **Periwinkle Soft** (#a5a8e0): Declared light variant of the footer accent for future soft tints; no shipped usage yet — keep it out of markup until it earns a role.

### Neutral
- **Paper** (#fafafa): Page background and header background.
- **Ink** (#111111): Header text, nav triggers, mega-menu links.
- **Border** (#e5e5e5): Card and chip strokes (mega panel, plates, token chips, mobile menu button, slider track).
- **Hairline** (#d4d4d4): Structural rules — header bottom, footer top, plate header divider, reference-strip rules, registration marks and corner ticks. The line that *means* division.
- **Card** (#ffffff): Surface fill for panels, plates, and chips; sits on paper to gain depth without shadow.
- **Soft Neutral** (#f3f4f6): Declared muted surface token.
- **Muted Text** (#6b7280): Header secondary text — tagline, weight label, mega-menu section titles.
- **Muted Strong** (#4b5563): Legal links, declared muted-foreground token.
- **Footer Paper** (#f5f4f6): Cooler, slightly grayed paper; the footer's surface and also token-chip fill.
- **Footer Ink** (#16181a): Footer text — plate links, reference labels, token chips.
- **Slate Text** (#374151): Footer secondary data — plate counts, reference values.

### Named Rules
**The Two-Fronts Rule.** Green appears only in the header front; periwinkle only in the footer front. No cross-front mixing, and no third chromatic accent. If new chrome is built, it inherits the accent of the front it lives in.

**The Accent Serves the State Rule.** Neither accent is decorative wash. Green marks interactability (hover/focus/selection); periwinkle marks metadata (dots, counts, hovers). Text and surfaces stay neutral; the accent is the signal.

**The Hairline Over Shadow Rule.** Structure is conveyed by 1px rules — #d4d4d4 for division, #e5e5e5 for object strokes — and by the tonal step from #fafafa/#f5f4f6 paper to #ffffff card. The one soft shadow (0 4px 24px rgba(0,0,0,0.08)) is reserved for the floating mega-menu panel. No other surface shadows.

## Typography

**Display Font:** Space Grotesk (fallback: sans-serif)
**Body Font:** Geist (with Arial, Helvetica, sans-serif)
**Label/Mono Font:** Geist Mono

**Character:** Space Grotesk is a variable face used as an instrument — the wordmark rides its wght axis from 300 to 700 (rest at 600) and the visitor can drive it. Geist sans handles navigation and links at compact sizes; Geist Mono is the voice of every count, label, and legal line, rendered uppercase with tight letter tracking.

### Hierarchy
- **Display** (wght 600 rest, 28px, letter-spacing -0.02em): The wordmark only — the brand mark in the header. Never body text. Variable `wght` 300–700 is the only weight-control axis in the product.
- **Title** (14px, weight 500): Nav triggers. The largest recurring UI text.
- **Body** (13px, weight 400): Link text in mega-menu grids and footer plates. Compact by design; do not enlarge menu/plate links.
- **Label** (10px, weight 600, 0.08–0.1em tracking, uppercase, mono): Section heads — mega-menu titles, plate labels, the weight-slider label. Always with a hairline or dot as its companion device.
- **Micro** (11px, weight 500, 0.05em tracking, mono): Counts, reference-strip data, token chips, legal links, copyright. Copyright steps up to 600 weight. The stamp runs 9px bold uppercase (0.05em) inside the periwinkle ring.

### Named Rules
**The Mono Speaks Data Rule.** Anything that is a number, a count, a citation, a date, or a legal clause is set in Geist Mono 10–11px, uppercase where it labels. Prose in the nav stays Geist Sans. When a value earns emphasis, increase weight (500→600), never size.

**The Brand Is Driven Rule.** The wordmark's weight is a live variable, not a static asset: rest is 600, the range is 300–700 in 100 steps, and the slider is the only place in the product where a user mutates typography.

## Layout

Single column, 1200px max-width container, 24px side gutters (px-6), centered (mx-auto). The header is a sticky top bar (16px vertical padding, z-50); the footer stacks three bands — plate grid, reference strip, closing row — inside 48px vertical padding, with the token bar pinned sticky at the viewport bottom (z-10, horizontally scrollable with scroll-snap on narrow screens).

Interior rhythm is 4/8/12/16/24/48px: link grids at 4–8px gaps, plate internal padding 24px, band separation 48px (mb-12), section headers 8–16px below their content. Plates are a flex-wrap grid (min 280px per plate) that moves 2-up and beyond with width; the mega-menu grid is `repeat(auto-fill, minmax(140px, 1fr))`.

Breakpoints as built: at **1024px and below** the nav triggers collapse to the mobile menu button and the weight slider is hidden; at **768px and below** the token bar and footer row stack/scroll; footer registration marks and the stamp appear only at **1024px and up (lg)**.

### Named Rules
**The 1200 Rule.** All full-width chrome (header, footer inner, token bar) aligns to the same 1200px/24px-gutter measure. New page chrome aligns to it, not to viewport edges.

## Elevation & Depth

Flat by default. Depth comes from three devices: the tonal paper-to-card step (#fafafa/#f5f4f6 → #ffffff), 1px hairlines that frame objects, and registration geometry that proves alignment. The single exception to shadow-free is the floating overlay, which uses one ambient shadow.

### Shadow Vocabulary
- **Float** (`box-shadow: 0 4px 24px rgba(0,0,0,0.08)`): The mega-menu panel only — the one surface that leaves the page plane. Nothing else in the product casts this or any other shadow.

### Named Rules
**The Flat-Until-Overlay Rule.** Resting surfaces are flat; a shadow exists on exactly one component type, the floating menu. New floating surfaces may reuse the same Float shadow; new resting surfaces may not.

## Shapes

Small, quiet radii with one deliberate curve family. Object radii run 4px (plates) → 6px (menu links) → 8px (buttons, registration marks, view-all) → 12px (the floating menu panel); micro-geometry runs 1px (plate label dot) and 2px (slider track, plate corner ticks). Full radius appears only in pills: token chips, reference dots, and the stamp ring.

Geometry is the ornament: plates carry 8px corner ticks in each corner (1px hairline borders, outer corner rounded 2px, offset -1px), the footer carries 16px registration marks at top-left and bottom-right (1px hairline, 8px outer corner, 8px inset), and the stamp is the only full circle in the system — 40px, 2px periwinkle ring, mono "TCB" inside.

### Named Rules
**The Corner Tick Rule.** Registration ticks and marks are structural annotation, not decoration: 1px, in the hairline color, sized 8px or 16px. They appear on the footer page and plates only; header surfaces stay clean. Do not add new tick sizes or colors.

## Components

### Brand Mark (signature)
- Space Grotesk at 28px, variable wght (rest 600, range 300–700), -0.02em tracking, ink color.
- Hover/focus reveals the tagline ("FREE FINANCIAL CALCULATORS", 11px uppercase, 0.08em tracking, muted slate, 200ms opacity) and the weight-axis control sliding in from below (200ms opacity + 4px translateY).
- Slider: 4px-tall track (#e5e5e5, 2px radius), green accent thumb, live mono 11px weight readout in green (min-width 36px, right-aligned). Weight changes animate via `font-variation-settings` at 100ms — the shortest transition in the system.
- Below 1024px the slider is hidden.

### Navigation
- **Triggers:** ghost buttons, 14px/500 ink, 8px radius, 8×12px padding, 1px chevron (inline SVG, stroke 2) that rotates 180° over 200ms while the menu is open. Color/background transition 150ms.
- **Focus:** 2px solid green outline, 2px offset — the site-wide `:focus-visible` standard (all faces, both fronts).

### Mega Menu
- Full-width-floating panel: white card, 12px radius, 1px #e5e5e5 stroke, Float shadow, 16px padding, 16px open gap above the trigger, 280–480px wide.
- Section titles: mono 10px/600 uppercase 0.08em, muted slate, ruled off with a hairline bottom border.
- Links: 13px ink on 6px-radius hit areas (8×12px padding, 4px grid gaps); hover/focus shifts to green text on an 8% green tint **and** nudges 4px in on padding-left (150ms) — the system's signature affordance.
- **View-all link:** full-row CTA, green-outlined ghost (1px solid green, 8% green tint, 8px radius, 12px padding, 600 weight); on hover it inverts to solid green with white text.

### Plate (signature, footer)
- White card on footer paper, 4px radius, 1px #e5e5e5 stroke, 24px padding, corner ticks on all four corners.
- Header row: 6px green… no — 6px periwinkle square dot (1px radius), mono 10px/600 uppercase 0.1em footer-ink label, right-aligned mono 11px count in slate, ruled under with a hairline.
- Links stacked at 13px (4px gaps), footer ink; hover nudges 6px on padding-left (150ms). The plate's closing "view all" link sits under its own hairline divider at 11px/600 in periwinkle and does not take the nudge.

### Token Chips (signature, footer)
- Pills: mono 11px/500 footer ink on footer-paper fill, 1px #e5e5e5 stroke, 6×12px padding, full radius. 150ms transition.
- Hover/focus: text and border shift to periwinkle, fill flips to white; focus adds the standard 2px periwinkle offset-2 outline.

### Reference Strip
- Bordered band (hairlines top and bottom), mono 11px, inline wrap with 32px column / 16px row gaps. Each item: 5px periwinkle dot, 500-weight label, then the value in footer ink (longer values — e.g. sources — in slate).

### Stamp (signature, footer)
- 40px circle, 2px periwinkle ring, mono 9px/700 uppercase 0.05em "TCB" in periwinkle, centered top-right (lg+ only), 48px wrapper so the rotation never clips.
- The single continuous animation in the product: 360° over 30s linear infinite.

### Mobile Menu Button
- 44×44px square target, 8px radius, 1px #e5e5e5 stroke, white fill on hover; takes the standard focus ring. Shows only where nav triggers collapse. (The behavior it opens is not yet implemented — see Do's and Don'ts.)

## Do's and Don'ts

### Do:
- **Do** keep both accents inside their front: green (#166534) for header interactive states, periwinkle (#5a5ec0) for footer marks and hovers; both fronts otherwise run on ink, papers, and grays.
- **Do** frame objects with 1px strokes — #e5e5e5 for card borders, #d4d4d4 for division lines — and let the paper-to-white step do the layering.
- **Do** render all data (counts, references, tokens, legal) in Geist Mono 10–11px uppercase with 0.05–0.1em tracking; emphasize data with weight, not size.
- **Do** give every interactive element the 2px accent-outline focus ring with 2px offset, and respect the global reduced-motion kill switch (all durations collapse to 0.01ms).
- **Do** use the padding-left nudge (+4px menu links, +6px plate links, 150ms) as the link-hover affordance — it is the system's signature micro-motion.

### Don't:
- **Don't** add a third accent or bleed periwinkle into the header / green into the footer; new color needs a new PRODUCT.md brand decision, not a hex in a className.
- **Don't** put shadows on resting surfaces — the Float shadow (0 4px 24px rgba(0,0,0,0.08)) belongs to the footer's mega-menu panel only; new resting chrome uses paper-step + hairline layering.
- **Don't** introduce continuous animation beyond the 30s stamp, or state transitions beyond the 100/150/200ms steps with default easing.
- **Don't** reach for new radii: the scale is 1 / 2 / 4 / 6 / 8 / 12px plus full for pills and the stamp; new geometry should be hairline-stroked if it wants to look printed.
- **Don't** set the wordmark as a static weight beyond the 300–700 variable range, and don't give any other component user-mutable typography — the weight slider is the brand's one instrument.
- **Don't** ship a mobile drawer/menu — the button exists and fires correctly, but the panel it opens is unbuilt; until it lands, treat "mobile menu pattern" as undecided rather than copying the button.