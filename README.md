# Strataboard

English | [繁體中文](README.zh-TW.md)

A zero-dependency, local-first workbench for design languages that have hierarchy. Strataboard measures a real page with your own Chrome, arranges what it finds along four axes, and exports it as a linted `DESIGN.md`, CSS tokens, or W3C DTCG JSON. The workbench makes no outside request, and your boards stay on your machine.

The four axes:

1. **Token cascade.** Three tiers: Primitive -> Semantic -> Component. Click any token to trace its lineage; edit a primitive color and watch every tier follow.
2. **Surface elevation.** Five levels, L0 to L4, each with its own radius and shadow, shown stacked or exploded.
3. **Type and contrast.** A type scale where every text pairing gets a live WCAG 2.1 AA/AAA verdict.
4. **Layout, motion, generalization.** Column proportions, the motion curve, and a component the source never had, built from the same tokens.

## Quick start

### In the browser (GitHub Pages)

Open `https://Ray0907.github.io/strataboard/`. The page is static: 7 curated presets, live editing, and export all run in the browser. To host your own copy, fork the repository and set **Settings -> Pages -> Source** to **GitHub Actions**; `.github/workflows/pages.yml` deploys `web/`.

### On your machine (`npx strataboard`)

Needs Node 18.3+ and, for `measure`, a local Chrome, Edge or Brave.

```bash
# One step: a link in, a DESIGN.md out
npx strataboard https://example.com

# Or step by step. Measure a live page into a 3-tier board
npx strataboard measure https://example.com board.json

# Open the workbench with that board loaded
npx strataboard serve board.json

# Export it
npx strataboard export board.json --format designmd --out DESIGN.md
npx strataboard export board.json --format css --out tokens.css
npx strataboard export board.json --format dtcg --out tokens.json

# Check the DESIGN.md
npx -y @google/design.md lint DESIGN.md
```

Until the package is on npm, run it from GitHub with `npx github:Ray0907/strataboard <command>`, or clone the repository and use `node bin/strataboard.mjs <command>`.

### As an agent skill (`npx skills add`)

```bash
npx skills add Ray0907/strataboard
```

This installs `skills/strataboard/SKILL.md`, which teaches a coding agent the workflow: measure first, shape the four axes, review locally, export `DESIGN.md`, lint to zero warnings.

## CLI

| Command | What it does |
| --- | --- |
| `strataboard <url> [--out DESIGN.md]` | Measures the page and writes its `DESIGN.md` in one step (default `DESIGN.md`). It is a measured draft: see below for what is measured and what is a default. To review or adjust before exporting, use `measure`, `serve` and `export`. |
| `strataboard measure <url> [output.json]` | Loads the URL in local headless Chrome over the DevTools Protocol. Reads computed styles of the rendered DOM and every `:root` custom property, including those inside `@layer`. Writes a board JSON (default `measured-board.json`). |
| `strataboard serve [board.json] [--port 8791]` | Serves the workbench on `127.0.0.1`. With a board file, the workbench loads it on open from `/__strataboard/board.json`. The file is re-read on each reload. |
| `strataboard export <board.json> --format css\|designmd\|dtcg [--out <file>]` | Validates the board, then prints or writes the chosen format. Warns on stderr for each text pairing below WCAG AA; the export still runs. |
| `strataboard --help` | Usage. |

`measure` gives you measured ground, surface, ink and border colors, radii, font family, and heading and body sizes. Color shares, elevation shadows, layout columns, the motion curve and the two small type rows (metadata, code) start as defaults for you to refine. It measures in the light color scheme whatever your system setting, samples the first 1200 rendered elements and picks each role by rule: largest painted area, most text, most saturated. The raw evidence is kept in the board under `rawDigest`, including every `:root` custom property in `rawDigest.rootVars`; those properties are evidence and are not mapped to tokens.

`CHROME_PATH` selects the browser binary. `STRATABOARD_CHROME_FLAGS` adds Chrome flags, for example `--no-sandbox` on CI runners. Use that flag only for pages you trust.

## Design principles

