#!/usr/bin/env node
// Strataboard CLI: measure a live page, serve the workbench, export a board. Zero dependencies.

import { readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { EXPORTERS, auditContrast, validateBoard } from '../web/core.js';
import { findChrome, navigate, withChromePage } from './chrome.mjs';
import { buildBoard, measureBoard, measureUrl } from './measure.mjs';

export { buildBoard, findChrome, navigate, withChromePage };

const WEB_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../web');
const BOARD_ROUTE = '/__strataboard/board.json';

const HELP = `strataboard: local-first hierarchical design language workbench

Usage:
  strataboard <url> [--out DESIGN.md]
      Measure the page and write its DESIGN.md in one step. The colors, radii, font and
      type sizes are measured; the rest starts as defaults. Use measure, then serve, to refine.

  strataboard measure <url> [output.json]
      Measure a live page with local headless Chrome (CDP): computed styles of the
      rendered DOM plus :root custom properties, including those inside @layer.
      Writes a 3-tier board JSON (default: measured-board.json).

  strataboard serve [board.json] [--port 8791]
      Serve the workbench at http://127.0.0.1:<port>/. With a board file, the
      workbench loads it on open from ${BOARD_ROUTE}.

  strataboard export <board.json> --format css|designmd|dtcg [--out <file>]
      Print a board as 3-tier @layer CSS, Google DESIGN.md, or W3C DTCG JSON.
      Warns on stderr for each text pairing below WCAG AA.

  strataboard --help

Environment:
  CHROME_PATH               Chromium-family binary to use for measure.
  STRATABOARD_CHROME_FLAGS  Extra space-separated Chrome flags (e.g. --no-sandbox in CI).
`;

class UsageError extends Error {}

function parseUrl(target) {
  let url;
  try {
    url = new URL(target);
  } catch {
    throw new UsageError(`Not a valid URL: ${target}`);
  }
  if (!['http:', 'https:', 'file:'].includes(url.protocol)) throw new UsageError(`Unsupported URL scheme: ${url.protocol}`);
  return url;
}

async function measure(positionals) {
  const [target, outPath = 'measured-board.json'] = positionals;
  if (!target) throw new UsageError('measure needs a URL: strataboard measure <url> [output.json]');
  await measureUrl(parseUrl(target), outPath);
}

function warnLowContrast(board) {
  for (const p of auditContrast(board)) {
    if (p.level === 'fail') console.error(`Warning: ${p.label} (${p.fgRef} on ${p.bgRef}) is ${p.ratio.toFixed(2)}:1, below WCAG AA.`);
  }
}

async function designMdFromUrl(target, { out = 'DESIGN.md' }) {
  const board = await measureBoard(parseUrl(target));
  warnLowContrast(board);
  writeFileSync(out, EXPORTERS.designmd.generate(board), 'utf8');
  console.error(`Wrote ${out}`);
}

function loadBoard(path) {
  let board;
  try {
    board = JSON.parse(readFileSync(path, 'utf8'));
  } catch (err) {
    throw new Error(`Could not read board ${path}: ${err.message}`);
  }
  const problems = validateBoard(board);
  if (problems.length) throw new Error(`${path} is not a valid board:\n  ${problems.join('\n  ')}`);
  return board;
}

function exportBoard(positionals, { format, out }) {
  const [path] = positionals;
  if (!path) throw new UsageError('export needs a board: strataboard export <board.json> --format css|designmd|dtcg');
  const exporter = Object.hasOwn(EXPORTERS, format ?? '') ? EXPORTERS[format] : null;
  if (!exporter) throw new UsageError(`--format must be one of: ${Object.keys(EXPORTERS).join(', ')}`);
  const board = loadBoard(path);
  warnLowContrast(board);
  const text = exporter.generate(board);
  if (out) {
    writeFileSync(out, text, 'utf8');
    console.error(`Wrote ${out}`);
  } else {
    process.stdout.write(text);
  }
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2'
};

function serve(positionals, { port = '8791' }) {
  const [boardPath] = positionals;
  if (boardPath) loadBoard(boardPath); // fail before listening, not on first request
  const portNum = Number(port);
  if (!Number.isInteger(portNum) || portNum < 0 || portNum > 65535) throw new UsageError(`Invalid --port: ${port}`);

  const server = createServer((req, res) => {
    const end = (status, type, body) => {
      res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' });
      res.end(req.method === 'HEAD' ? undefined : body);
    };
    if (req.method !== 'GET' && req.method !== 'HEAD') return end(405, 'text/plain', 'Method not allowed');

    let pathname;
    try {
      pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    } catch {
      return end(400, 'text/plain', 'Bad request');
    }

    try {
      if (pathname === BOARD_ROUTE) {
        if (!boardPath) return end(404, 'text/plain', 'No board file was given to serve');
        return end(200, MIME['.json'], readFileSync(boardPath)); // re-read so edits show on reload
      }
      const file = resolve(WEB_ROOT, '.' + (pathname.endsWith('/') ? pathname + 'index.html' : pathname));
      if (!file.startsWith(WEB_ROOT + sep) || !Object.hasOwn(MIME, extname(file))) return end(404, 'text/plain', 'Not found');
      let body = readFileSync(file);
      if (boardPath && file === join(WEB_ROOT, 'index.html')) {
        // The workbench fetches a board only when this tag is present, so static hosts never see a 404.
        body = body.toString('utf8').replace('</head>', `  <meta name="strataboard-board" content="${BOARD_ROUTE}">\n</head>`);
      }
      end(200, MIME[extname(file)], body);
    } catch (err) {
      end(err.code === 'ENOENT' || err.code === 'EISDIR' ? 404 : 500, 'text/plain', err.code === 'ENOENT' || err.code === 'EISDIR' ? 'Not found' : 'Server error');
    }
  });

  server.on('error', (err) => {
    console.error(err.code === 'EADDRINUSE' ? `Port ${portNum} is in use. Pick another with --port.` : err.message);
    process.exit(1);
  });
  // Loopback only: the workbench and board are for the local machine.
  server.listen(portNum, '127.0.0.1', () => {
    console.log(`Strataboard workbench: http://127.0.0.1:${server.address().port}/`);
    if (boardPath) console.log(`Board: ${resolve(boardPath)} (served at ${BOARD_ROUTE})`);
  });
}

async function main(argv) {
  const { values, positionals } = parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      help: { type: 'boolean', short: 'h' },
      port: { type: 'string' },
      format: { type: 'string' },
      out: { type: 'string' }
    }
  });
  const [command, ...rest] = positionals;
  if (values.help || command === 'help') return process.stdout.write(HELP);
  if (command === 'measure') return measure(rest);
  if (command === 'serve') return serve(rest, values);
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(command ?? '')) return designMdFromUrl(command, values);
  if (command === 'export') return exportBoard(rest, values);
  throw new UsageError(command ? `Unknown command: ${command}` : 'Missing command.');
}

// Run only as the entry script (npx and npm link reach this file through a symlink), not when imported.
if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).catch((err) => {
    const usage = err instanceof UsageError || err.code?.startsWith?.('ERR_PARSE_ARGS');
    console.error(usage ? `${err.message}\n\nRun "strataboard --help" for usage.` : `strataboard: ${err.message}`);
    process.exit(usage ? 2 : 1);
  });
}
