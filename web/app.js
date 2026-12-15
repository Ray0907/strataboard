import { PRESETS } from './presets.js';
import { EXPORTERS, generateDesignMd, generateThreeTierCss, validateBoard } from './core.js';
import { applyStageVariables, escapeHtml, withViewTransition } from './dom-utils.js';
import { getLang, initLang, setLang, t } from './i18n.js';
import { extractBoardFromImageFile } from './image-sampler.js';
import { drawCascadeLines, getLinkedSets, renderOverview, renderTokenCascade, updateDiffTracker } from './render-cascade.js';
import { renderComponentSandbox, renderElevation, renderLayoutAndMotion, renderTypography } from './render-axes.js';

const STORAGE_KEY_REVIEWS = 'strataboard-reviews-v1';

const state = {
  presets: PRESETS.map((p) => structuredClone(p)),
  activeId: PRESETS[0].id,
  originals: new Map(PRESETS.map((p) => [p.id, structuredClone(p)])),
  selectedToken: null, // { tier: 1|2|3, id: string }
  elevationMode: 'exploded', // 'exploded' | 'plan'
  activeElevationIdx: 2,
  reviewMode: false,
  drawerOpen: false,
  motionPaused: false,
  exportTab: 'css',
  reviews: loadReviews()
};

const els = {
  masthead: document.getElementById('masthead'),
  presetSelect: document.getElementById('preset-select'),
  langSelect: document.getElementById('lang-select'),
  toggleReviewBtn: document.getElementById('toggle-review-btn'),
  reviewCountLabel: document.getElementById('review-count-label'),
  openMeasureBtn: document.getElementById('open-measure-btn'),
  openExportBtn: document.getElementById('open-export-btn'),
  quickCopyCssBtn: document.getElementById('quick-copy-css-btn'),
  quickCopyDesignBtn: document.getElementById('quick-copy-design-btn'),
  boardTitle: document.getElementById('board-title'),
  boardFeels: document.getElementById('board-feels'),
  overviewMetaLine: document.getElementById('overview-meta-line'),
  signatureStage: document.getElementById('signature-stage'),
  rulesList: document.getElementById('rules-list'),
  fontSwapsBody: document.getElementById('font-swaps-body'),
  avoidList: document.getElementById('avoid-list'),
  colorStrip: document.getElementById('color-strip'),
  cascadeShell: document.getElementById('cascade-shell'),
  cascadeSvg: document.getElementById('cascade-svg'),
  tier1List: document.getElementById('tier1-list'),
  tier2List: document.getElementById('tier2-list'),
  tier3List: document.getElementById('tier3-list'),
  lineageBar: document.getElementById('lineage-bar'),
  clearTraceBtn: document.getElementById('clear-trace-btn'),
  diffSummaryText: document.getElementById('diff-summary-text'),
  resetV1Btn: document.getElementById('reset-v1-btn'),
  tabExploded: document.getElementById('tab-exploded'),
  tabPlan: document.getElementById('tab-plan'),
  elevationVisual: document.getElementById('elevation-visual'),
  isoStack: document.getElementById('iso-stack'),
  elevationTableBody: document.getElementById('elevation-table-body'),
  typeLadderBody: document.getElementById('type-ladder-body'),
  redlineWrap: document.getElementById('redline-wrap'),
  layoutMetricsText: document.getElementById('layout-metrics-text'),
  bezierSvgWrap: document.getElementById('bezier-svg-wrap'),
  motionRunner: document.getElementById('motion-runner'),
  motionMetricsText: document.getElementById('motion-metrics-text'),
  toggleMotionBtn: document.getElementById('toggle-motion-btn'),
  componentStage: document.getElementById('component-stage'),
  reviewDrawer: document.getElementById('review-drawer'),
  closeDrawerBtn: document.getElementById('close-drawer-btn'),
  reviewForm: document.getElementById('review-form'),
  reviewAnchorSelect: document.getElementById('review-anchor-select'),
  reviewAuthorInput: document.getElementById('review-author-input'),
  reviewNoteInput: document.getElementById('review-note-input'),
  reviewList: document.getElementById('review-list'),
  exportReviewMdBtn: document.getElementById('export-review-md-btn'),
  clearReviewsBtn: document.getElementById('clear-reviews-btn'),
  exportDialog: document.getElementById('export-dialog'),
  exportCodePreview: document.getElementById('export-code-preview'),
  copyExportBtn: document.getElementById('copy-export-btn'),
  downloadExportBtn: document.getElementById('download-export-btn'),
  measureDialog: document.getElementById('measure-dialog'),
  importJsonFile: document.getElementById('import-json-file'),
  importJsonInput: document.getElementById('import-json-input'),
  importImageFile: document.getElementById('import-image-file'),
  importStatusMsg: document.getElementById('import-status-msg'),
  applyImportJsonBtn: document.getElementById('apply-import-json-btn'),
  liveToast: document.getElementById('live-toast'),
  strataNavList: document.getElementById('strata-nav-list')
};

