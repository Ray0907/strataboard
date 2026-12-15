---
version: alpha
name: Strataboard
description: Local-first hierarchical design language workbench built on architectural gallery stone neutrals, deep carbon ink, and blueprint cobalt accents.
colors:
  primitive:
    stone-50: "#F7F8FA"
    stone-100: "#EEF0F4"
    stone-200: "#E2E6EE"
    ink-950: "#111318"
    ink-500: "#4F5769"
    cobalt-600: "#1D4ED8"
    cobalt-700: "#1E40AF"
    cobalt-100: "#DBEAFE"
    emerald-700: "#047857"
    amber-700: "#B45309"
    crimson-700: "#B91C1C"
    white: "#FFFFFF"
  primary: "{colors.primitive.cobalt-600}"
  on-primary: "{colors.primitive.white}"
  primary-container: "{colors.primitive.cobalt-100}"
  on-primary-container: "{colors.primitive.cobalt-700}"
  surface: "{colors.primitive.stone-50}"
  surface-container-low: "{colors.primitive.stone-100}"
  surface-container: "{colors.primitive.white}"
  surface-container-high: "{colors.primitive.stone-200}"
  on-surface: "{colors.primitive.ink-950}"
  on-surface-variant: "{colors.primitive.ink-500}"
  success: "{colors.primitive.emerald-700}"
  warning: "{colors.primitive.amber-700}"
  error: "{colors.primitive.crimson-700}"
typography:
  display-page:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.03em
  heading-section:
    fontFamily: Plus Jakarta Sans
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.02em
  body-primary:
    fontFamily: Plus Jakarta Sans
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: -0.005em
  label-ui:
    fontFamily: Plus Jakarta Sans
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0em
  code-token:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
rounded:
  none: 0px
  sm: 6px
  md: 10px
  lg: 14px
  xl: 18px
  full: 9999px
spacing:
  unit: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  section-gap: 48px
motion:
  interactive-fast:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  panel-transition:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  tier-pulse:
    duration: 320ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
components:
  studio-canvas:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-primary}"
    padding: "{spacing.lg}"
  studio-header:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    typography: "{typography.display-page}"
    padding: "{spacing.md}"
  surface-panel:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    typography: "{typography.heading-section}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  surface-well:
    backgroundColor: "{colors.surface-container-high}"
    textColor: "{colors.on-surface-variant}"
    typography: "{typography.body-primary}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-ui}"
    rounded: "{rounded.sm}"
    height: 48px
    padding: 12px 18px
  button-secondary:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-ui}"
    rounded: "{rounded.sm}"
    height: 48px
    padding: 12px 16px
  token-node:
    backgroundColor: "{colors.surface-container-low}"
    textColor: "{colors.on-surface}"
    typography: "{typography.code-token}"
    rounded: "{rounded.sm}"
    padding: "{spacing.sm}"
  review-pin:
    backgroundColor: "{colors.primary-container}"
    textColor: "{colors.on-primary-container}"
    typography: "{typography.label-ui}"
    rounded: "{rounded.full}"
    height: 48px
  modal-dialog:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.xl}"
    padding: "{spacing.xl}"
  status-pass:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.success}"
    typography: "{typography.label-ui}"
  status-warn:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.warning}"
    typography: "{typography.label-ui}"
  status-fail:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.error}"
    typography: "{typography.label-ui}"
---

# Strataboard

## Overview

Strataboard is a zero-dependency, local-first design language workbench for design engineers and AI-assisted product teams. Unlike flat moodboards, every screen and specimen is structured around explicit hierarchy: 3-tier token lineage (Primitive, Semantic, Component), 5-level surface elevation (L0 to L4), modular typography scales with live WCAG contrast verification, and local-first anchor commenting on stable `data-sb-part` anchors. Layout, motion and a generalization component round out the fourth axis.

The interface follows an architectural drafting-table aesthetic: cool gallery stone surfaces frame expressive live style previews without competing with the inspected design system's palette.

## Colors

