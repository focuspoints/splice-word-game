// Regenerates screenshots/ from the real game: for each entry in shots.json it opens
// game/index.html?shot=... in headless Chrome at 1280x800, waits for window.__shotReady and saves a
// JPEG. Needs `node serve.ts` running on port 8080 and Chrome at /usr/bin/google-chrome (or $CHROME).
// Node 22+, standard library only: it talks to Chrome over the DevTools protocol with WebSocket.
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const shots: { name: string; query: string }[] = JSON.parse(readFileSync(join(here, 'shots.json'), 'utf8'));
const base = process.env.SHOT_BASE ?? 'http://127.0.0.1:8080/';
const width = 1280;
const height = 800;
const quality = 88;
const port = 9222 + Math.floor(Math.random() * 500);
const profile = mkdtempSync(join(tmpdir(), 'splice-shots-'));
const sleep = (ms: number) => new Promise((done) => setTimeout(done, ms));

const chrome = spawn(process.env.CHROME ?? '/usr/bin/google-chrome', [
  '--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${port}`,
  `--window-size=${width},${height}`, `--user-data-dir=${profile}`, 'about:blank',
], { stdio: 'ignore' });

try {
  let pageUrl = '';
  for (let i = 0; i < 50 && pageUrl === ''; i += 1) {
    try {
      const targets: { type: string; webSocketDebuggerUrl: string }[] = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
      pageUrl = targets.find((t) => t.type === 'page')?.webSocketDebuggerUrl ?? '';
    } catch {
      // Chrome is still starting.
    }
    if (pageUrl === '') await sleep(200);
  }
  if (pageUrl === '') throw new Error('Chrome did not open a page to drive');

  const socket = new WebSocket(pageUrl);
  await new Promise((done) => socket.addEventListener('open', done, { once: true }));
  let nextId = 0;
  const waiting = new Map<number, (result: any) => void>();
  socket.addEventListener('message', (event) => {
    const message = JSON.parse(String(event.data));
    waiting.get(message.id)?.(message.result);
    waiting.delete(message.id);
  });
  const send = (method: string, params: object = {}) => new Promise<any>((done) => {
    nextId += 1;
    waiting.set(nextId, done);
    socket.send(JSON.stringify({ id: nextId, method, params }));
  });

  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  for (const shot of shots) {
    await send('Page.navigate', { url: `${base}${shot.query}` });
    let ready = false;
    for (let i = 0; i < 100 && !ready; i += 1) {
      await sleep(100);
      ready = (await send('Runtime.evaluate', { expression: 'window.__shotReady === true', returnByValue: true }))?.result?.value === true;
    }
    if (!ready) throw new Error(`${shot.query} never set window.__shotReady`);
    await sleep(200);
    const { data } = await send('Page.captureScreenshot', { format: 'jpeg', quality });
    const bytes = Buffer.from(data, 'base64');
    writeFileSync(join(here, 'screenshots', shot.name), bytes);
    console.log(`screenshots/${shot.name}  ${width}x${height}  ${bytes.length} bytes`);
  }
  socket.close();
} finally {
  chrome.kill();
  await sleep(300);
  rmSync(profile, { recursive: true, force: true });
}
