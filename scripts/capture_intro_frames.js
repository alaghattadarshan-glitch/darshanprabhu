import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9222;
const OUTPUT_DIR = path.resolve('recordings/intro_revision');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function main() {
  console.log('Spawning headless Chrome...');
  const chrome = spawn(CHROME_PATH, [
    '--headless=new',
    `--remote-debugging-port=${PORT}`,
    '--window-size=1440,900',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--user-data-dir=/tmp/chrome-intro-test'
  ]);

  // Wait for Chrome to listen
  await sleep(1500);

  try {
    const listRes = await fetch(`http://127.0.0.1:${PORT}/json/list`);
    const pages = await listRes.json();
    let wsUrl = pages[0]?.webSocketDebuggerUrl;

    if (!wsUrl) {
      // Create new target
      const putRes = await fetch(`http://127.0.0.1:${PORT}/json/new?http://localhost:5173/`, { method: 'PUT' });
      const target = await putRes.json();
      wsUrl = target.webSocketDebuggerUrl;
    }

    console.log('Connected to page WS:', wsUrl);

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

    await new Promise((resolve) => {
      ws.onopen = resolve;
    });

    const send = (method, params = {}) => {
      return new Promise((resolve) => {
        const msgId = id++;
        pending.set(msgId, resolve);
        ws.send(JSON.stringify({ id: msgId, method, params }));
      });
    };

    await send('Page.enable');
    await send('Runtime.enable');

    // Clear session storage before loading
    await send('Page.navigate', { url: 'http://localhost:5173/' });

    console.log('Waiting for initial page load...');
    await sleep(600);

    // Evaluate script to ensure intro triggers cleanly
    await send('Runtime.evaluate', {
      expression: `
        sessionStorage.clear();
        window.location.reload();
      `
    });

    console.log('Reloaded with cleared storage. Starting capture timeline...');

    // Phase 1: Name Reveal (at ~1.4s)
    await sleep(1400);
    const snap1 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(OUTPUT_DIR, '01_name_reveal.png'), Buffer.from(snap1.data, 'base64'));
    console.log('Captured 01_name_reveal.png');

    // Phase 2: PORTFOLIO Title (at ~3.4s total, so sleep 2000ms)
    await sleep(2000);
    const snap2 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(OUTPUT_DIR, '02_portfolio_title.png'), Buffer.from(snap2.data, 'base64'));
    console.log('Captured 02_portfolio_title.png');

    // Phase 3: Portrait Emergence (at ~5.3s total, so sleep 1900ms)
    await sleep(1900);
    const snap3 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(OUTPUT_DIR, '03_portrait_emergence.png'), Buffer.from(snap3.data, 'base64'));
    console.log('Captured 03_portrait_emergence.png');

    // Phase 4: Seamless transition to Live Hero (at ~7.5s total, so sleep 2200ms)
    await sleep(2200);
    const snap4 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(OUTPUT_DIR, '04_live_hero_reveal.png'), Buffer.from(snap4.data, 'base64'));
    console.log('Captured 04_live_hero_reveal.png');

    // Test Skip Intro interaction:
    console.log('Testing Skip button interaction...');
    await send('Runtime.evaluate', {
      expression: `
        sessionStorage.clear();
        window.location.reload();
      `
    });
    await sleep(800);
    // Click skip button
    await send('Runtime.evaluate', {
      expression: `
        const btn = document.querySelector('button[title*="Skip Intro"]');
        if (btn) btn.click();
      `
    });
    await sleep(600);
    const snapSkip = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(OUTPUT_DIR, '05_skipped_to_hero.png'), Buffer.from(snapSkip.data, 'base64'));
    console.log('Captured 05_skipped_to_hero.png');

    ws.close();
    console.log('Capture complete!');
  } catch (err) {
    console.error('Error during capture:', err);
  } finally {
    chrome.kill();
  }
}

main();
