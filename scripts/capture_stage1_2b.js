import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9227;
const OUTPUT_DIR = path.resolve('recordings/stage1_2b');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function captureSession(viewport, prefix) {
  console.log(`Starting capture for ${prefix} (${viewport.width}x${viewport.height})...`);
  const chrome = spawn(CHROME_PATH, [
    '--headless=new',
    `--remote-debugging-port=${PORT}`,
    `--window-size=${viewport.width},${viewport.height}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=/tmp/chrome-stage12b-${prefix}`
  ]);

  await sleep(1500);

  try {
    const listRes = await fetch(`http://127.0.0.1:${PORT}/json/list`);
    const pages = await listRes.json();
    let wsUrl = pages[0]?.webSocketDebuggerUrl;

    if (!wsUrl) {
      const putRes = await fetch(`http://127.0.0.1:${PORT}/json/new?http://localhost:5173/`, { method: 'PUT' });
      const target = await putRes.json();
      wsUrl = target.webSocketDebuggerUrl;
    }

    const ws = new WebSocket(wsUrl);
    let id = 1;
    const pending = new Map();

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && pending.has(msg.id)) {
        pending.get(msg.id)(msg.result);
        pending.delete(msg.id);
      }
    };

    await new Promise(r => ws.onopen = r);

    const send = (method, params = {}) => {
      return new Promise((resolve) => {
        const msgId = id++;
        pending.set(msgId, resolve);
        ws.send(JSON.stringify({ id: msgId, method, params }));
      });
    };

    await send('Page.enable');
    await send('Runtime.enable');
    if (viewport.mobile) {
      await send('Emulation.setDeviceMetricsOverride', {
        width: viewport.width,
        height: viewport.height,
        deviceScaleFactor: 2,
        mobile: true,
      });
    }

    await send('Page.navigate', { url: 'http://localhost:5173/' });
    await sleep(600);

    // Clear storage and start from fresh 0ms mark
    await send('Runtime.evaluate', {
      expression: 'sessionStorage.clear(); window.location.reload();'
    });

    // 1. Act 01: Opening darkness / void (t = 400ms)
    await sleep(400);
    const snap1 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(OUTPUT_DIR, `${prefix}_01_opening_darkness.png`), Buffer.from(snap1.data, 'base64'));
    console.log(`[${prefix}] Captured 01_opening_darkness.png`);

    // 2. Act 02: Full name reveal (t = 2000ms, sleep 1600ms)
    await sleep(1600);
    const snap2 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(OUTPUT_DIR, `${prefix}_02_name_reveal.png`), Buffer.from(snap2.data, 'base64'));
    console.log(`[${prefix}] Captured 02_name_reveal.png`);

    // 3. Act 03: Portrait emergence (t = 4400ms, sleep 2400ms)
    await sleep(2400);
    const snap3 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(OUTPUT_DIR, `${prefix}_03_portrait_emergence.png`), Buffer.from(snap3.data, 'base64'));
    console.log(`[${prefix}] Captured 03_portrait_emergence.png`);

    // 4. Act 04 / Live Hero: Final transition into live portfolio (t = 6800ms, sleep 2400ms)
    await sleep(2400);
    const snap4 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(OUTPUT_DIR, `${prefix}_04_live_hero.png`), Buffer.from(snap4.data, 'base64'));
    console.log(`[${prefix}] Captured 04_live_hero.png`);

    ws.close();
  } catch (err) {
    console.error(`Error capturing ${prefix}:`, err);
  } finally {
    chrome.kill();
  }
}

async function main() {
  await captureSession({ width: 1440, height: 900, mobile: false }, 'desktop');
  await sleep(1000);
  await captureSession({ width: 390, height: 844, mobile: true }, 'mobile');
  console.log('Stage 1.2b captures complete!');
}

main();

