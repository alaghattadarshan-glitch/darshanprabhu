import { spawn } from 'child_process';
import fs from 'fs';

const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
let portCounter = 9450;

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function testMobileViewport(w, h, label) {
  const port = portCounter++;
  console.log(`\n================ Testing ${label} (${w}x${h}) on port ${port} ================`);
  const chrome = spawn(CHROME_PATH, [
    '--headless=new',
    `--remote-debugging-port=${port}`,
    `--window-size=${w},${h}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=/tmp/chrome-test-mobile-${label}-${Date.now()}`,
  ]);

  await sleep(2000);

  let wsUrl = null;
  for (let attempt = 0; attempt < 30; attempt++) {
    try {
      const putRes = await fetch(`http://127.0.0.1:${port}/json/new?http://localhost:5173/`, {
        method: 'PUT',
      });
      const target = await putRes.json();
      if (target.webSocketDebuggerUrl) {
        wsUrl = target.webSocketDebuggerUrl;
        break;
      }
    } catch (e) {
      await sleep(250);
    }
  }

  console.log("Found wsUrl:", wsUrl);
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

  await new Promise((r) => (ws.onopen = r));

  const send = (method, params = {}) =>
    new Promise((resolve) => {
      const msgId = id++;
      pending.set(msgId, resolve);
      ws.send(JSON.stringify({ id: msgId, method, params }));
    });

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: w,
    height: h,
    deviceScaleFactor: 2,
    mobile: true,
  });

  await send('Page.navigate', { url: 'http://localhost:5173/' });
  await sleep(1200);

  // Capture Intro on mobile
  const introSnap = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`/tmp/mobile_${label}_intro.png`, Buffer.from(introSnap.data, 'base64'));
  console.log(`Saved /tmp/mobile_${label}_intro.png`);

  // Check intro elements bounds and overflow
  const introOverflow = await send('Runtime.evaluate', {
    expression: `(() => {
      const winW = window.innerWidth;
      const bad = [];
      document.querySelectorAll("*").forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.right > winW + 1 || r.left < -1) {
          bad.push({
            tag: el.tagName,
            cls: (el.className || '').slice(0, 50),
            left: Math.round(r.left),
            right: Math.round(r.right),
            w: Math.round(r.width),
            txt: (el.innerText || '').slice(0, 30)
          });
        }
      });
      return { winW, badCount: bad.length, bad: bad.slice(0, 10) };
    })()`,
    returnByValue: true,
  });
  console.log(`Intro Elements Overflow [${label}]:`, JSON.stringify(introOverflow.result.value, null, 2));

  // Skip intro
  const skipped = await send('Runtime.evaluate', {
    expression: `(() => {
      const btn = Array.from(document.querySelectorAll("button")).find(b => b.textContent?.includes("SKIP"));
      if (btn) { btn.click(); return true; }
      return false;
    })()`,
    returnByValue: true,
  });
  console.log('Skipped intro:', skipped?.result?.value);
  await sleep(1000);

  // Check main app layout overflow
  const mainOverflow = await send('Runtime.evaluate', {
    expression: `(() => {
      const docW = document.documentElement.scrollWidth;
      const winW = window.innerWidth;
      const bodyW = document.body.scrollWidth;
      const bad = [];
      document.querySelectorAll("section, header, footer, div, h1, h2, h3, p, nav, main").forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.right > winW + 1 || r.left < -1) {
          bad.push({
            tag: el.tagName,
            id: el.id,
            cls: (el.className || '').slice(0, 50),
            left: Math.round(r.left),
            right: Math.round(r.right),
            w: Math.round(r.width),
            txt: (el.innerText || '').replace(/\\n/g, ' ').slice(0, 30)
          });
        }
      });
      return {
        docW,
        winW,
        bodyW,
        hasHorizontalScroll: docW > winW,
        overflowCount: bad.length,
        topOverflow: bad.slice(0, 10)
      };
    })()`,
    returnByValue: true,
  });
  console.log(`Main Page Overflow [${label}]:`, JSON.stringify(mainOverflow.result.value, null, 2));

  // Take Hero screenshot
  const heroSnap = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`/tmp/mobile_${label}_hero.png`, Buffer.from(heroSnap.data, 'base64'));
  console.log(`Saved /tmp/mobile_${label}_hero.png`);

  // Test Mobile Navigation Menu toggle
  const toggleMenu = await send('Runtime.evaluate', {
    expression: `(() => {
      const btn = document.querySelector('button[aria-label="Toggle Navigation Menu"]');
      if (btn) { btn.click(); return true; }
      return false;
    })()`,
    returnByValue: true,
  });
  console.log('Opened mobile menu:', toggleMenu?.result?.value);
  await sleep(400);

  const menuSnap = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`/tmp/mobile_${label}_menu.png`, Buffer.from(menuSnap.data, 'base64'));
  console.log(`Saved /tmp/mobile_${label}_menu.png`);

  ws.close();
  chrome.kill();
}

async function run() {
  await testMobileViewport(390, 844, '390x844');
  await testMobileViewport(375, 667, '375x667');
}

run().catch(console.error);