function getActiveBoard() {
  return state.presets.find((p) => p.id === state.activeId) || state.presets[0];
}

function loadReviews() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY_REVIEWS) || '{}');
  } catch {
    return {};
  }
}

function saveReviews() {
  try {
    localStorage.setItem(STORAGE_KEY_REVIEWS, JSON.stringify(state.reviews));
  } catch {}
}

function announce(msg) {
  els.liveToast.textContent = '';
  requestAnimationFrame(() => {
    els.liveToast.textContent = msg;
  });
}

async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    announce(t('copied', { label }));
  } catch {
    announce(t('copy.failed'));
  }
}

function renderPresetOptions() {
  els.presetSelect.innerHTML = '';
  for (const p of state.presets) {
    const opt = document.createElement('option');
    opt.value = p.id;
    opt.textContent = `${p.name} (${p.category})`;
    opt.selected = p.id === state.activeId;
    els.presetSelect.appendChild(opt);
  }
}

function renderCascadeView(board) {
  renderTokenCascade(els, state, board, {
    onSelect: (tier, id) => {
      state.selectedToken = (state.selectedToken?.tier === tier && state.selectedToken?.id === id)
        ? null
        : { tier, id };
      renderCascadeView(getActiveBoard());
    },
    onTokenEdit: () => refreshAfterTokenEdit()
  });
}

function renderElevationView(board) {
  renderElevation(els, state, board, (idx) => {
    state.activeElevationIdx = idx;
    renderElevationView(getActiveBoard());
  });
}

function renderReviews() {
  const list = state.reviews[state.activeId] || [];
  const openCount = list.filter((c) => !c.resolved).length;
  els.reviewCountLabel.textContent = `(${openCount})`;

  if (list.length === 0) {
    els.reviewList.innerHTML = `<p class="section-desc">${escapeHtml(t('reviews.empty'))}</p>`;
    return;
  }

  els.reviewList.innerHTML = '';
  for (const item of list) {
    const card = document.createElement('article');
    card.className = `comment-item${item.resolved ? ' is-resolved' : ''}`;
    card.innerHTML = `
      <div class="comment-top">
        <button type="button" class="comment-anchor-btn" data-jump-part="${escapeHtml(item.part)}">#${escapeHtml(item.part)}</button>
        <span>${escapeHtml(item.author)} · ${escapeHtml(item.time)}</span>
      </div>
      <p>${escapeHtml(item.note)}</p>
      <div class="section-actions">
        <button type="button" class="btn" data-toggle-resolve="${item.id}">${t(item.resolved ? 'review.reopen' : 'review.resolve')}</button>
        <button type="button" class="btn" data-delete-comment="${item.id}">${t('review.delete')}</button>
      </div>
    `;
    card.querySelector('[data-jump-part]').addEventListener('click', () => jumpToPart(item.part));
    card.querySelector('[data-toggle-resolve]').addEventListener('click', () => {
      item.resolved = !item.resolved;
      saveReviews();
      renderReviews();
    });
    card.querySelector('[data-delete-comment]').addEventListener('click', () => {
      state.reviews[state.activeId] = list.filter((c) => c.id !== item.id);
      saveReviews();
      renderReviews();
    });
    els.reviewList.appendChild(card);
  }
}

function jumpToPart(part) {
  const target = document.querySelector(`[data-sb-part="${CSS.escape(part)}"]`);
  if (!target) return;
  target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  target.classList.add('is-highlighted');
  setTimeout(() => target.classList.remove('is-highlighted'), 1800);
}

function renderExportPreview() {
  els.exportCodePreview.textContent = EXPORTERS[state.exportTab].generate(getActiveBoard());
}

function adoptBoard(board) {
  const problems = validateBoard(board);
  if (problems.length) throw new Error(problems.slice(0, 3).join('; '));
  if (!board.id || state.presets.some((p) => p.id === board.id)) board.id = `imported-${Date.now()}`;
  state.presets.unshift(board);
  state.originals.set(board.id, structuredClone(board));
  state.activeId = board.id;
  state.selectedToken = null;
}

