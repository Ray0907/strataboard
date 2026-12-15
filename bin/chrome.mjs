// Headless Chrome transport over the DevTools debugging pipe. Zero dependencies.

import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { join } from 'node:path';

export function findChrome() {
  const home = homedir();
  const win = [process.env.PROGRAMFILES, process.env['PROGRAMFILES(X86)'], process.env.LOCALAPPDATA].filter(Boolean);
  const cached = (dir, match, tail) => {
    try {
      return readdirSync(dir).filter((d) => match.test(d)).sort().reverse().map((d) => join(dir, d, ...tail));
    } catch {
      return [];
    }
  };
  const candidates = [
    process.env.CHROME_PATH,
    ...['Google Chrome', 'Chromium', 'Microsoft Edge', 'Brave Browser', 'Google Chrome Canary'].flatMap((n) => [
      `/Applications/${n}.app/Contents/MacOS/${n}`,
      `${home}/Applications/${n}.app/Contents/MacOS/${n}`
    ]),
    ...['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'microsoft-edge', 'brave-browser'].flatMap((n) => [
      `/usr/bin/${n}`,
      `/snap/bin/${n}`,
      `/usr/local/bin/${n}`
    ]),
    ...win.flatMap((d) => [
      join(d, 'Google/Chrome/Application/chrome.exe'),
      join(d, 'Microsoft/Edge/Application/msedge.exe'),
      join(d, 'BraveSoftware/Brave-Browser/Application/brave.exe')
    ]),
    ...cached(join(home, 'Library/Caches/ms-playwright'), /^chromium-\d/, ['chrome-mac/Chromium.app/Contents/MacOS/Chromium']),
    ...cached(join(home, 'Library/Caches/ms-playwright'), /^chromium-\d/, ['chrome-mac-arm64/Chromium.app/Contents/MacOS/Chromium']),
    ...cached(join(home, '.cache/ms-playwright'), /^chromium-\d/, ['chrome-linux/chrome'])
  ];
  return candidates.find((p) => p && existsSync(p)) ?? null;
}

// Runs fn(send, waitFor) against a fresh page in a throwaway profile.
// onEvent, when given, receives every CDP event ({ method, params }).
export async function withChromePage(fn, { onEvent } = {}) {
  const chrome = findChrome();
  if (!chrome) throw new Error('No Chromium binary found. Install Chrome, Edge or Brave, or set CHROME_PATH.');
  const profile = mkdtempSync(join(tmpdir(), 'strataboard-'));
  const extraFlags = (process.env.STRATABOARD_CHROME_FLAGS || '').split(/\s+/).filter(Boolean);
  const browser = spawn(
    chrome,
    [
      '--headless=new',
      '--use-mock-keychain',
      '--password-store=basic',
      `--user-data-dir=${profile}`,
      '--remote-debugging-pipe',
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-extensions',
      '--disable-sync',
      '--hide-scrollbars',
      '--mute-audio',
      ...extraFlags,
      'about:blank'
    ],
    { stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'] }
  );

  const input = browser.stdio[3];
  const output = browser.stdio[4];
  const pending = new Map();
  const waiters = new Map();
  let seq = 0;
  let chunks = [];

  const exited = new Promise((_, fail) => {
    browser.once('error', fail);
    browser.once('exit', (code) => fail(new Error(`Chrome exited early (code ${code}). In CI, try STRATABOARD_CHROME_FLAGS=--no-sandbox.`)));
  });
  exited.catch(() => {});
  input.on('error', () => {});

  output.on('data', (chunk) => {
    let start = 0;
    for (let idx = chunk.indexOf(0); idx >= 0; idx = chunk.indexOf(0, start)) {
      chunks.push(chunk.subarray(start, idx));
      const msg = JSON.parse(Buffer.concat(chunks).toString('utf8'));
      chunks = [];
      start = idx + 1;
      if (msg.method) {
        onEvent?.(msg);
        const list = waiters.get(msg.method);
        if (list) {
          waiters.delete(msg.method);
          list.forEach((done) => done(msg.params));
        }
      }
      if (msg.id !== undefined && pending.has(msg.id)) {
        const { ok, fail } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) fail(new Error(msg.error.message));
        else ok(msg.result ?? {});
      }
    }
    chunks.push(chunk.subarray(start));
  });

  const raw = (method, params = {}, sessionId) =>
    Promise.race([
      exited,
      new Promise((ok, fail) => {
        pending.set(++seq, { ok, fail });
        input.write(JSON.stringify({ id: seq, method, params, sessionId }) + '\0');
      })
    ]);

  try {
    const { targetId } = await raw('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await raw('Target.attachToTarget', { targetId, flatten: true });
    const send = (method, params = {}) => raw(method, params, sessionId);
    const waitFor = (method) => new Promise((done) => waiters.set(method, [...(waiters.get(method) ?? []), done]));
    await send('Page.enable');
    await send('Runtime.enable');
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 2, mobile: false });
    return await fn(send, waitFor);
  } finally {
    browser.removeAllListeners('exit');
    browser.kill();
    await new Promise((r) => setTimeout(r, 250));
    try {
      rmSync(profile, { recursive: true, force: true });
    } catch {}
  }
}

// Navigates and settles: load event (or 15s cap) plus a short pause for fonts and first paint.
export async function navigate(send, waitFor, url) {
  const loaded = waitFor('Page.loadEventFired');
  const { errorText } = await send('Page.navigate', { url });
  if (errorText) throw new Error(`Could not load ${url}: ${errorText}`);
  let timer;
  await Promise.race([loaded, new Promise((r) => { timer = setTimeout(r, 15000); })]);
  clearTimeout(timer);
  await new Promise((r) => setTimeout(r, 800));
}
