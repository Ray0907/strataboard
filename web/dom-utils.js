// Shared DOM helpers and stage CSS custom-property applicator.

import { resolveTier2Color } from './core.js';

export function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function normalizeHex(hex) {
  const clean = (hex || '#000000').replace('#', '');
  if (clean.length === 3) return '#' + clean.split('').map((c) => c + c).join('');
  return '#' + clean.padEnd(6, '0').slice(0, 6);
}

export function withViewTransition(updateFn) {
  if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    updateFn();
    return;
  }
  document.startViewTransition(updateFn);
}

export function applyStageVariables(board) {
  const map = {
    '--stage-bg-canvas': resolveTier2Color(board, 'bg-canvas'),
    '--stage-bg-recessed': resolveTier2Color(board, 'bg-recessed'),
    '--stage-bg-surface': resolveTier2Color(board, 'bg-surface'),
    '--stage-fg-primary': resolveTier2Color(board, 'fg-primary'),
    '--stage-fg-muted': resolveTier2Color(board, 'fg-muted'),
    '--stage-border-subtle': resolveTier2Color(board, 'border-subtle'),
    '--stage-accent-primary': resolveTier2Color(board, 'accent-primary'),
    '--stage-accent-on': resolveTier2Color(board, 'accent-on'),
    '--stage-accent-soft': resolveTier2Color(board, 'accent-soft'),
    '--stage-radius-control': `${board.tier1.radius.control}px`,
    '--stage-radius-well': `${board.tier1.radius.well}px`,
    '--stage-radius-panel': `${board.tier1.radius.panel}px`,
    '--stage-font-sans': board.typography.sans,
    '--stage-font-mono': board.typography.mono,
    '--stage-ease': `cubic-bezier(${board.tier1.motion.bezier.join(', ')})`,
    '--stage-dur': `${board.tier1.motion.durationMs}ms`,
    '--stage-accent': resolveTier2Color(board, 'accent-primary')
  };
  for (const [k, v] of Object.entries(map)) {
    document.documentElement.style.setProperty(k, v);
  }
}
