import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9255;
const OUTPUT_DIR = path.resolve('verification');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitForChrome(port, maxRetries = 20) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (res.ok) return true;
    } catch (e) {
      // wait and retry
    }
    await sleep(500);
  }
  throw new Error(`Chrome failed to start on port ${port}`);
}

async function captureViewport(viewport, label) {
  console.log(`\nCapturing for ${label} (${viewport.width}x${viewport.height})...`);
  const chrome = spawn(CHROME_PATH, [
    '--headless=new',
    `--remote-debugging-port=${PORT}`,
    `--window-size=${viewport.width},${viewport.height}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=/tmp/chrome-verify-${label}-${Date.now()}`,
  ]);

  try {
    await waitForChrome(PORT);

    const listRes = await fetch(`http://127.0.0.1:${PORT}/json/list`);
    const pages = await listRes.json();
    let wsUrl = pages[0]?.webSocketDebuggerUrl;

    if (!wsUrl) {
      const putRes = await fetch(`http://127.0.0.1:${PORT}/json/new?http://localhost:5173/`, {
        method: 'PUT',
      });
      const target = await putRes.json();
      wsUrl = target.webSocketDebuggerUrl;
    }

    const ws = new WebSocket(wsUrl);
    let id = 1;
    const pending = new Map();

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && pending.has(msg.id)) {
        const { resolve, reject } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) reject(msg.error);
        else resolve(msg.result);
      }
    };

    await new Promise((resolve) => (ws.onopen = resolve));

    function send(method, params = {}) {
      return new Promise((resolve, reject) => {
        const msgId = id++;
        pending.set(msgId, { resolve, reject });
        ws.send(JSON.stringify({ id: msgId, method, params }));
      });
    }

    await send('Page.enable');
    await send('DOM.enable');
    await send('Emulation.setDeviceMetricsOverride', {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 2,
      mobile: viewport.isMobile || false,
    });

    // Skip intro so main portfolio content mounts immediately
    await send('Page.addScriptToEvaluateOnNewDocument', {
      source: `sessionStorage.setItem('portfolio_intro_seen', 'true');`,
    });

    await send('Page.navigate', { url: 'http://localhost:5173/' });
    await sleep(2500);

    // Check horizontal scroll
    const scrollEval = await send('Runtime.evaluate', {
      expression: `JSON.stringify({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        hasOverflow: document.documentElement.scrollWidth > window.innerWidth
      })`,
    });
    console.log(`${label} scroll check:`, scrollEval.result.value);

    const sections = ['#home', '#about', '#expertise', '#skills', '#projects', '#journey', '#contact'];

    for (const sec of sections) {
      const secName = sec.replace('#', '');
      await send('Runtime.evaluate', {
        expression: `
          const el = document.querySelector('${sec}');
          if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
        `,
      });
      await sleep(600);

      const shot = await send('Page.captureScreenshot', { format: 'png' });
      const filename = path.join(OUTPUT_DIR, `${label}_${secName}.png`);
      fs.writeFileSync(filename, Buffer.from(shot.data, 'base64'));
      console.log(`Saved screenshot: ${filename}`);
    }

    ws.close();
  } finally {
    chrome.kill();
    await sleep(500);
  }
}

async function main() {
  await captureViewport({ width: 1440, height: 900, isMobile: false }, 'desktop');
  await captureViewport({ width: 390, height: 844, isMobile: true }, 'mobile');
  console.log('\nAll captures completed successfully!');
}

main().catch(console.error);
