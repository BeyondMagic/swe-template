---
icon: lucide/palette
---

<!-- markdownlint-disable MD033 -->

# 009: Visual Identity and UI Design System

- **Type:** <span class="label type design">Design</span>
- **Status:** <span class="label status proposed">Proposed</span>
- **Date:** 2026-12-03
- **Author(s) / Deciders:** João V. Farias
- **Question:** What visual identity, logo variations, typography, color palette, and UI tokens represent the project across web, documentation, and user interfaces?

## Context

Visual identity establishes project recognition and visual consistency across repository assets, documentation sites, and client interfaces. When an interface feels intuitive, its visual hierarchy, iconography, and color semantics match users' transferred domain knowledge, reducing the effort required to scan specifications and technical tables.

This decision defines the "Drawing Sheet" baseline: the documentation presents each page as a technical specification sheet from a drafting table, where neutral ink carries prose and the eight-hue rainbow acts strictly as an accent ink for structural linework and marks.

## Requirements and Restrictions

### Logo and Branding Assets

- **Icon Mark:** Original Drafting Prism vector artwork in `documentation/content/assets/logo.svg` (authored in `documentation/content/assets/SWE-Template.vectorcraft`), depicting a `#0F172A` drafting set-square refracting a single incoming ray into four spectrum rays spanning `#4DB8FF` to `#FFC24D`, with an 800ms sequential draw-in animation (disabled when `prefers-reduced-motion: reduce` is active).
- **Wordmark / Header Lockup:** Uppercase tracked `Archivo` (`--font-display`) paired beside the 24px icon mark in the top navigation bar.
- **Favicon:** Dedicated `documentation/content/assets/favicon.svg` framing the Drafting Prism on a `#FFFFFF` paper card with a `2px`-equivalent rounded corner and `#E4E8EF` hairline border for contrast across light and dark browser tab bars.
- **Theme Variations:** Light-only (`#FFFFFF` paper). No dark slate palette is shipped in the baseline; consumer projects requiring dark mode MUST define an inverted token set in `identity.css`.

### Color System and Accessibility

- **Paper and Ink Neutrals:** `#FFFFFF` (`--paper`), `#FAFBFC` (`--paper-alt`), `#0F172A` (`--ink`), `#334155` (`--ink-2`), `#64748B` (`--ink-3`), `#E4E8EF` (`--rule`), and `#F1F4F9` (`--grid`). Neutrals account for roughly 90% of each viewport.
- **Spectrum Usage Law:** Spectrum hues (`--c1` through `--c8`, with `--accent` `#A55BFF`) MUST appear only as fill or linework (the logo, the first section divider on a sheet, the `SHEET` cell underline in the Title Block, and interactive border accents). Spectrum colors MUST NOT be applied to body text.
- **Links and Contrast:** Body text (`--ink-2` at 10.35:1), muted metadata (`--ink-3` at 4.76:1), and underlined links (`--link` `#2A4AC9` at 7.19:1) satisfy WCAG 2.1 AA contrast ratios on `#FFFFFF` and `#FAFBFC`.

### Typography Hierarchy

- **Display and Headings:** `Archivo` (weights 600 and 700) in uppercase with minimum `+0.03em` letter tracking. Any H1 to H3 heading exceeding 5 words or 40 characters MUST fall back to sentence case (enforced at runtime via `sheet.js`).
- **Body and UI Labels:** `Instrument Sans` (weights 400, 500, and 600; fallback `Inter`) at `16.5px / 1.65` for prose and `11.5px / 1.2` uppercase (`+0.12em` tracking) for metadata labels and table headers.
- **Code and Numerals:** System monospace (`--font-code`) at `14px / 1.5` for inline code and fenced code blocks. Numerical tables, sheet counters, and identifiers use tabular numerals.

### UI Components and Tokens

- **Ownership Split:** Project-owned identity tokens and fonts live in `documentation/content/stylesheet/identity.css` (plus `assets/logo.svg` and `assets/favicon.svg`), which template updates never overwrite. Template-managed layout and component rules live in `typography.css`, `labels.css`, `tables.css`, `sheet.css`, `javascript/sheet.js`, and `overrides/partials/footer.html`.
- **Implemented Vocabulary:** Desktop-only 24px-inset sheet frame with 12px corner registration ticks, pinned five-cell Title Block footer (`TITLE`, `SHEET`, `REV`, `DATE`, `SCALE`), `§NN` dimension-line section dividers, faint 24px paper grid, 45-degree diagonal hatching (`.hatch` and `span.md-typeset-planned`), hairline horizontal-only tables, and rectangular `2px`-radius status/type pills.
- **Available Vocabulary (Deferred):** Leader-line callouts (45-degree annotated lines), a spectrum hero arc, and standalone custom button, input, and card primitives beyond Zensical's built-in controls are omitted until a concrete page requires them.

## Alternatives

- **Unbranded System Defaults:** Relying on default Material/Zensical styling minimizes CSS maintenance but lacks visual distinction and leaves template placeholders unstyled.
- **Literal Monospace Blueprint Theme:** Using dark blue backgrounds and monospace body copy creates heavy visual fatigue during long technical specification reading.
- **Inline Static Footer Without Title Block:** Keeping Zensical's standard footer omits sheet numbering, revision visibility, and build date traceability across printed and exported pages.

## Decision

Adopt the Drawing Sheet visual identity as the default template design system, splitting project-owned tokens (`identity.css`, `logo.svg`) from template-managed layout stylesheets (`typography.css`, `labels.css`, `tables.css`, `sheet.css`), runtime helpers (`sheet.js`), and the Title Block footer override (`overrides/partials/footer.html`).

## Consequences

### Positives

- Clear visual hierarchy distinguishes finalized decisions from hatched planned placeholders at a glance.
- Separating `identity.css` from managed stylesheets lets downstream projects change brand colors, fonts, or logos without losing upstream layout or table upgrades during template updates.
- Automated revision checks in CI prevent drift between `.template.json` and the footer Title Block.

### Negatives

- Relying on Google Fonts (`Archivo`, `Instrument Sans`) via `@import` falls back to system fonts in strictly offline environments unless self-hosted in `assets/`.
- Custom Jinja overrides (`overrides/partials/footer.html`) must be tested against future Zensical upgrades if template variable names change.
