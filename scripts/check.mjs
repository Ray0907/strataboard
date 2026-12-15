#!/usr/bin/env node
// Repo check: preset schema + WCAG AA, CLI smoke tests, and a real-Chrome pass over the workbench.
// Usage: node scripts/check.mjs [--no-browser]
// Leaves .strataboard-check/report.json (and the measured board) as the run's artifact.

import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { navigate, withChromePage } from '../bin/strataboard.mjs';
import { EXPORTERS, auditContrast, validateBoard } from '../web/core.js';
import { PRESETS } from '../web/presets.js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CLI = join(ROOT, 'bin/strataboard.mjs');
const OUT = join(ROOT, '.strataboard-check');
const useBrowser = !process.argv.includes('--no-browser');
const report = { startedAt: new Date().toISOString(), steps: [] };
mkdirSync(OUT, { recursive: true });

const cli = (...args) => spawnSync(process.execPath, [CLI, ...args], { encoding: 'utf8', cwd: OUT });

async function step(name, fn) {
  try {
    const detail = await fn();
    report.steps.push({ name, ok: true, ...(detail ? { detail } : {}) });
    console.log(`ok    ${name}`);
  } catch (err) {
    report.steps.push({ name, ok: false, error: err.message });
    console.log(`FAIL  ${name}\n      ${err.message.replaceAll('\n', '\n      ')}`);
  }
}

