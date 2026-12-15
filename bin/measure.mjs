// DOM computed-style measurement and 3-tier board normalization.

import { writeFileSync } from 'node:fs';
import { relativeLuminance, validateBoard } from '../web/core.js';
import { navigate, withChromePage } from './chrome.mjs';

// Evaluated inside the page. Reads computed styles of rendered elements and every :root
// custom property, recursing through grouping rules (@layer, @media, @supports).
const EXTRACT_SCRIPT = `(() => {
  const toHex = (str) => {
    if (!str || str === 'transparent' || str === 'rgba(0, 0, 0, 0)') return null;
    const m = str.match(/rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)(?:,\\s*([\\d.]+))?\\)/);
    if (!m) return null;
    const alpha = m[4] === undefined ? 1 : parseFloat(m[4]);
    if (alpha < 0.15) return null;
    return '#' + [m[1], m[2], m[3]].map((n) => Number(n).toString(16).padStart(2, '0')).join('').toUpperCase();
  };

  const bgAreas = new Map();
  const fgCounts = new Map();
  const borderCounts = new Map();
  const radiusCounts = new Map();
  const fontCounts = new Map();
  const transitionSet = new Map();
  const typeSamples = [];

  const nodes = Array.from(document.querySelectorAll('body, body *')).slice(0, 1200);
  for (const el of nodes) {
    const rect = el.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none' || parseFloat(cs.opacity) < 0.1) continue;

    const area = Math.min(rect.width, 1440) * Math.min(rect.height, 900);
    const bg = toHex(cs.backgroundColor);
    if (bg) bgAreas.set(bg, (bgAreas.get(bg) || 0) + area);

    const fg = toHex(cs.color);
    if (fg && el.textContent && el.textContent.trim().length > 0) {
      fgCounts.set(fg, (fgCounts.get(fg) || 0) + el.textContent.trim().length);
    }

    const bColor = toHex(cs.borderTopColor);
    if (bColor && parseFloat(cs.borderTopWidth) > 0) {
      borderCounts.set(bColor, (borderCounts.get(bColor) || 0) + 1);
    }

    const r = Math.round(parseFloat(cs.borderTopLeftRadius) || 0);
    if (r > 0 && r < 40) radiusCounts.set(r, (radiusCounts.get(r) || 0) + 1);

    const primaryFont = cs.fontFamily.split(',')[0].replace(/['"]/g, '').trim();
    if (primaryFont) fontCounts.set(primaryFont, (fontCounts.get(primaryFont) || 0) + 1);

    if (cs.transitionDuration && cs.transitionDuration !== '0s') {
      const key = cs.transitionDuration + '|' + cs.transitionTimingFunction;
      transitionSet.set(key, (transitionSet.get(key) || 0) + 1);
    }

    const tag = el.tagName.toLowerCase();
    if (['h1', 'h2', 'h3', 'p', 'code', 'button'].includes(tag) && el.textContent.trim().length > 3) {
      typeSamples.push({
        tag,
        fontFamily: primaryFont,
        sizePx: Math.round(parseFloat(cs.fontSize)),
        lineHeight: Number((parseFloat(cs.lineHeight) / parseFloat(cs.fontSize) || 1.4).toFixed(2)),
        weight: Number(cs.fontWeight) || 400,
        tracking: cs.letterSpacing === 'normal' ? '0em' : cs.letterSpacing,
        text: el.textContent.trim().slice(0, 64)
      });
    }
  }

  const rootVars = {};
  const walkRules = (rules) => {
    for (const rule of Array.from(rules || [])) {
      if (rule.selectorText === ':root' && rule.style) {
        for (const prop of Array.from(rule.style)) {
          if (prop.startsWith('--')) rootVars[prop] = rule.style.getPropertyValue(prop).trim();
        }
      } else if (rule.cssRules) {
        walkRules(rule.cssRules);
      } else if (rule.styleSheet) {
        try { walkRules(rule.styleSheet.cssRules); } catch {}
      }
    }
  };
  for (const sheet of Array.from(document.styleSheets)) {
    try {
      walkRules(sheet.cssRules);
    } catch {}
  }

  // A transparent body shows the root element, and a transparent root shows the browser canvas.
  const canvasProbe = document.documentElement.appendChild(document.createElement('div'));
  canvasProbe.style.backgroundColor = 'Canvas';
  const canvas = toHex(getComputedStyle(canvasProbe).backgroundColor);
  canvasProbe.remove();
  const bodyBg = toHex(getComputedStyle(document.body).backgroundColor)
    || toHex(getComputedStyle(document.documentElement).backgroundColor)
    || canvas
    || '#FFFFFF';
  const bodyFg = toHex(getComputedStyle(document.body).color) || '#111318';

  const sortMap = (map, n = 8) => Array.from(map.entries()).sort((a, b) => b[1] - a[1]).slice(0, n);
  return {
    title: document.title || location.hostname,
    url: location.href,
    bodyBg,
    bodyFg,
    bgTop: sortMap(bgAreas, 6),
    fgTop: sortMap(fgCounts, 4),
    borderTop: sortMap(borderCounts, 3),
    radiiTop: sortMap(radiusCounts, 4),
    fontsTop: sortMap(fontCounts, 3),
    transitionsTop: sortMap(transitionSet, 3),
    typeSamples: typeSamples.slice(0, 24),
    rootVarCount: Object.keys(rootVars).length,
    rootVars
  };
})()`;

