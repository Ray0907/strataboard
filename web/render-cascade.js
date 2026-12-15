// Overview, 3-Tier Token Cascade Explorer, SVG lineage paths, and v1/v2 Diff Tracker.

import { resolveTier1Color, resolveTier2Color } from './core.js';
import { escapeHtml, normalizeHex } from './dom-utils.js';
import { t } from './i18n.js';

export function renderOverview(els, board) {
  els.boardTitle.textContent = board.name;
  els.boardFeels.textContent = board.feels;

  els.overviewMetaLine.innerHTML = `
    <span>${t('meta.era')}: <strong>${escapeHtml(board.era)}</strong></span>
    <span>${t('meta.category')}: <strong>${escapeHtml(board.category)}</strong></span>
    <span>${t('meta.source')}: <strong>${escapeHtml(board.sourceMode)}</strong></span>
    <span>${t('meta.ratio')}: <strong>${escapeHtml(board.typography.ratio)}</strong></span>
  `;

  els.signatureStage.innerHTML = `
    <div class="stage-window">
      <div class="stage-topbar">
        <div>
          <div class="stage-title">${escapeHtml(board.signature.title)}</div>
          <div class="stage-sub">${escapeHtml(board.signature.subtitle)}</div>
        </div>
        <button type="button" class="stage-btn-primary" id="sig-cta-demo">${t('stage.cta')}</button>
      </div>
      <div class="stage-rows">
        ${board.signature.items.map((item) => `
          <div class="stage-row">
            <span class="stage-code">${escapeHtml(item.code)}</span>
            <span class="stage-row-title">${escapeHtml(item.title)}</span>
            <span class="stage-owner">${escapeHtml(item.owner)}</span>
            <span class="stage-status">${escapeHtml(item.status)}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  els.rulesList.innerHTML = board.rules.map((r) => `<li>${escapeHtml(r)}</li>`).join('');
  els.fontSwapsBody.innerHTML = board.fontSwaps.map((f) => `
    <tr>
      <td>${escapeHtml(f.source)}</td>
      <td><strong>${escapeHtml(f.swap)}</strong></td>
      <td>${escapeHtml(f.license)}</td>
    </tr>
  `).join('');
  els.avoidList.innerHTML = board.avoid.map((a) => `<li>${escapeHtml(a)}</li>`).join('');
}

export function getLinkedSets(board, selection) {
  const t1 = new Set();
  const t2 = new Set();
  const t3 = new Set();
  if (!selection) return { t1, t2, t3 };

  if (selection.tier === 1) {
    t1.add(selection.id);
    board.tier2.filter((s) => s.ref === selection.id).forEach((s) => {
      t2.add(s.id);
      board.tier3.filter((c) => c.ref === s.id).forEach((c) => t3.add(c.id));
    });
  } else if (selection.tier === 2) {
    const sem = board.tier2.find((s) => s.id === selection.id);
    if (sem) {
      t2.add(sem.id);
      t1.add(sem.ref);
      board.tier3.filter((c) => c.ref === sem.id).forEach((c) => t3.add(c.id));
    }
  } else if (selection.tier === 3) {
    const comp = board.tier3.find((c) => c.id === selection.id);
    if (comp) {
      t3.add(comp.id);
      t2.add(comp.ref);
      const sem = board.tier2.find((s) => s.id === comp.ref);
      if (sem) t1.add(sem.ref);
    }
  }
  return { t1, t2, t3 };
}

export function drawCascadeLines(els, board, linked, hasSelection) {
  const shellRect = els.cascadeShell.getBoundingClientRect();
  if (shellRect.width < 680) {
    els.cascadeSvg.innerHTML = '';
    return;
  }
  const getEl = (tier, id) => els.cascadeShell.querySelector(`.token-node[data-tier="${tier}"][data-token-id="${CSS.escape(id)}"]`);
  const paths = [];

  const connect = (fromEl, toEl, active) => {
    if (!fromEl || !toEl) return;
    const r1 = fromEl.getBoundingClientRect();
    const r2 = toEl.getBoundingClientRect();
    const x1 = r1.right - shellRect.left;
    const y1 = r1.top + r1.height / 2 - shellRect.top;
    const x2 = r2.left - shellRect.left;
    const y2 = r2.top + r2.height / 2 - shellRect.top;
    const cx = (x1 + x2) / 2;
    const stroke = active ? '#1D4ED8' : '#CBD5E1';
    const width = active ? 2.5 : 1.1;
    const opacity = active ? 1 : hasSelection ? 0.2 : 0.65;
    paths.push(`<path d="M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}" fill="none" stroke="${stroke}" stroke-width="${width}" opacity="${opacity}" />`);
  };

  for (const s of board.tier2) {
    const active = linked.t1.has(s.ref) && linked.t2.has(s.id);
    connect(getEl(1, s.ref), getEl(2, s.id), active);
  }
  for (const c of board.tier3) {
    const active = linked.t2.has(c.ref) && linked.t3.has(c.id);
    connect(getEl(2, c.ref), getEl(3, c.id), active);
  }

  els.cascadeSvg.setAttribute('viewBox', `0 0 ${shellRect.width} ${shellRect.height}`);
  els.cascadeSvg.innerHTML = paths.join('');
}

