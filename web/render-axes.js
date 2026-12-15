// Surface Elevation Stack (L0-L4), Type & WCAG Audit, Layout Redline & Motion Lab, Component Sandbox.

import { contrastRatio, resolveTier2Color, wcagLevel } from './core.js';
import { escapeHtml } from './dom-utils.js';
import { t } from './i18n.js';

export function renderElevation(els, state, board, onSelectLayer) {
  const canvasHex = resolveTier2Color(board, 'bg-canvas');
  const fgHex = resolveTier2Color(board, 'fg-primary');
  const borderHex = resolveTier2Color(board, 'border-subtle');
  const accentHex = resolveTier2Color(board, 'accent-primary');

  els.elevationVisual.style.backgroundColor = canvasHex;
  els.isoStack.className = `iso-stack mode-${state.elevationMode}`;
  els.isoStack.innerHTML = '';

  board.elevation.forEach((layer, idx) => {
    const bgHex = resolveTier2Color(board, layer.bgRef);
    const isActive = idx === state.activeElevationIdx;
    const node = document.createElement('button');
    node.type = 'button';
    node.className = 'iso-layer';
    node.style.backgroundColor = bgHex;
    node.style.color = fgHex;
    node.style.borderRadius = layer.radius;
    node.style.border = isActive ? `2px solid ${accentHex}` : `1px solid ${borderHex}`;
    node.style.boxShadow = layer.shadow;

    if (state.elevationMode === 'exploded') {
      const zShift = idx * 28 - 44;
      node.style.transform = `translateZ(${zShift}px) translateY(${-idx * 16}px)`;
    } else {
      node.style.transform = 'none';
    }

    node.innerHTML = `
      <span>${escapeHtml(layer.level)} · ${escapeHtml(layer.name)}</span>
      <span>z:${layer.z} · r:${escapeHtml(layer.radius)}</span>
    `;
    node.addEventListener('click', () => onSelectLayer(idx));
    els.isoStack.appendChild(node);
  });

  els.elevationTableBody.innerHTML = board.elevation.map((layer, idx) => {
    const bgHex = resolveTier2Color(board, layer.bgRef);
    return `
      <tr class="${idx === state.activeElevationIdx ? 'is-active-layer' : ''}">
        <td><strong>${escapeHtml(layer.level)}</strong> ${escapeHtml(layer.name)}</td>
        <td><code>${escapeHtml(layer.bgRef)}</code> (${escapeHtml(bgHex)})</td>
        <td><code>${escapeHtml(layer.radius)}</code></td>
        <td>z:${layer.z} · ${escapeHtml(layer.note)}</td>
      </tr>
    `;
  }).join('');
}

export function renderTypography(els, board) {
  els.typeLadderBody.innerHTML = board.typography.scales.map((row) => {
    const fg = resolveTier2Color(board, row.fgRef);
    const bg = resolveTier2Color(board, row.bgRef);
    const ratio = contrastRatio(fg, bg);
    const level = wcagLevel(ratio, row.sizePx, row.weight);
    const badge = level === 'fail' ? 'Low Contrast' : `${level} Pass`;
    const cls = level === 'fail' ? 'contrast-fail' : 'contrast-pass';
    const fontStyle = row.isMono ? board.typography.mono : board.typography.sans;

    return `
      <tr>
        <td><strong>${escapeHtml(row.role)}</strong></td>
        <td>
          <div style="background:${bg}; color:${fg}; padding:10px 14px; border-radius:6px; border:1px solid ${resolveTier2Color(board, 'border-subtle')}; font-family:${escapeHtml(fontStyle)}; font-size:${Math.min(row.sizePx, 32)}px; line-height:${row.lineHeight}; font-weight:${row.weight}; letter-spacing:${row.tracking};">
            ${escapeHtml(row.sample)}
          </div>
        </td>
        <td>
          <code>${row.sizePx}px / ${row.lineHeight} · w${row.weight} · ${escapeHtml(row.tracking)}</code>
        </td>
        <td class="contrast-cell ${cls}">
          ${ratio.toFixed(1)}:1 (${badge})
        </td>
      </tr>
    `;
  }).join('');
}