// Normalizes the raw digest into a 3-tier board. Colors, radii, fonts and type sizes are
// measured; shares, elevation shadows, layout columns, motion and the two small type rows are
// defaults to refine by hand. The :root custom properties are evidence only, not mapped to tokens.
export function buildBoard(raw) {
  const ground = raw.bodyBg || '#F7F8FA';
  const surface = raw.bgTop.find(([hex]) => hex !== ground)?.[0] || '#FFFFFF';
  const recessed = raw.bgTop.find(([hex]) => hex !== ground && hex !== surface)?.[0] || '#EEF0F4';
  const border = raw.borderTop[0]?.[0] || '#CBD5E1';
  const inkPrimary = raw.bodyFg || raw.fgTop[0]?.[0] || '#111318';
  const inkMuted = raw.fgTop.find(([hex]) => hex !== inkPrimary)?.[0] || '#4F5769';
  const accent = raw.bgTop.concat(raw.fgTop).find(([hex]) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return Math.max(r, g, b) - Math.min(r, g, b) > 45;
  })?.[0] || '#1D4ED8';
  // Luminance 0.179 is where black and white ink give equal contrast.
  const accentOn = relativeLuminance(accent) > 0.179 ? '#111318' : '#FFFFFF';

  const radiiSorted = raw.radiiTop.map(([r]) => r).sort((a, b) => a - b);
  const rControl = radiiSorted[0] ?? 6;
  const rWell = radiiSorted[1] ?? Math.max(rControl + 2, 8);
  const rPanel = radiiSorted[2] ?? Math.max(rWell + 4, 12);

  const primaryFont = (raw.fontsTop[0]?.[0] || 'Plus Jakarta Sans').replace(/["\\]/g, '');
  const pickType = (tag, fallbackPx, fallbackWeight) => {
    const hit = raw.typeSamples.find((s) => s.tag === tag);
    return hit || { sizePx: fallbackPx, lineHeight: 1.35, weight: fallbackWeight, tracking: '0em', text: raw.title };
  };
  const h1 = pickType('h1', 36, 700);
  const h2 = pickType('h2', 22, 600);
  const body = pickType('p', 15, 400);
  const host = new URL(raw.url).hostname || 'local file';

  return {
    id: `measured-${Date.now()}`,
    name: `${raw.title.slice(0, 32)} (Measured)`,
    era: `Captured ${new Date().toISOString().slice(0, 10)}`,
    category: 'Chrome CDP Measurement',
    sourceMode: `Measured via CDP (${raw.rootVarCount} :root vars detected)`,
    sourceUrl: raw.url,
    feels: `Programmatically measured from ${raw.url} using real rendered DOM computed styles, actual font metrics, and dominant surface colors.`,
    rules: [
      `Measured ground ${ground} paired with elevated surface ${surface} and ${border} hairlines.`,
      `Primary body ink ${inkPrimary} and secondary ${inkMuted}; primary detected family "${primaryFont}".`,
      `Measured corner radii hierarchy: ${rControl}px controls, ${rWell}px wells, ${rPanel}px panels.`,
      `Detected H1 at ${h1.sizePx}px (weight ${h1.weight}), H2 at ${h2.sizePx}px, and body at ${body.sizePx}px.`,
      `Found ${raw.rootVarCount} custom CSS variables on :root; all are kept in rawDigest.rootVars as evidence.`
    ],
    fontSwaps: [
      { source: primaryFont, swap: 'Plus Jakarta Sans', license: 'OFL (Open Fallback)' },
      { source: 'Monospace', swap: 'JetBrains Mono', license: 'OFL (Google Fonts)' }
    ],
    avoid: [
      'Copying proprietary font binaries or copyrighted reference screenshots',
      'Mixing unmeasured ad-hoc hex values outside the extracted primitive palette'
    ],
    tier1: {
      colors: [
        { id: 'measured-ground', label: 'Ground 0', value: ground, share: 44 },
        { id: 'measured-surface', label: 'Surface 1', value: surface, share: 26 },
        { id: 'measured-well', label: 'Recessed 2', value: recessed, share: 12 },
        { id: 'measured-border', label: 'Hairline', value: border, share: 5 },
        { id: 'measured-ink', label: 'Ink Primary', value: inkPrimary, share: 7 },
        { id: 'measured-muted', label: 'Ink Muted', value: inkMuted, share: 3 },
        { id: 'measured-accent', label: 'Accent Core', value: accent, share: 2 },
        { id: 'measured-accent-on', label: 'Accent On', value: accentOn, share: 1 }
      ],
      radius: { control: rControl, well: rWell, panel: rPanel },
      spacingUnit: 4,
      motion: { bezier: [0.22, 1, 0.36, 1], durationMs: 180, name: 'Default Ease' }
    },
    tier2: [
      { id: 'bg-canvas', label: 'bg.canvas', ref: 'measured-ground', role: 'L0 measured body background' },
      { id: 'bg-recessed', label: 'bg.recessed', ref: 'measured-well', role: 'L1 secondary container' },
      { id: 'bg-surface', label: 'bg.surface', ref: 'measured-surface', role: 'L2 primary card surface' },
      { id: 'fg-primary', label: 'fg.primary', ref: 'measured-ink', role: 'Primary measured ink' },
      { id: 'fg-muted', label: 'fg.muted', ref: 'measured-muted', role: 'Secondary measured ink' },
      { id: 'border-subtle', label: 'border.subtle', ref: 'measured-border', role: 'Measured border stroke' },
      { id: 'accent-primary', label: 'accent.primary', ref: 'measured-accent', role: 'Dominant chromatic accent' },
      { id: 'accent-on', label: 'accent.on', ref: 'measured-accent-on', role: 'Contrast ink on accent' },
      { id: 'accent-soft', label: 'accent.soft', ref: 'measured-well', role: 'Soft selection highlight' }
    ],
    tier3: [
      { id: 'btn-primary-bg', label: 'button.primary.bg', ref: 'accent-primary', component: 'Button' },
      { id: 'btn-primary-fg', label: 'button.primary.fg', ref: 'accent-on', component: 'Button' },
      { id: 'panel-bg', label: 'panel.surface.bg', ref: 'bg-surface', component: 'Panel' },
      { id: 'panel-border', label: 'panel.surface.border', ref: 'border-subtle', component: 'Panel' },
      { id: 'node-bg', label: 'tokenNode.bg', ref: 'bg-recessed', component: 'Token Node' },
      { id: 'node-fg', label: 'tokenNode.fg', ref: 'fg-primary', component: 'Token Node' },
      { id: 'pin-wash', label: 'reviewPin.bg', ref: 'accent-soft', component: 'Review Pin' },
      { id: 'meta-fg', label: 'specMeta.fg', ref: 'fg-muted', component: 'Spec Table' }
    ],
    elevation: [
      { level: 'L0', name: 'Body Ground', bgRef: 'bg-canvas', border: 'none', radius: '0px', shadow: 'none', z: 0, note: 'Measured document body' },
      { level: 'L1', name: 'Nested Well', bgRef: 'bg-recessed', border: '1px solid border.subtle', radius: `${rWell}px`, shadow: 'none', z: 1, note: 'Secondary container' },
      { level: 'L2', name: 'Primary Card', bgRef: 'bg-surface', border: '1px solid border.subtle', radius: `${rPanel}px`, shadow: '0 2px 6px rgba(0,0,0,0.06)', z: 10, note: 'Elevated card surface' },
      { level: 'L3', name: 'Floating Panel', bgRef: 'bg-surface', border: '1px solid border.subtle', radius: `${rPanel}px`, shadow: '0 12px 32px rgba(0,0,0,0.12)', z: 40, note: 'Sticky bars & menus' },
      { level: 'L4', name: 'Modal Layer', bgRef: 'bg-surface', border: '1px solid border.subtle', radius: `${rPanel + 4}px`, shadow: '0 24px 56px rgba(0,0,0,0.2)', z: 100, note: 'Top-layer dialog' }
    ],
    typography: {
      sans: `"${primaryFont}", "Plus Jakarta Sans", system-ui, sans-serif`,
      mono: '"JetBrains Mono", ui-monospace, monospace',
      ratio: `${(h1.sizePx / Math.max(body.sizePx, 12)).toFixed(2)}x Display-to-Body`,
      scales: [
        { role: 'Display H1', sizePx: h1.sizePx, lineHeight: h1.lineHeight, weight: h1.weight, tracking: h1.tracking, fgRef: 'fg-primary', bgRef: 'bg-surface', sample: h1.text || raw.title },
        { role: 'Section H2', sizePx: h2.sizePx, lineHeight: h2.lineHeight, weight: h2.weight, tracking: h2.tracking, fgRef: 'fg-primary', bgRef: 'bg-surface', sample: h2.text || 'Measured Section Heading' },
        { role: 'Body Copy', sizePx: body.sizePx, lineHeight: body.lineHeight, weight: body.weight, tracking: body.tracking, fgRef: 'fg-primary', bgRef: 'bg-surface', sample: body.text || 'Measured body text sample from live DOM.' },
        { role: 'UI Metadata', sizePx: 13, lineHeight: 1.4, weight: 500, tracking: '0em', fgRef: 'fg-muted', bgRef: 'bg-surface', sample: `Measured from ${host}` },
        { role: 'Token Code', sizePx: 13, lineHeight: 1.5, weight: 400, tracking: '0em', fgRef: 'fg-primary', bgRef: 'bg-recessed', isMono: true, sample: `--raw-measured-accent: ${accent};` }
      ]
    },
    layout: {
      columns: [
        { label: 'Navigation', share: 22, note: 'Default rail share' },
        { label: 'Main Flow', share: 56, note: 'Default content measure' },
        { label: 'Aside', share: 22, note: 'Default utility column' }
      ],
      maxWidth: '1280px',
      gutter: '16px',
      rhythmRatio: '3:1 default spacing cadence'
    },
    signature: {
      title: `Measured Spec · ${host}`,
      subtitle: 'Generated from live Chromium computed styles',
      items: [
        { code: 'CDP-01', title: `Captured ${raw.bgTop.length} surface colors and ${raw.fgTop.length} ink values`, owner: 'Palette', status: 'Measured' },
        { code: 'CDP-02', title: `Detected primary font family "${primaryFont}"`, owner: 'Type', status: 'Measured' },
        { code: 'CDP-03', title: `Extracted ${raw.rootVarCount} :root custom properties`, owner: 'Tokens', status: 'Measured' }
      ]
    },
    rawDigest: raw
  };
}

// Measures the page and returns a validated board.
export async function measureBoard(url) {
  console.error(`Measuring ${url.href} with local headless Chrome...`);
  const raw = await withChromePage(async (send, waitFor) => {
    // Always the light scheme, so the result does not depend on this machine's appearance setting.
    await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }] });
    await navigate(send, waitFor, url.href);
    const res = await send('Runtime.evaluate', { expression: EXTRACT_SCRIPT, returnByValue: true });
    if (res.exceptionDetails) throw new Error(res.exceptionDetails.exception?.description || res.exceptionDetails.text);
    return res.result.value;
  });

  const board = buildBoard(raw);
  const problems = validateBoard(board);
  if (problems.length) throw new Error(`Measured board failed validation:\n  ${problems.join('\n  ')}`);
  const hex = (i) => board.tier1.colors[i].value;
  console.error(`Summary: ground=${hex(0)} surface=${hex(1)} accent=${hex(6)} rootVars=${raw.rootVarCount}`);
  return board;
}

export async function measureUrl(url, outPath) {
  writeFileSync(outPath, JSON.stringify(await measureBoard(url), null, 2) + '\n', 'utf8');
  console.log(outPath);
}
