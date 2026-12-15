---
name: strataboard
description: Extract a hierarchical design system from a live URL, screenshot, or brief. Use when asked to capture a site's design language, build a 3-tier token set (Primitive -> Semantic -> Component), audit type contrast against WCAG, or write a DESIGN.md. Measures the real DOM with local headless Chrome and keeps everything on the user's machine.
---

# Strataboard

Turn a reference into a design language with explicit hierarchy, measured from the real page, reviewed locally, and handed off as a linted `DESIGN.md`.

Needs Node 18.3+ and a local Chrome, Edge or Brave. Nothing is uploaded.

## 1. Measure before writing any token

Given a live URL, measure it. Never estimate colors, radii or type sizes from memory or a screenshot when the page can be loaded.

```bash
npx strataboard measure <url> measured-board.json
```

For a first draft in one step, `npx strataboard <url>` measures and writes `DESIGN.md` directly; use the steps below when the result needs review.

This reads computed styles from the rendered DOM and every `:root` custom property, including those declared inside `@layer`. The result is a board JSON. Its `rawDigest` holds the raw evidence: colors by painted area, ink colors by text length, radii, fonts, type samples, and every custom property in `rootVars`. The custom properties are not mapped to tokens; read them and map the ones that matter yourself.

Measured: ground, surface and ink colors, border color, radii, font family, heading and body sizes. Defaults that you must refine by hand: color shares, elevation shadows, layout columns, motion curve. Say which is which when you report.

Given only a screenshot or photo, open the workbench (step 3) and use **Measure / Import** to sample its palette locally. Record that those values are sampled, not measured.

## 2. Shape the four axes

Edit the board JSON until each axis holds.

1. **Token cascade.** `tier1` holds primitives: hex values, radii, spacing unit, cubic-bezier. `tier2` holds semantic roles that each reference one primitive. `tier3` holds component tokens that each reference one semantic role. A component token never points at a primitive. These nine semantic roles are required: `bg-canvas`, `bg-recessed`, `bg-surface`, `fg-primary`, `fg-muted`, `border-subtle`, `accent-primary`, `accent-on`, `accent-soft`.
2. **Surface elevation.** `elevation` lists L0 to L4: ground, recessed well, primary surface, floating overlay, modal. Radii are concentric: outer radius = inner radius + padding.
3. **Type and contrast.** `typography.scales` has at least display, heading and body rows, each with `fgRef` and `bgRef`. Every pairing must reach WCAG AA: 4.5:1, or 3:1 for text at 24px and up or 18.66px bold. Replace commercial fonts with open-licensed ones in `fontSwaps`.
4. **Layout, motion, generalization.** `layout.columns` shares, one motion curve with a duration, and a check that the tokens still hold on a component the source never had.

## 3. Review locally

```bash
npx strataboard serve measured-board.json
```

Opens the workbench at `http://127.0.0.1:8791/` with the board loaded. The type table shows the live contrast verdict for each pairing; fix any row marked `Low Contrast` in the JSON and reload. Review comments attach to stable `data-sb-part` anchors and stay in the browser's localStorage. **Copy v2 brief (MD)** copies the open comments as a Markdown brief for the next revision.

## 4. Export and lint

```bash
npx strataboard export measured-board.json --format designmd --out DESIGN.md
npx -y @google/design.md lint DESIGN.md
```

The task is done when the lint reports 0 errors and 0 warnings. A warning that a primitive is never referenced means the cascade has an orphan: reference it from a semantic role or delete it.

For code, export the same board as tokens:

```bash
npx strataboard export measured-board.json --format css --out tokens.css
npx strataboard export measured-board.json --format dtcg --out tokens.json
```

`export` rejects a board whose references do not resolve and prints each problem. It warns on stderr for each text pairing below WCAG AA; fix those before handing off.
