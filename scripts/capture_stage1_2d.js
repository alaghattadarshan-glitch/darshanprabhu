import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9260;
const OUTPUT_DIR = path.resolve('verification');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// Ensure side-by-side face/hair 100% crop is in verification directory
if (fs.existsSync('recordings/portrait_inspection/about_side_by_side_100pct.png')) {
  fs.copyFileSync(
    'recordings/portrait_inspection/about_side_by_side_100pct.png',
    path.join(OUTPUT_DIR, 'about_cutout_side_by_side_100pct.png')
  );
}

async function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function runSession(viewport, prefix) {
  console.log(`\n======================================================`);
  console.log(`Starting capture for ${prefix} (${viewport.width}x${viewport.height})...`);
  console.log(`======================================================`);

  const chrome = spawn(CHROME_PATH, [
    '--headless=new',
    `--remote-debugging-port=${PORT}`,
    `--window-size=${viewport.width},${viewport.height}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=/tmp/chrome-stage12d-${prefix}`,
  ]);

  await sleep(1500);

  try {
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
    const networkRequests = [];

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && pending.has(msg.id)) {
        pending.get(msg.id)(msg.result);
        pending.delete(msg.id);
      }
      if (msg.method === 'Network.responseReceived') {
        const res = msg.params.response;
        if (res.url.includes('/assets/image/') || res.mimeType?.startsWith('image/')) {
          networkRequests.push({
            url: res.url,
            status: res.status,
            mimeType: res.mimeType,
            sizeBytes: res.encodedDataLength,
          });
        }
      }
    };

    await new Promise((r) => (ws.onopen = r));

    const send = (method, params = {}) => {
      return new Promise((resolve) => {
        const msgId = id++;
        pending.set(msgId, resolve);
        ws.send(JSON.stringify({ id: msgId, method, params }));
      });
    };

    await send('Page.enable');
    await send('Runtime.enable');
    await send('Network.enable');

    if (viewport.mobile) {
      await send('Emulation.setDeviceMetricsOverride', {
        width: viewport.width,
        height: viewport.height,
        deviceScaleFactor: 2,
        mobile: true,
      });
    }

    // ----------------------------------------------------
    // PHASE 1: Capture Intro Portrait Act (Original Portrait, 4-act timeline, NO PORTFOLIO)
    // ----------------------------------------------------
    await send('Page.navigate', { url: 'http://localhost:5173/' });
    await sleep(600);

    await send('Runtime.evaluate', {
      expression: 'sessionStorage.clear(); window.location.reload();',
    });

    // Act 3 (Portrait) triggers at 3400ms. We wait 4400ms to capture mid-emergence
    await sleep(4400);
    const snapIntro = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(
      path.join(OUTPUT_DIR, `${prefix}_01_intro_portrait.png`),
      Buffer.from(snapIntro.data, 'base64')
    );
    console.log(`[${prefix}] Captured 01_intro_portrait.png`);

    // Wait for transition into live portfolio (5800ms + 650ms transition + mount)
    await sleep(2600);

    // Wait until #about is mounted in DOM
    for (let i = 0; i < 30; i++) {
      const check = await send('Runtime.evaluate', {
        expression: 'Boolean(document.querySelector("#about"))',
        returnByValue: true,
      });
      if (check?.result?.value) break;
      await sleep(200);
    }

    // ----------------------------------------------------
    // PHASE 2: Live Hero (Original portrait, aurora background, no orb)
    // ----------------------------------------------------
    await send('Runtime.evaluate', { expression: 'window.scrollTo(0, 0);' });
    await sleep(400);
    const snapHero = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(
      path.join(OUTPUT_DIR, `${prefix}_02_live_hero.png`),
      Buffer.from(snapHero.data, 'base64')
    );
    console.log(`[${prefix}] Captured 02_live_hero.png`);

    // Verify document.documentElement.scrollWidth vs innerWidth
    const overflowMetrics = await send('Runtime.evaluate', {
      expression: `({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        noHorizontalOverflow: document.documentElement.scrollWidth <= window.innerWidth
      })`,
      returnByValue: true,
    });
    console.log(`[${prefix}] Horizontal Scroll Check:`, JSON.stringify(overflowMetrics.result.value));

    // ----------------------------------------------------
    // PHASE 3: About Section at 3 scroll positions (start, mid, end)
    // ----------------------------------------------------
    if (!viewport.mobile) {
      const metrics = await send('Runtime.evaluate', {
        expression: `(() => {
          const el = document.querySelector("#about");
          const r = el.getBoundingClientRect();
          const winH = window.innerHeight;
          return { top: r.top + window.scrollY, height: el.offsetHeight, winH };
        })()`,
        returnByValue: true,
      });

      const { top: aboutTop, height: aboutHeight, winH } = metrics.result.value;

      const scrollPositions = [
        { label: 'start', top: Math.max(0, aboutTop - 40) },
        { label: 'mid', top: Math.max(0, aboutTop + (aboutHeight - winH) / 2) },
        { label: 'end', top: Math.max(0, aboutTop + aboutHeight - winH + 40) },
      ];

      for (const pos of scrollPositions) {
        await send('Runtime.evaluate', {
          expression: `window.scrollTo({ top: ${Math.round(pos.top)}, behavior: 'instant' });`,
        });
        await sleep(600);

        // Get computed styles of the portrait at this position
        const computed = await send('Runtime.evaluate', {
          expression: `(() => {
            const img = document.querySelector("#about img");
            const wrapper = img ? img.closest("div.relative") : null;
            if (!wrapper) return null;
            const cs = window.getComputedStyle(wrapper);
            return {
              opacity: cs.opacity,
              filter: cs.filter,
              transform: cs.transform
            };
          })()`,
          returnByValue: true,
        });

        console.log(`[desktop] About position ${pos.label} computed:`, JSON.stringify(computed?.result?.value));

        const snap = await send('Page.captureScreenshot', { format: 'png' });
        fs.writeFileSync(
          path.join(OUTPUT_DIR, `desktop_03_about_${pos.label}.png`),
          Buffer.from(snap.data, 'base64')
        );
        console.log(`[desktop] Captured desktop_03_about_${pos.label}.png`);
      }
    } else {
      // Mobile 3 scroll positions: start, mid, end
      const metrics = await send('Runtime.evaluate', {
        expression: `(() => {
          const el = document.querySelector("#about");
          const r = el.getBoundingClientRect();
          const winH = window.innerHeight;
          return { top: r.top + window.scrollY, height: el.offsetHeight, winH };
        })()`,
        returnByValue: true,
      });

      const { top: aboutTop, height: aboutHeight, winH } = metrics.result.value;

      const scrollPositions = [
        { label: 'start', top: Math.max(0, aboutTop - 20) },
        { label: 'mid', top: Math.max(0, aboutTop + (aboutHeight - winH) / 2) },
        { label: 'end', top: Math.max(0, aboutTop + aboutHeight - winH + 20) },
      ];

      for (const pos of scrollPositions) {
        await send('Runtime.evaluate', {
          expression: `window.scrollTo({ top: ${Math.round(pos.top)}, behavior: 'instant' });`,
        });
        await sleep(600);
        const snap = await send('Page.captureScreenshot', { format: 'png' });
        fs.writeFileSync(
          path.join(OUTPUT_DIR, `mobile_03_about_${pos.label}.png`),
          Buffer.from(snap.data, 'base64')
        );
        console.log(`[mobile] Captured mobile_03_about_${pos.label}.png`);
      }

      const snapAboutMob = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(
        path.join(OUTPUT_DIR, `mobile_03_about_inview.png`),
        Buffer.from(snapAboutMob.data, 'base64')
      );
    }

    // ----------------------------------------------------
    // PHASE 4: Skills Section (Collapsed & Expanded)
    // ----------------------------------------------------
    await send('Runtime.evaluate', {
      expression: `document.querySelector("#skills").scrollIntoView({ behavior: 'instant' });`,
    });
    await sleep(600);
    const snapSkills = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(
      path.join(OUTPUT_DIR, `${prefix}_04_skills_collapsed.png`),
      Buffer.from(snapSkills.data, 'base64')
    );
    console.log(`[${prefix}] Captured 04_skills_collapsed.png`);

    // Expand first card
    await send('Runtime.evaluate', {
      expression: `(() => {
        const card = document.querySelector("#skills [role='button']");
        if (card) card.click();
      })()`,
    });
    await sleep(600);
    const snapSkillsExp = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(
      path.join(OUTPUT_DIR, `${prefix}_04_skills_expanded.png`),
      Buffer.from(snapSkillsExp.data, 'base64')
    );
    console.log(`[${prefix}] Captured 04_skills_expanded.png`);

    // Save Network Request Log on desktop
    if (!viewport.mobile) {
      const netLogPath = path.join(OUTPUT_DIR, 'network_image_requests.json');
      fs.writeFileSync(netLogPath, JSON.stringify(networkRequests, null, 2));
      console.log(`[desktop] Saved network image requests log to ${netLogPath}`);
    }

    ws.close();
  } catch (err) {
    console.error(`Error in session ${prefix}:`, err);
  } finally {
    chrome.kill();
  }
}

async function main() {
  await runSession({ width: 1440, height: 900, mobile: false }, 'desktop');
  await sleep(1000);
  await runSession({ width: 390, height: 844, mobile: true }, 'mobile');
  console.log('\nAll Stage 1.2d verification captures complete!');
}

main();