- **Measured, not guessed.** Values come from local Chrome DevTools Protocol inspection of the rendered DOM, with raw evidence preserved in `rawDigest`.
- **Enforced hierarchy.** Every board separates Primitive, Semantic, and Component tokens, models five surface elevation levels (L0-L4), and audits every text pairing against WCAG 2.1 AA/AAA. Broken references are rejected; low contrast is flagged, not blocked.
- **Local-first and self-contained.** Everything runs in the browser or via local Node 18.3+ with zero external dependencies, zero accounts, and zero cloud lock-in.
- **Standard outputs.** Exports clean `DESIGN.md`, layered `:root` CSS (`@layer tokens`), and W3C DTCG JSON that any developer or coding agent can consume directly.

## Scope

### In v0.1

- The four-axis workbench in `web/`: plain HTML, CSS and ES modules, with 7 curated presets.
- Live editing of primitive colors with a v1/v2 diff, and import of a board JSON or a palette sampled from an image in the browser.
- `strataboard <url>`, `measure`, `serve` and `export`.
- Three exports: Google `DESIGN.md`, 3-tier `@layer tokens` CSS, W3C DTCG JSON.
- Local review: comments on `data-sb-part` anchors, kept in localStorage, copied out as a Markdown brief.
- The agent skill in `skills/strataboard/`.
- Accessibility: Lighthouse accessibility 100, no horizontal overflow on desktop or at 390x844.

### Non-goals

- No backend, accounts, or cloud review service.
- No bundler, framework, or build step.
- No npm dependencies.
- No large preset library. The presets are a small curated set.
- No external design-tool sync.
- No framework-specific component code generators.

## Board format

A board is one JSON file. `strataboard export` and the workbench both reject a board that breaks these rules and say what is wrong.

- `tier1`: `colors[]` (`id`, `label`, hex `value`, `share`), `radius`, `spacingUnit`, `motion`.
- `tier2[]`: semantic tokens, each with a `ref` to a `tier1` color id. Nine roles are required: `bg-canvas`, `bg-recessed`, `bg-surface`, `fg-primary`, `fg-muted`, `border-subtle`, `accent-primary`, `accent-on`, `accent-soft`.
- `tier3[]`: component tokens, each with a `ref` to a `tier2` id.
- `elevation[]`: L0 to L4, each with a `bgRef` to a `tier2` id.
- `typography`: `sans`, `mono`, `ratio`, and `scales[]` with `sizePx`, `lineHeight`, `weight`, `tracking`, `fgRef`, `bgRef`.
- `layout`, `signature`, `rules`, `avoid`, `fontSwaps`: the layout redline, the preview content, and the written rules.

The presets in [`web/presets.js`](web/presets.js) are complete examples.

## Development

```bash
git clone https://github.com/Ray0907/strataboard && cd strataboard
node bin/strataboard.mjs serve      # http://127.0.0.1:8791/
npm test                            # presets, CLI, and the workbench in headless Chrome
npm run lint:design                 # DESIGN.md: 0 errors, 0 warnings
```

`npm test` runs `scripts/check.mjs` and writes `.strataboard-check/report.json`. It checks that every preset's references resolve and every text pairing meets WCAG AA, smoke-tests each CLI command, measures the served workbench, loads it at 1440x900 and 390x844 to assert no console errors, no horizontal overflow and no request to another host, and then drives it: trace a token, edit a primitive, read the diff and the three exports, switch the elevation view, add a review comment, import a board JSON and an image. CI also runs Lighthouse and fails below accessibility 100. Add `--no-browser` to skip the Chrome steps.

There is nothing to install. `web/core.js` holds the contrast math, the board validator and the exporters, and is shared by the browser and the CLI.

The workbench interface is in English by default. The language menu switches to Traditional Chinese and remembers the choice; `?lang=zh-Hant` or `?lang=en` in the URL overrides it. Plus Jakarta Sans and JetBrains Mono ship in `web/fonts/` as Latin subsets under the OFL; other scripts use system fonts.

## License

[MIT](LICENSE)
