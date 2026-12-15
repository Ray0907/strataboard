// Runs inside the workbench page (check.mjs serializes it into Runtime.evaluate), so it may use
// only page globals. Performs each user action and returns what the page showed.

export async function driveWorkbench({ accentRef, accentComp, imported }) {
  const $ = (sel) => document.querySelector(sel);
  const settle = (ms = 350) => new Promise((r) => setTimeout(r, ms));
  const swatch = (tier, id) => getComputedStyle($(`.token-node[data-tier="${tier}"][data-token-id="${id}"] .swatch-dot`)).backgroundColor;
  const out = {};

  $(`.token-node[data-tier="3"][data-token-id="${accentComp}"]`).click();
  await settle();
  out.lineage = $('#lineage-bar').textContent;
  out.linked = document.querySelectorAll('.token-node.is-linked').length;
  out.activePaths = document.querySelectorAll('#cascade-svg path[stroke="#1D4ED8"]').length;

  const pick = document.getElementById('pick-' + accentRef);
  pick.value = '#123456';
  pick.dispatchEvent(new Event('input', { bubbles: true }));
  out.stageAccent = document.documentElement.style.getPropertyValue('--stage-accent-primary');
  out.tier2Swatch = swatch(2, 'accent-primary');
  out.tier3Swatch = swatch(3, accentComp);
  out.diff = $('#diff-summary-text').textContent;
  out.resetHidden = $('#reset-v1-btn').hidden;

  $('#open-export-btn').click();
  out.exportOpen = $('#export-dialog').open;
  out.exports = {};
  for (const tab of document.querySelectorAll('[data-export-tab]')) {
    tab.click();
    out.exports[tab.dataset.exportTab] = $('#export-code-preview').textContent;
  }
  $('#export-dialog').close();

  $('#reset-v1-btn').click();
  await settle();
  out.diffAfterReset = $('#diff-summary-text').textContent;
  out.stageAccentAfterReset = document.documentElement.style.getPropertyValue('--stage-accent-primary');

  out.layers = document.querySelectorAll('.iso-layer').length;
  $('#tab-plan').click();
  out.planClass = $('#iso-stack').className;
  $('#tab-exploded').click();
  out.explodedClass = $('#iso-stack').className;

  let copied = '';
  navigator.clipboard.writeText = async (text) => { copied = text; };
  $('[data-pin-part="typography"]').click();
  out.drawerOpen = $('#review-drawer').classList.contains('is-open');
  $('#review-note-input').value = 'Raise the body contrast';
  $('#review-form').requestSubmit();
  out.stored = JSON.parse(localStorage.getItem('strataboard-reviews-v1'));
  out.reviewCount = $('#review-count-label').textContent;
  $('#export-review-md-btn').click();
  await settle(50);
  out.brief = copied;

  const broken = structuredClone(imported);
  broken.tier2[0].ref = 'nope';
  $('#import-json-input').value = JSON.stringify(broken);
  $('#apply-import-json-btn').click();
  out.importError = $('#import-status-msg').textContent;
  $('#import-json-input').value = JSON.stringify(imported);
  $('#apply-import-json-btn').click();
  await settle();
  out.titleAfterImport = $('#board-title').textContent;

  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 40;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, 40, 40);
  ctx.fillStyle = '#FF0000';
  ctx.fillRect(0, 0, 40, 10);
  const blob = await new Promise((r) => canvas.toBlob(r, 'image/png'));
  const files = new DataTransfer();
  files.items.add(new File([blob], 'swatch.png', { type: 'image/png' }));
  $('#import-image-file').files = files.files;
  $('#import-image-file').dispatchEvent(new Event('change', { bubbles: true }));
  await settle(600);
  out.titleAfterImage = $('#board-title').textContent;
  out.imageGround = document.documentElement.style.getPropertyValue('--stage-bg-canvas');
  out.imageAccent = document.documentElement.style.getPropertyValue('--stage-accent-primary');
  return out;
}

// What language the page is showing: any Chinese left in text or attributes, and two known strings.
export function probeLanguage() {
  const cjk = /[一-鿿]/;
  const text = document.body.textContent.replaceAll('繁體中文', '');
  const attrs = [...document.querySelectorAll('[aria-label], [placeholder], [title]')]
    .flatMap((el) => ['aria-label', 'placeholder', 'title'].map((a) => el.getAttribute(a) || ''));
  return {
    lang: document.documentElement.lang,
    title: document.title,
    cjkText: (text.match(/[^\n]{0,12}[一-鿿]+[^\n]{0,12}/) || [''])[0].trim(),
    cjkAttr: attrs.find((v) => cjk.test(v)) || '',
    exportBtn: document.getElementById('open-export-btn').textContent.trim(),
    diff: document.getElementById('diff-summary-text').textContent,
    overflowX: document.documentElement.scrollWidth - window.innerWidth
  };
}