function renderAll() {
  const board = getActiveBoard();
  applyStageVariables(board);
  renderPresetOptions();
  renderOverview(els, board);
  renderCascadeView(board);
  updateDiffTracker(els, state, board);
  renderElevationView(board);
  renderTypography(els, board);
  renderLayoutAndMotion(els, board);
  renderComponentSandbox(els, announce);
  renderReviews();
  els.toggleMotionBtn.textContent = t(state.motionPaused ? 'motion.resume' : 'motion.pause');
}

// Shows a confirmation on a button, then returns it to its label in the current language.
function flash(btn, flashKey, labelKey) {
  btn.textContent = t(flashKey);
  setTimeout(() => { btn.textContent = t(labelKey); }, 1500);
}

function refreshAfterTokenEdit() {
  const board = getActiveBoard();
  applyStageVariables(board);
  renderCascadeView(board);
  updateDiffTracker(els, state, board);
  renderElevationView(board);
  renderTypography(els, board);
  renderLayoutAndMotion(els, board);
}

function bindEvents() {
  window.addEventListener('scroll', () => {
    els.masthead.classList.toggle('is-scrolled', window.scrollY > 8);
  }, { passive: true });

  window.addEventListener('resize', () => {
    const board = getActiveBoard();
    drawCascadeLines(els, board, getLinkedSets(board, state.selectedToken), Boolean(state.selectedToken));
  });

  els.langSelect.addEventListener('change', (e) => {
    setLang(e.target.value);
    renderAll();
  });

  els.presetSelect.addEventListener('change', (e) => {
    state.activeId = e.target.value;
    state.selectedToken = null;
    withViewTransition(() => renderAll());
  });

  els.clearTraceBtn.addEventListener('click', () => {
    state.selectedToken = null;
    renderCascadeView(getActiveBoard());
  });

  els.resetV1Btn.addEventListener('click', () => {
    const orig = state.originals.get(state.activeId);
    if (!orig) return;
    const idx = state.presets.findIndex((p) => p.id === state.activeId);
    if (idx >= 0) {
      state.presets[idx] = structuredClone(orig);
      state.selectedToken = null;
      withViewTransition(() => renderAll());
      announce(t('reset.done'));
    }
  });

  const setElevationMode = (mode) => {
    state.elevationMode = mode;
    els.tabExploded.setAttribute('aria-selected', String(mode === 'exploded'));
    els.tabPlan.setAttribute('aria-selected', String(mode === 'plan'));
    renderElevationView(getActiveBoard());
  };
  els.tabExploded.addEventListener('click', () => setElevationMode('exploded'));
  els.tabPlan.addEventListener('click', () => setElevationMode('plan'));

  els.toggleMotionBtn.addEventListener('click', () => {
    state.motionPaused = !state.motionPaused;
    document.body.classList.toggle('motion-paused', state.motionPaused);
    els.toggleMotionBtn.setAttribute('aria-pressed', String(state.motionPaused));
    els.toggleMotionBtn.textContent = t(state.motionPaused ? 'motion.resume' : 'motion.pause');
  });

  const setDrawer = (open) => {
    state.drawerOpen = open;
    state.reviewMode = open;
    document.body.classList.toggle('review-mode', open);
    els.reviewDrawer.classList.toggle('is-open', open);
    els.reviewDrawer.inert = !open;
    els.toggleReviewBtn.setAttribute('aria-pressed', String(open));
    els.toggleReviewBtn.classList.toggle('btn-active', open);
  };
  els.toggleReviewBtn.addEventListener('click', () => setDrawer(!state.drawerOpen));
  els.closeDrawerBtn.addEventListener('click', () => setDrawer(false));

  document.querySelectorAll('[data-pin-part]').forEach((btn) => {
    btn.addEventListener('click', () => {
      els.reviewAnchorSelect.value = btn.dataset.pinPart;
      setDrawer(true);
      els.reviewNoteInput.focus();
    });
  });

  els.reviewForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const part = els.reviewAnchorSelect.value;
    const author = els.reviewAuthorInput.value.trim() || 'Reviewer';
    const note = els.reviewNoteInput.value.trim();
    if (!note) return;
    if (!state.reviews[state.activeId]) state.reviews[state.activeId] = [];
    state.reviews[state.activeId].unshift({
      id: String(Date.now()),
      part,
      author,
      note,
      resolved: false,
      time: new Date().toLocaleTimeString(getLang(), { hour: '2-digit', minute: '2-digit' })
    });
    saveReviews();
    els.reviewNoteInput.value = '';
    renderReviews();
    announce(t('review.added'));
  });

  els.exportReviewMdBtn.addEventListener('click', () => {
    const board = getActiveBoard();
    const list = (state.reviews[state.activeId] || []).filter((c) => !c.resolved);
    const md = [
      `# Review Brief for v2 (${board.name})`,
      '',
      ...list.map((c) => `- [ ] \`${c.part}\` (${c.author}): ${c.note}`),
      list.length === 0 ? '- (No open review comments)' : ''
    ].join('\n');
    copyText(md, t('label.brief'));
    flash(els.exportReviewMdBtn, 'flash.md', 'review.copy');
  });

  els.clearReviewsBtn.addEventListener('click', () => {
    state.reviews[state.activeId] = [];
    saveReviews();
    renderReviews();
  });

  els.quickCopyCssBtn.addEventListener('click', () => {
    copyText(generateThreeTierCss(getActiveBoard()), t('label.css'));
    flash(els.quickCopyCssBtn, 'flash.css', 'copy.css');
  });

  els.quickCopyDesignBtn.addEventListener('click', () => {
    copyText(generateDesignMd(getActiveBoard()), 'Google DESIGN.md');
    flash(els.quickCopyDesignBtn, 'flash.design', 'copy.design');
  });

  els.openExportBtn.addEventListener('click', () => {
    renderExportPreview();
    els.exportDialog.showModal();
  });

  document.querySelectorAll('[data-export-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.exportTab = tab.dataset.exportTab;
      document.querySelectorAll('[data-export-tab]').forEach((t) => {
        t.setAttribute('aria-selected', String(t === tab));
      });
      renderExportPreview();
    });
  });

  els.copyExportBtn.addEventListener('click', () => {
    copyText(els.exportCodePreview.textContent, state.exportTab);
    flash(els.copyExportBtn, 'flash.copied', 'export.copy');
  });

  els.downloadExportBtn.addEventListener('click', () => {
    const board = getActiveBoard();
    const ext = EXPORTERS[state.exportTab].file;
    const blob = new Blob([els.exportCodePreview.textContent], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${board.id}-${ext}`;
    a.click();
    URL.revokeObjectURL(a.href);
  });

  els.openMeasureBtn.addEventListener('click', () => {
    els.importStatusMsg.textContent = '';
    els.measureDialog.showModal();
  });

  els.importJsonFile.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    els.importJsonInput.value = await file.text();
    els.importStatusMsg.textContent = t('import.fileLoaded', { name: file.name });
  });

  els.applyImportJsonBtn.addEventListener('click', () => {
    try {
      const parsed = JSON.parse(els.importJsonInput.value);
      adoptBoard(parsed);
      els.measureDialog.close();
      withViewTransition(() => renderAll());
      announce(t('import.done', { name: parsed.name }));
    } catch (err) {
      els.importStatusMsg.textContent = t('import.failed', { message: err.message });
    }
  });

  els.importImageFile.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      els.importStatusMsg.textContent = t('image.working');
      const board = await extractBoardFromImageFile(file, PRESETS[0]);
      adoptBoard(board);
      els.measureDialog.close();
      withViewTransition(() => renderAll());
      announce(t('image.done', { name: board.name }));
    } catch (err) {
      els.importStatusMsg.textContent = t('import.failed', { message: err.message });
    }
  });

  const navLinks = Array.from(els.strataNavList.querySelectorAll('.strata-link'));
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const observer = new IntersectionObserver((entries) => {
    const visible = entries.find((e) => e.isIntersecting);
    if (!visible) return;
    navLinks.forEach((a) => {
      a.setAttribute('aria-current', a.getAttribute('href') === `#${visible.target.id}` ? 'true' : 'false');
    });
  }, { rootMargin: '-20% 0px -65% 0px' });
  sections.forEach((s) => observer.observe(s));

  // Progressive fallback for <dialog closedby="any">
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e, dialog); });
      dialog.addEventListener('pointerup', (e) => { if (pressedOutside && outside(e, dialog)) dialog.close(); });
    }
  }
}

initLang();
els.langSelect.value = getLang();
bindEvents();
renderAll();

// `strataboard serve board.json` adds this tag; static hosts (GitHub Pages) have none and skip the fetch.
const servedBoardUrl = document.querySelector('meta[name="strataboard-board"]')?.content;
if (servedBoardUrl) {
  fetch(servedBoardUrl)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((board) => {
      adoptBoard(board);
      renderAll();
      announce(t('served.loaded', { name: board.name }));
    })
    .catch((err) => announce(t('served.failed', { url: servedBoardUrl, message: err.message })));
}