The workbench chrome stays intentionally neutral so any inspected preset (from 1-bit Macintosh to dark Linear telemetry) reads accurately inside the live stage.

- **Surface Canvas (`#F7F8FA`):** Cool architectural stone ground that minimizes glare while clearly separating elevated white drafting panels.
- **Primary Ink (`#111318`) & Muted Ink (`#4F5769`):** High-contrast carbon and graphite ink exceeding WCAG AA (`> 7:1` for muted text on white) across all labels and specs.
- **Blueprint Cobalt (`#1D4ED8`):** Single deliberate interactive accent reserved for active hierarchy selections, focus rings, cascade trace lines, and primary export actions.
- **Semantic Status (`#047857`, `#B45309`, `#B91C1C`):** Used strictly for live WCAG contrast pass/fail cells and v1/v2 token diff indicators.

## Typography

Two typefaces carry the workbench: **Plus Jakarta Sans** for architectural legibility across UI labels and prose, and **JetBrains Mono** for exact CSS custom properties, hex codes, ratios, and measured pixel metrics. All numeric tables and scale diagrams enforce `font-variant-numeric: tabular-nums`.

Body copy and workbench panels observe a strict 3-size hierarchy (`22px` section headings, `15px` body copy, `13px` UI controls and metadata), with no text smaller than `13px` above the fold.

## Layout

The workbench opens directly into the live workspace without a marketing hero banner. A compact single-line masthead anchors preset switching, local review mode, measurement JSON import, and one-click exports. Below the masthead, a sticky hierarchy outline pairs with a fluid single-to-multi-column workbench grid using logical CSS properties (`padding-inline`, `margin-block`, `max-inline-size: 100%`) and content-driven breakpoints from desktop down to `390x844` mobile with zero horizontal overflow.

## Elevation & Depth

Hierarchy is expressed through five discrete tonal and structural levels:

- **L0 Ground (`#F7F8FA`):** Full-bleed studio backdrop.
- **L1 Recessed Well (`#EEF0F4`):** Code wells, token tier columns, and segmented control tracks.
- **L2 Drafting Surface (`#FFFFFF` + `1px #CFD5E2` hairline):** Primary specimen sections and interactive controls.
- **L3 Floating Overlay (`#FFFFFF` + subtle atmospheric shadow + backdrop blur):** Sticky controls and floating comment popovers.
- **L4 Top-Layer Modal (`<dialog>` + dimmed backdrop blur):** Export, measurement import, and review handoff dialogs.

## Shapes

Nested corner radii follow strict concentric math (`outer radius = inner radius + padding`): `6px` on compact controls and token rows, `10px` on nested inspector wells, `14px` on primary specimen panels, and `18px` on modal dialogs.

## Motion & Micro-interaction

All state transitions run between `160ms` and `240ms` using `cubic-bezier(0.22, 1, 0.36, 1)` on explicit properties (`background-color`, `border-color`, `transform`, `opacity`). Preset switching and hierarchy view switches progressively enhance with the Same-Document View Transitions API, and all motion disables cleanly under `@media (prefers-reduced-motion: reduce)`.

## Components

Core workbench components include the 3-Tier Token Cascade Explorer (interactive lineage tracer and live primitive editor), the L0-L4 Elevation Stack inspector (toggleable stacked vs. exploded depth view), the Modular Type & Contrast Matrix, the Interactive Cubic-Bezier Motion Lab, the Generalization Component Sandbox, and the Local-First Review Drawer.

## Do's and Don'ts

- **Do** trace every component token back to a semantic role and primitive value.
- **Do** measure real DOM values with `strataboard measure <url>` whenever a live URL is available.
- **Do** ensure all interactive buttons, tabs, and pins meet `48x48` accessible touch targets or spacious hit areas and visible `:focus-visible` outlines.
- **Don't** flatten tokens into unlayered global variables without semantic intent.
- **Don't** decorate section headings with eyebrow kickers, non-interactive badges, or nested card-in-card cages.
- **Don't** lock team design reviews to external third-party SaaS services when local JSON/Markdown review bundles suffice.