function startServer(args) {
  return new Promise((ok, fail) => {
    const child = spawn(process.execPath, [CLI, 'serve', ...args, '--port', '0'], { stdio: ['ignore', 'pipe', 'pipe'] });
    let err = '';
    child.stderr.on('data', (d) => { err += d; });
    child.stdout.on('data', (d) => {
      const url = String(d).match(/http:\/\/127\.0\.0\.1:\d+\//)?.[0];
      if (url) ok({ url, stop: () => child.kill() });
    });
    child.on('exit', (code) => fail(new Error(`serve exited with ${code}: ${err}`)));
  });
}

/* ---------- 1. Presets ---------- */
await step('presets: unique ids, schema valid, 3-tier references resolve', () => {
  assert.equal(new Set(PRESETS.map((p) => p.id)).size, PRESETS.length, 'preset ids must be unique');
  for (const p of PRESETS) {
    assert.deepEqual(validateBoard(p), [], `${p.id} failed validation`);
    const shares = p.tier1.colors.reduce((sum, c) => sum + c.share, 0);
    assert.equal(shares, 100, `${p.id} color shares sum to ${shares}, expected 100`);
  }
  return { presets: PRESETS.map((p) => p.id) };
});

await step('presets: every rendered text pairing meets WCAG AA', () => {
  const failures = [];
  const lowest = {};
  for (const p of PRESETS) {
    const audit = auditContrast(p);
    lowest[p.id] = Number(Math.min(...audit.map((a) => a.ratio)).toFixed(2));
    for (const a of audit) {
      if (a.level === 'fail') failures.push(`${p.id}: ${a.label} (${a.fgRef} on ${a.bgRef}) is ${a.ratio.toFixed(2)}:1`);
    }
  }
  assert.deepEqual(failures, []);
  return { lowestRatio: lowest };
});

await step('validateBoard rejects broken references and unsafe values', () => {
  const broken = structuredClone(PRESETS[0]);
  broken.tier2[0].ref = 'nope';
  broken.tier3[0].ref = 'nope';
  broken.tier1.colors[1].value = 'red;"><script>';
  broken.typography.scales[0].tracking = '0em;"><img>';
  const errors = validateBoard(broken).join('\n');
  for (const needle of ['missing primitive "nope"', 'missing semantic token "nope"', 'tier1.colors[1].value', 'tracking']) {
    assert.ok(errors.includes(needle), `expected an error mentioning ${needle}`);
  }
});

/* ---------- 2. CLI: help and export ---------- */
const boardPath = join(OUT, 'preset-board.json');
// A renamed copy, so the workbench steps can tell the served board from the built-in default preset.
const FIXTURE = { ...structuredClone(PRESETS[0]), id: 'check-fixture', name: 'Check Fixture Board' };
writeFileSync(boardPath, JSON.stringify(FIXTURE, null, 2));

await step('cli: --help lists every subcommand; bad usage exits 2', () => {
  const help = cli('--help');
  assert.equal(help.status, 0);
  for (const word of ['measure <url>', 'serve [board.json]', 'export <board.json>', '--format css|designmd|dtcg']) {
    assert.ok(help.stdout.includes(word), `help is missing "${word}"`);
  }
  assert.equal(cli('frobnicate').status, 2);
  assert.equal(cli('export', boardPath, '--format', 'pdf').status, 2);
  assert.equal(cli('measure', 'not a url').status, 2);
});

await step('cli: export css, designmd and dtcg for every preset', () => {
  for (const p of PRESETS) {
    const path = join(OUT, `${p.id}.json`);
    writeFileSync(path, JSON.stringify(p));
    const css = cli('export', path, '--format', 'css');
    assert.equal(css.status, 0, css.stderr);
    assert.ok(css.stdout.startsWith('@layer tokens {'));
    for (const t of p.tier3) assert.ok(css.stdout.includes(`--comp-${t.id}: var(--sem-${t.ref});`));

    const md = cli('export', path, '--format', 'designmd');
    assert.equal(md.status, 0, md.stderr);
    assert.match(md.stdout, /^---\nversion: alpha\n/);
    assert.ok(md.stdout.includes('## Overview'));

    const dtcg = cli('export', path, '--format', 'dtcg');
    assert.equal(dtcg.status, 0, dtcg.stderr);
    const tokens = JSON.parse(dtcg.stdout);
    assert.equal(tokens.semantic.color['bg-canvas'].$value, `{primitive.color.${p.tier2.find((s) => s.id === 'bg-canvas').ref}}`);
    assert.equal(Object.keys(tokens.component.color).length, p.tier3.length);
  }
});

await step('cli: export --out writes the file; invalid board exits 1', () => {
  const out = join(OUT, 'tokens.css');
  const res = cli('export', boardPath, '--format', 'css', '--out', out);
  assert.equal(res.status, 0, res.stderr);
  assert.equal(res.stdout, '');
  assert.equal(readFileSync(out, 'utf8'), EXPORTERS.css.generate(FIXTURE));

  const bad = join(OUT, 'bad-board.json');
  writeFileSync(bad, JSON.stringify({ name: 'x', tier1: {} }));
  assert.equal(cli('export', bad, '--format', 'css').status, 1);
  assert.equal(cli('serve', bad).status, 1);
});

/* ---------- 3. CLI: serve ---------- */
await step('cli: serve without a board is a plain static host', async () => {
  const server = await startServer([]);
  try {
    const html = await (await fetch(server.url)).text();
    assert.ok(html.includes('<title>Strataboard'));
    assert.ok(!html.includes('strataboard-board'), 'no board meta tag without a board file');
    assert.equal((await fetch(server.url + '__strataboard/board.json')).status, 404);
    for (const file of ['styles.css', 'app.js', 'core.js', 'presets.js']) {
      assert.equal((await fetch(server.url + file)).status, 200, file);
    }
    for (const escape of ['..%2fpackage.json', '%2e%2e/%2e%2e/package.json', '..%2f..%2f..%2fetc/passwd']) {
      assert.equal((await fetch(server.url + escape)).status, 404, `traversal ${escape}`);
    }
    assert.equal((await fetch(server.url, { method: 'POST' })).status, 405);
  } finally {
    server.stop();
  }
});

const measuredPath = join(OUT, 'measured-board.json');
const served = await startServer([boardPath]).catch((err) => ({ error: err }));

await step('cli: serve board.json exposes /__strataboard/board.json and tags the page', async () => {
  if (served.error) throw served.error;
  const html = await (await fetch(served.url)).text();
  assert.ok(html.includes('<meta name="strataboard-board" content="/__strataboard/board.json">'));
  const board = await (await fetch(served.url + '__strataboard/board.json')).json();
  assert.deepEqual(board, FIXTURE);
});

/* ---------- 4. Real Chrome: measure + workbench ---------- */
if (useBrowser && !served.error) {
  await step('cli: measure reads the served workbench through headless Chrome', () => {
    const res = cli('measure', served.url, measuredPath);
    assert.equal(res.status, 0, res.stderr);
    const board = JSON.parse(readFileSync(measuredPath, 'utf8'));
    assert.deepEqual(validateBoard(board), []);
    assert.ok(board.rawDigest.rootVarCount > 0, 'expected :root custom properties from inside @layer');
    assert.equal(board.sourceUrl, served.url);
    return { rootVarCount: board.rawDigest.rootVarCount, ground: board.tier1.colors[0].value };
  });

  await step('cli: the measured board exports and is served back', async () => {
    assert.equal(cli('export', measuredPath, '--format', 'designmd').status, 0);
    const again = await startServer([measuredPath]);
    try {
      assert.equal((await (await fetch(again.url + '__strataboard/board.json')).json()).category, 'Chrome CDP Measurement');
    } finally {
      again.stop();
    }
  });

  for (const view of [
    { name: 'desktop 1440x900', width: 1440, height: 900, mobile: false },
    { name: 'mobile 390x844', width: 390, height: 844, mobile: true }
  ]) {
    await step(`workbench @ ${view.name}: board auto-loads, no console errors, no horizontal overflow`, async () => {
      const problems = [];
      const onEvent = ({ method, params }) => {
        if (method === 'Runtime.exceptionThrown') problems.push(params.exceptionDetails.exception?.description || params.exceptionDetails.text);
        if (method === 'Runtime.consoleAPICalled' && params.type === 'error') problems.push(params.args.map((a) => a.value ?? a.description).join(' '));
        if (method === 'Log.entryAdded' && params.entry.level === 'error') problems.push(`${params.entry.text} ${params.entry.url ?? ''}`);
      };
      const page = await withChromePage(async (send, waitFor) => {
        await send('Log.enable');
        await send('Emulation.setDeviceMetricsOverride', { width: view.width, height: view.height, deviceScaleFactor: 2, mobile: view.mobile });
        await navigate(send, waitFor, served.url);
        const res = await send('Runtime.evaluate', {
          returnByValue: true,
          expression: `({
            title: document.getElementById('board-title').textContent,
            active: document.getElementById('preset-select').selectedOptions[0]?.textContent,
            options: document.getElementById('preset-select').options.length,
            overflowX: document.documentElement.scrollWidth - window.innerWidth,
            innerWidth: window.innerWidth,
            sbParts: document.querySelectorAll('[data-sb-part]').length,
            tbParts: document.querySelectorAll('[data-tb-part]').length,
            tokenNodes: document.querySelectorAll('.token-node').length,
            typeRows: document.querySelectorAll('#type-ladder-body tr').length,
            lowContrast: document.querySelectorAll('.contrast-fail').length
          })`
        });
        return res.result.value;
      }, { onEvent });

      assert.deepEqual(problems, [], 'console errors');
      assert.equal(page.innerWidth, view.width);
      assert.ok(page.overflowX <= 0, `horizontal overflow of ${page.overflowX}px`);
      assert.equal(page.title, FIXTURE.name, 'served board should be the active board');
      assert.equal(page.options, PRESETS.length + 1, 'served board is added on top of the presets');
      assert.ok(page.sbParts >= 12, `only ${page.sbParts} data-sb-part anchors`);
      assert.equal(page.tbParts, 0);
      assert.equal(page.tokenNodes, PRESETS[0].tier1.colors.length + PRESETS[0].tier2.length + PRESETS[0].tier3.length);
      assert.equal(page.typeRows, PRESETS[0].typography.scales.length);
      assert.equal(page.lowContrast, 0);
      return page;
    });
  }
} else if (!useBrowser) {
  report.steps.push({ name: 'browser steps (measure, workbench)', ok: true, skipped: '--no-browser' });
  console.log('skip  browser steps (--no-browser)');
}

served.stop?.();

const failed = report.steps.filter((s) => !s.ok);
report.ok = failed.length === 0;
writeFileSync(join(OUT, 'report.json'), JSON.stringify(report, null, 2) + '\n');
console.log(`\n${report.steps.length - failed.length}/${report.steps.length} steps passed. Report: ${join(OUT, 'report.json')}`);
process.exit(report.ok ? 0 : 1);