export function renderLayoutAndMotion(els, board) {
  const totalW = 460;
  const cols = board.layout.columns;
  let xCursor = 16;
  const usableW = totalW - 32 - (cols.length - 1) * 10;
  const rects = cols.map((col, idx) => {
    const w = Math.round((col.share / 100) * usableW);
    const x = xCursor;
    xCursor += w + 10;
    const fill = idx === 1 ? resolveTier2Color(board, 'accent-soft') : resolveTier2Color(board, 'bg-surface');
    const stroke = idx === 1 ? resolveTier2Color(board, 'accent-primary') : resolveTier2Color(board, 'border-subtle');
    const ink = resolveTier2Color(board, 'fg-primary');
    return `
      <g>
        <rect x="${x}" y="38" width="${w}" height="104" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
        <text x="${x + w / 2}" y="26" text-anchor="middle" fill="#4F5769" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600">${col.share}%</text>
        <text x="${x + w / 2}" y="86" text-anchor="middle" fill="${ink}" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600">${escapeHtml(col.label)}</text>
        <text x="${x + w / 2}" y="106" text-anchor="middle" fill="#4F5769" font-family="Plus Jakarta Sans, sans-serif" font-size="11">${escapeHtml(col.note)}</text>
      </g>
    `;
  }).join('');

  els.redlineWrap.innerHTML = `
    <svg viewBox="0 0 ${totalW} 164" role="img" aria-label="${escapeHtml(t('redline.aria'))}">
      <line x1="16" y1="14" x2="${totalW - 16}" y2="14" stroke="#94A3B8" stroke-dasharray="4 3" stroke-width="1"/>
      ${rects}
    </svg>
  `;
  els.layoutMetricsText.textContent = t('layout.metrics', { maxWidth: board.layout.maxWidth, gutter: board.layout.gutter, rhythm: board.layout.rhythmRatio });

  const [x1, y1, x2, y2] = board.tier1.motion.bezier;
  const pad = 28;
  const size = 140;
  const sx = (v) => pad + v * size;
  const sy = (v) => pad + (1 - v) * size;
  const accent = resolveTier2Color(board, 'accent-primary');

  els.bezierSvgWrap.innerHTML = `
    <svg viewBox="0 0 240 196" role="img" aria-label="${escapeHtml(t('bezier.aria', { points: [x1, y1, x2, y2].join(', ') }))}">
      <rect x="${pad}" y="${pad}" width="${size}" height="${size}" fill="#FFFFFF" stroke="#CFD5E2" stroke-width="1"/>
      <line x1="${pad}" y1="${pad + size}" x2="${pad + size}" y2="${pad}" stroke="#E2E6EE" stroke-dasharray="4 4"/>
      <line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(x1)}" y2="${sy(y1)}" stroke="#94A3B8" stroke-width="1.2"/>
      <line x1="${sx(1)}" y1="${sy(1)}" x2="${sx(x2)}" y2="${sy(y2)}" stroke="#94A3B8" stroke-width="1.2"/>
      <path d="M ${sx(0)} ${sy(0)} C ${sx(x1)} ${sy(y1)}, ${sx(x2)} ${sy(y2)}, ${sx(1)} ${sy(1)}" fill="none" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="${sx(x1)}" cy="${sy(y1)}" r="5" fill="#FFFFFF" stroke="${accent}" stroke-width="2"/>
      <circle cx="${sx(x2)}" cy="${sy(y2)}" r="5" fill="#FFFFFF" stroke="${accent}" stroke-width="2"/>
      <text x="180" y="54" fill="#111318" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600">${escapeHtml(board.tier1.motion.name)}</text>
      <text x="180" y="74" fill="#4F5769" font-family="JetBrains Mono, monospace" font-size="11">${board.tier1.motion.durationMs}ms</text>
      <text x="180" y="96" fill="#4F5769" font-family="JetBrains Mono, monospace" font-size="10">P1(${x1},${y1})</text>
      <text x="180" y="114" fill="#4F5769" font-family="JetBrains Mono, monospace" font-size="10">P2(${x2},${y2})</text>
    </svg>
  `;

  els.motionMetricsText.textContent = `cubic-bezier(${x1}, ${y1}, ${x2}, ${y2}) · ${board.tier1.motion.durationMs}ms`;
}

export function renderComponentSandbox(els, announce) {
  els.componentStage.innerHTML = `
    <div class="sandbox-grid">
      <div class="sandbox-panel" data-sb-part="components/controls">
        <div class="stage-title">${t('sandbox.controls.title')}</div>
        <div class="stage-sub">${t('sandbox.controls.sub')}</div>
        <div class="stage-btn-row">
          <button type="button" class="stage-btn-primary">${t('sandbox.primary')}</button>
          <button type="button" class="stage-btn-secondary">${t('sandbox.secondary')}</button>
        </div>
        <div class="field-group">
          <label for="sandbox-input" style="color: var(--stage-fg-muted); font-size: 13px; font-weight: 600;">${t('sandbox.input')}</label>
          <input id="sandbox-input" class="stage-input" type="text" value="tier3.button.primary.bg -> accent.primary">
        </div>
      </div>

      <div class="sandbox-panel" data-sb-part="components/application">
        <div class="stage-title">${t('sandbox.card.title')}</div>
        <div class="stage-sub">${t('sandbox.card.sub')}</div>
        <div class="stage-metric-bar">
          <div>
            <div class="stage-row-title">${t('sandbox.card.row')}</div>
            <div class="stage-sub">3 Tiers · 5 Elevation Levels · WCAG AA Verified</div>
          </div>
          <span class="stage-status" id="sandbox-approval-status">${t('sandbox.pending')}</span>
        </div>
        <div class="stage-btn-row">
          <button type="button" class="stage-btn-primary" id="sandbox-approve-btn">${t('sandbox.approve')}</button>
          <button type="button" class="stage-btn-secondary" id="sandbox-reset-btn">${t('sandbox.reset')}</button>
        </div>
      </div>
    </div>
  `;

  const statusEl = document.getElementById('sandbox-approval-status');
  document.getElementById('sandbox-approve-btn')?.addEventListener('click', () => {
    statusEl.textContent = t('sandbox.approved');
    announce(t('sandbox.announce'));
  });
  document.getElementById('sandbox-reset-btn')?.addEventListener('click', () => {
    statusEl.textContent = t('sandbox.pending');
  });
}
