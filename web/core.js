// Strataboard core: pure functions shared by the web workbench and the CLI.
// No DOM, no Node APIs, so both sides run the same contrast math, validation and exporters.

/* ---------- Color & WCAG 2.1 contrast ---------- */
export function hexToRgb(hex) {
  const clean = (hex || '#000000').replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean.padEnd(6, '0').slice(0, 6);
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
}

export function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(hexA, hexB) {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

// WCAG 2.1 large text: >= 24px, or >= 18.66px (14pt) bold.
export function wcagLevel(ratio, sizePx, weight) {
  const large = sizePx >= 24 || (sizePx >= 18.66 && weight >= 700);
  if (ratio >= (large ? 4.5 : 7)) return 'AAA';
  if (ratio >= (large ? 3 : 4.5)) return 'AA';
  return 'fail';
}

/* ---------- 3-tier token resolution ---------- */
export function resolveTier1Color(board, t1Id) {
  return board.tier1.colors.find((c) => c.id === t1Id)?.value || '#111318';
}

export function resolveTier2Color(board, t2Id) {
  const sem = board.tier2.find((s) => s.id === t2Id);
  return sem ? resolveTier1Color(board, sem.ref) : '#111318';
}

/* ---------- Board schema ---------- */
// Semantic roles the workbench stage and exporters read by name.
export const REQUIRED_SEMANTIC = [
  'bg-canvas', 'bg-recessed', 'bg-surface', 'fg-primary', 'fg-muted',
  'border-subtle', 'accent-primary', 'accent-on', 'accent-soft'
];

const SLUG = /^[a-z0-9][a-z0-9-]*$/i;
const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;
const LENGTH = /^-?\d*\.?\d+(?:em|px|rem)?$/;

// Returns a list of problems; empty means the board is safe to render and export.
// Boards arrive from files and pasted JSON, so every value that reaches markup or CSS is checked here.
export function validateBoard(board) {
  const errors = [];
  const num = (v, path) => { if (typeof v !== 'number' || !Number.isFinite(v)) errors.push(`${path} must be a number`); };
  const list = (v, path) => { if (!Array.isArray(v) || v.length === 0) { errors.push(`${path} must be a non-empty array`); return []; } return v; };

  if (!board || typeof board !== 'object') return ['board must be an object'];
  if (typeof board.name !== 'string' || !board.name) errors.push('name must be a non-empty string');
  if (!board.tier1 || !board.typography || !board.layout) {
    errors.push('tier1, typography and layout are required');
    return errors;
  }

  const t1 = new Set();
  for (const [i, c] of list(board.tier1.colors, 'tier1.colors').entries()) {
    if (!SLUG.test(c.id ?? '')) errors.push(`tier1.colors[${i}].id must be a slug`);
    if (!HEX.test(c.value ?? '')) errors.push(`tier1.colors[${i}].value must be a #RGB or #RRGGBB hex`);
    num(c.share, `tier1.colors[${i}].share`);
    t1.add(c.id);
  }
  for (const k of ['control', 'well', 'panel']) num(board.tier1.radius?.[k], `tier1.radius.${k}`);
  num(board.tier1.spacingUnit, 'tier1.spacingUnit');
  const bezier = board.tier1.motion?.bezier;
  if (!Array.isArray(bezier) || bezier.length !== 4) errors.push('tier1.motion.bezier must have 4 numbers');
  else bezier.forEach((v, i) => num(v, `tier1.motion.bezier[${i}]`));
  num(board.tier1.motion?.durationMs, 'tier1.motion.durationMs');

  const t2 = new Set();
  for (const [i, s] of list(board.tier2, 'tier2').entries()) {
    if (!SLUG.test(s.id ?? '')) errors.push(`tier2[${i}].id must be a slug`);
    if (!t1.has(s.ref)) errors.push(`tier2 "${s.id}" references missing primitive "${s.ref}"`);
    t2.add(s.id);
  }
  for (const id of REQUIRED_SEMANTIC) if (!t2.has(id)) errors.push(`tier2 is missing required semantic token "${id}"`);

  for (const [i, c] of list(board.tier3, 'tier3').entries()) {
    if (!SLUG.test(c.id ?? '')) errors.push(`tier3[${i}].id must be a slug`);
    if (!t2.has(c.ref)) errors.push(`tier3 "${c.id}" references missing semantic token "${c.ref}"`);
  }

  for (const [i, layer] of list(board.elevation, 'elevation').entries()) {
    if (!t2.has(layer.bgRef)) errors.push(`elevation[${i}] references missing semantic token "${layer.bgRef}"`);
    num(layer.z, `elevation[${i}].z`);
  }

  const scales = list(board.typography.scales, 'typography.scales');
  if (scales.length > 0 && scales.length < 3) errors.push('typography.scales needs at least 3 rows (display, heading, body)');
  for (const [i, row] of scales.entries()) {
    for (const k of ['fgRef', 'bgRef']) {
      if (!t2.has(row[k])) errors.push(`typography.scales[${i}].${k} references missing semantic token "${row[k]}"`);
    }
    for (const k of ['sizePx', 'lineHeight', 'weight']) num(row[k], `typography.scales[${i}].${k}`);
    if (!LENGTH.test(row.tracking ?? '')) errors.push(`typography.scales[${i}].tracking must be a CSS length`);
  }
  for (const k of ['sans', 'mono']) {
    if (typeof board.typography[k] !== 'string') errors.push(`typography.${k} must be a font-family string`);
  }

  for (const [i, col] of list(board.layout.columns, 'layout.columns').entries()) num(col.share, `layout.columns[${i}].share`);

  for (const k of ['rules', 'avoid', 'fontSwaps']) if (!Array.isArray(board[k])) errors.push(`${k} must be an array`);
  if (!Array.isArray(board.signature?.items)) errors.push('signature.items must be an array');

  return errors;
}

// Every text pairing the workbench actually renders, with its WCAG verdict.
export function auditContrast(board) {
  const pairs = board.typography.scales.map((row) => ({
    label: row.role, fgRef: row.fgRef, bgRef: row.bgRef, sizePx: row.sizePx, weight: row.weight
  }));
  pairs.push({ label: 'Primary button label', fgRef: 'accent-on', bgRef: 'accent-primary', sizePx: 14, weight: 600 });
  return pairs.map((p) => {
    const ratio = contrastRatio(resolveTier2Color(board, p.fgRef), resolveTier2Color(board, p.bgRef));
    return { ...p, ratio, level: wcagLevel(ratio, p.sizePx, p.weight) };
  });
}

/* ---------- Exporters: 3-tier CSS, Google DESIGN.md, W3C DTCG JSON ---------- */
export function generateThreeTierCss(board) {
  const t1Lines = board.tier1.colors.map((c) => `    --raw-${c.id}: ${c.value};`).join('\n');
  const t2Lines = board.tier2.map((s) => `    --sem-${s.id}: var(--raw-${s.ref});`).join('\n');
  const t3Lines = board.tier3.map((c) => `    --comp-${c.id}: var(--sem-${c.ref});`).join('\n');

  return `@layer tokens {
  :root {
    /* Tier 1: Primitive Tokens (${board.name.replaceAll('*/', '')}) */
${t1Lines}
    --raw-radius-control: ${board.tier1.radius.control}px;
    --raw-radius-well: ${board.tier1.radius.well}px;
    --raw-radius-panel: ${board.tier1.radius.panel}px;
    --raw-space-unit: ${board.tier1.spacingUnit}px;
    --raw-ease-primary: cubic-bezier(${board.tier1.motion.bezier.join(', ')});
    --raw-dur-primary: ${board.tier1.motion.durationMs}ms;

    /* Tier 2: Semantic Tokens */
${t2Lines}
    --sem-font-sans: ${board.typography.sans};
    --sem-font-mono: ${board.typography.mono};

    /* Tier 3: Component Tokens */
${t3Lines}
  }
}
`;
}

export function generateDesignMd(board) {
  const yamlStr = (v) => JSON.stringify(String(v ?? '')); // JSON strings are valid YAML double-quoted scalars
  const primYaml = board.tier1.colors.map((c) => `    ${c.id}: "${c.value}"`).join('\n');
  const semMap = Object.fromEntries(board.tier2.map((s) => [s.id, s.ref]));
  const family = yamlStr(board.fontSwaps[0]?.swap || 'Plus Jakarta Sans');
  const [display, heading, body] = board.typography.scales;
  const typeBlock = (name, row) => `  ${name}:
    fontFamily: ${family}
    fontSize: ${row.sizePx}px
    fontWeight: ${row.weight}
    lineHeight: ${row.lineHeight}
    letterSpacing: ${row.tracking}`;

  return `---
version: alpha
name: ${yamlStr(board.name)}
description: ${yamlStr(board.feels)}
colors:
  primitive:
${primYaml}
  primary: "{colors.primitive.${semMap['accent-primary']}}"
  on-primary: "{colors.primitive.${semMap['accent-on']}}"
  primary-container: "{colors.primitive.${semMap['accent-soft']}}"
  surface: "{colors.primitive.${semMap['bg-canvas']}}"
  surface-container-low: "{colors.primitive.${semMap['bg-recessed']}}"
  surface-container: "{colors.primitive.${semMap['bg-surface']}}"
  on-surface: "{colors.primitive.${semMap['fg-primary']}}"
  on-surface-variant: "{colors.primitive.${semMap['fg-muted']}}"
  outline: "{colors.primitive.${semMap['border-subtle']}}"
typography:
${typeBlock('display-lg', display)}
${typeBlock('heading-md', heading)}
${typeBlock('body-md', body)}
rounded:
  control: ${board.tier1.radius.control}px
  well: ${board.tier1.radius.well}px
  panel: ${board.tier1.radius.panel}px
spacing:
  unit: ${board.tier1.spacingUnit}px
motion:
  primary:
    duration: ${board.tier1.motion.durationMs}ms
    delay: 0ms
    timingFunction: cubic-bezier(${board.tier1.motion.bezier.join(', ')})
components:
  app-canvas:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
  selection-wash:
    backgroundColor: "{colors.primary-container}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.control}"
  divider:
    backgroundColor: "{colors.outline}"
    height: 1px
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.control}"
  surface-panel:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.panel}"
  surface-well:
    backgroundColor: "{colors.surface-container-low}"
    textColor: "{colors.on-surface-variant}"
    rounded: "{rounded.well}"
---

## Overview

${board.feels}

## Colors

All colors cascade from \`colors.primitive.*\` into semantic surface and ink roles.

## Typography

Modular scale ratio: ${board.typography.ratio}.

## Do's and Don'ts

${[...board.rules.map((r) => `- **Do:** ${r}`), ...board.avoid.map((a) => `- **Don't:** ${a}`)].join('\n')}
`;
}

export function generateDtcgJson(board) {
  const px = (value) => ({ $type: 'dimension', $value: { value, unit: 'px' } });
  const colors = (items, refPrefix, describe) => Object.fromEntries(items.map((t) => [t.id, {
    $type: 'color',
    $value: refPrefix ? `{${refPrefix}.${t.ref}}` : t.value,
    ...(describe(t) ? { $description: describe(t) } : {})
  }]));

  return JSON.stringify({
    primitive: {
      color: colors(board.tier1.colors, null, (t) => t.label),
      radius: Object.fromEntries(Object.entries(board.tier1.radius).map(([k, v]) => [k, px(v)])),
      space: { unit: px(board.tier1.spacingUnit) },
      motion: {
        duration: { $type: 'duration', $value: { value: board.tier1.motion.durationMs, unit: 'ms' } },
        easing: { $type: 'cubicBezier', $value: board.tier1.motion.bezier }
      }
    },
    semantic: { color: colors(board.tier2, 'primitive.color', (t) => t.role) },
    component: { color: colors(board.tier3, 'semantic.color', (t) => t.component) }
  }, null, 2) + '\n';
}

export const EXPORTERS = {
  css: { generate: generateThreeTierCss, file: 'tokens.css' },
  designmd: { generate: generateDesignMd, file: 'DESIGN.md' },
  dtcg: { generate: generateDtcgJson, file: 'tokens.json' }
};