export function renderTokenCascade(els, state, board, { onSelect, onTokenEdit }) {
  els.colorStrip.innerHTML = board.tier1.colors.map((c) => `
    <div class="color-strip-seg" style="flex-grow: ${c.share}; background-color: ${c.value};" title="${escapeHtml(c.label)} ${c.value} (${c.share}%)"></div>
  `).join('');

  const linked = getLinkedSets(board, state.selectedToken);
  const hasSelection = Boolean(state.selectedToken);

  els.tier1List.innerHTML = '';
  for (const c of board.tier1.colors) {
    const isLinked = linked.t1.has(c.id);
    const wrap = document.createElement('div');
    wrap.className = `token-node${isLinked ? ' is-linked' : ''}${hasSelection && !isLinked ? ' is-dimmed' : ''}`;
    wrap.dataset.tier = '1';
    wrap.dataset.tokenId = c.id;
    wrap.setAttribute('role', 'button');
    wrap.tabIndex = 0;

    wrap.innerHTML = `
      <div class="token-node-left">
        <span class="swatch-dot" style="background-color: ${c.value};"></span>
        <span class="token-name-stack">
          <span class="token-code">--raw-${escapeHtml(c.id)}</span>
          <span class="token-sub">${escapeHtml(c.value)} · ${c.share}%</span>
        </span>
      </div>
      <label class="sr-only" for="pick-${c.id}">${escapeHtml(t('pick.label', { label: c.label }))}</label>
      <input id="pick-${c.id}" class="primitive-color-input" type="color" value="${normalizeHex(c.value)}">
    `;

    const colorInput = wrap.querySelector('input');
    colorInput.addEventListener('click', (e) => e.stopPropagation());
    colorInput.addEventListener('input', (e) => {
      c.value = e.target.value.toUpperCase();
      state.selectedToken = { tier: 1, id: c.id };
      onTokenEdit();
    });

    const selectHandler = () => onSelect(1, c.id);
    wrap.addEventListener('click', selectHandler);
    wrap.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectHandler();
      }
    });
    els.tier1List.appendChild(wrap);
  }

  els.tier2List.innerHTML = '';
  for (const s of board.tier2) {
    const resolved = resolveTier1Color(board, s.ref);
    const isLinked = linked.t2.has(s.id);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `token-node${isLinked ? ' is-linked' : ''}${hasSelection && !isLinked ? ' is-dimmed' : ''}`;
    btn.dataset.tier = '2';
    btn.dataset.tokenId = s.id;
    btn.innerHTML = `
      <div class="token-node-left">
        <span class="swatch-dot" style="background-color: ${resolved};"></span>
        <span class="token-name-stack">
          <span class="token-code">${escapeHtml(s.label)}</span>
          <span class="token-sub">-> --raw-${escapeHtml(s.ref)}</span>
        </span>
      </div>
    `;
    btn.addEventListener('click', () => onSelect(2, s.id));
    els.tier2List.appendChild(btn);
  }

  els.tier3List.innerHTML = '';
  for (const comp of board.tier3) {
    const resolved = resolveTier2Color(board, comp.ref);
    const isLinked = linked.t3.has(comp.id);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `token-node${isLinked ? ' is-linked' : ''}${hasSelection && !isLinked ? ' is-dimmed' : ''}`;
    btn.dataset.tier = '3';
    btn.dataset.tokenId = comp.id;
    btn.innerHTML = `
      <div class="token-node-left">
        <span class="swatch-dot" style="background-color: ${resolved};"></span>
        <span class="token-name-stack">
          <span class="token-code">${escapeHtml(comp.label)}</span>
          <span class="token-sub">-> ${escapeHtml(comp.ref)}</span>
        </span>
      </div>
    `;
    btn.addEventListener('click', () => onSelect(3, comp.id));
    els.tier3List.appendChild(btn);
  }

  if (!state.selectedToken) {
    els.lineageBar.innerHTML = `<span>${escapeHtml(t('lineage.hint'))}</span>`;
  } else {
    const t1Names = [...linked.t1].map((id) => `--raw-${id} (${resolveTier1Color(board, id)})`).join(', ') || 'none';
    const t2Names = [...linked.t2].join(', ') || 'none';
    const t3Names = [...linked.t3].join(', ') || 'none';
    els.lineageBar.innerHTML = `<span><strong>Lineage:</strong> ${escapeHtml(t1Names)} -> ${escapeHtml(t2Names)} -> ${escapeHtml(t3Names)}</span>`;
  }

  requestAnimationFrame(() => drawCascadeLines(els, board, linked, hasSelection));
}

export function updateDiffTracker(els, state, board) {
  const orig = state.originals.get(board.id);
  if (!orig) {
    els.diffSummaryText.textContent = t('diff.imported');
    els.resetV1Btn.hidden = true;
    return;
  }
  const diffs = [];
  board.tier1.colors.forEach((c, idx) => {
    const prev = orig.tier1.colors[idx];
    if (prev && prev.value.toUpperCase() !== c.value.toUpperCase()) {
      diffs.push(`--raw-${c.id}: ${prev.value} -> ${c.value}`);
    }
  });
  if (diffs.length === 0) {
    els.diffSummaryText.textContent = t('diff.same');
    els.resetV1Btn.hidden = true;
  } else {
    els.diffSummaryText.textContent = t('diff.changed', { count: diffs.length, list: diffs.join(' | ') });
    els.resetV1Btn.hidden = false;
  }
}
