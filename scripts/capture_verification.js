import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9235;
const OUTPUT_DIR = path.resolve('verification');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// Copy side-by-side inspection into verification directory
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
    `--user-data-dir=/tmp/chrome-verification-${prefix}`,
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
    // PHASE 1: Capture Intro Portrait Act (Original Portrait)
    // ----------------------------------------------------
    await send('Page.navigate', { url: 'http://localhost:5173/' });
    await sleep(600);

    await send('Runtime.evaluate', {
      expression: 'sessionStorage.clear(); window.location.reload();',
    });

    // In 4-act timeline (~6.5s total):
    // Act 1 (Void): 0 - 800ms
    // Act 2 (Name): 800ms - 3400ms
    // Act 3 (Portrait): 3400ms - 5800ms
    // At t = 4400ms, capture portrait mid-reveal (sharp and centered)
    await sleep(4400);
    const snapIntro = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(
      path.join(OUTPUT_DIR, `${prefix}_01_intro_portrait.png`),
      Buffer.from(snapIntro.data, 'base64')
    );
    console.log(`[${prefix}] Captured 01_intro_portrait.png (Original portrait in intro)`);

    // Wait for transition into live hero (5800ms + 650ms transition + mount)
    await sleep(2600);

    // Wait until #about and #home are mounted
    for (let i = 0; i < 30; i++) {
      const check = await send('Runtime.evaluate', {
        expression: 'Boolean(document.querySelector("#home") && document.querySelector("#about"))',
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
    console.log(`[${prefix}] Captured 02_live_hero.png (Hero with original portrait & aurora)`);

    // Measure ScrollWidth vs InnerWidth
    const overflowCheck = await send('Runtime.evaluate', {
      expression: `({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        hasHorizontalOverflow: document.documentElement.scrollWidth > window.innerWidth
      })`,
      returnByValue: true,
    });
    console.log(`[${prefix}] Overflow check:`, JSON.stringify(overflowCheck.result.value));

    // ----------------------------------------------------
    // PHASE 3: About Section (3 scroll positions on desktop, clean view on mobile)
    // ----------------------------------------------------
    if (!viewport.mobile) {
      const aboutBox = await send('Runtime.evaluate', {
        expression: `(() => {
          const el = document.querySelector("#about");
          const r = el.getBoundingClientRect();
          const winH = window.innerHeight;
          const maxScroll = el.offsetHeight - winH;
          return { top: r.top + window.scrollY, maxScroll };
        })()`,
        returnByValue: true,
      });

      const aboutTop = aboutBox.result.value.top;
      const maxScroll = aboutBox.result.value.maxScroll;

      // Position 1: Start (10% scroll -> Outlined word "DARSHAN")
      await send('Runtime.evaluate', {
        expression: `window.scrollTo({ top: ${aboutTop + maxScroll * 0.10}, behavior: 'instant' });`,
      });
      await sleep(600);
      const snapAbout1 = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(
        path.join(OUTPUT_DIR, `${prefix}_03_about_start.png`),
        Buffer.from(snapAbout1.data, 'base64')
      );
      console.log(`[${prefix}] Captured 03_about_start.png (Outlined DARSHAN)`);

      // Position 2: Mid (45% scroll -> Cutout portrait rising with rim sweep)
      await send('Runtime.evaluate', {
        expression: `window.scrollTo({ top: ${aboutTop + maxScroll * 0.45}, behavior: 'instant' });`,
      });
      await sleep(600);
      const snapAbout2 = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(
        path.join(OUTPUT_DIR, `${prefix}_03_about_mid.png`),
        Buffer.from(snapAbout2.data, 'base64')
      );
      console.log(`[${prefix}] Captured 03_about_mid.png (Cutout rising with rim light)`);

      // Position 3: End (82% scroll -> Full narrative and spec cards revealed beside portrait)
      await send('Runtime.evaluate', {
        expression: `window.scrollTo({ top: ${aboutTop + maxScroll * 0.82}, behavior: 'instant' });`,
      });
      await sleep(600);
      const snapAbout3 = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(
        path.join(OUTPUT_DIR, `${prefix}_03_about_end.png`),
        Buffer.from(snapAbout3.data, 'base64')
      );
      console.log(`[${prefix}] Captured 03_about_end.png (Full narrative & specs)`);
    } else {
      await send('Runtime.evaluate', {
        expression: `document.querySelector("#about").scrollIntoView({ behavior: 'instant' });`,
      });
      await sleep(800);
      const snapAboutMob = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(
        path.join(OUTPUT_DIR, `${prefix}_03_about.png`),
        Buffer.from(snapAboutMob.data, 'base64')
      );
      console.log(`[${prefix}] Captured 03_about.png (Mobile About section)`);
    }

    // ----------------------------------------------------
    // PHASE 4: Skills Section (5 Cluster Cards, collapsed & expanded)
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
    console.log(`[${prefix}] Captured 04_skills_collapsed.png (5 cluster cards)`);

    // Expand the first cluster card (AI & ML)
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
    console.log(`[${prefix}] Captured 04_skills_expanded.png (AI & Machine Learning card expanded)`);

    // Save Network Request Log on desktop
    if (!viewport.mobile) {
      const netLogPath = path.join(OUTPUT_DIR, 'network_image_requests.json');
      fs.writeFileSync(netLogPath, JSON.stringify(networkRequests, null, 2));
      console.log(`[${prefix}] Saved network image requests log to ${netLogPath}`);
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
  console.log('\nAll Stage 1.2d verification screenshots captured successfully!');
}

main();

