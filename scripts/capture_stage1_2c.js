import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9230;
const OUTPUT_DIR = path.resolve('recordings/stage1_2c');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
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
    `--user-data-dir=/tmp/chrome-stage12c-${prefix}`,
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
        if (res.url.includes('/assets/image/') || res.mimeType.startsWith('image/')) {
          networkRequests.push({
            url: res.url,
            status: res.status,
            mimeType: res.mimeType,
            encodedDataLength: res.encodedDataLength,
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

    await send('Page.navigate', { url: 'http://localhost:5173/' });
    await sleep(600);

    // ----------------------------------------------------
    // PHASE 1: Capture Intro Act 4 (Original Portrait)
    // ----------------------------------------------------
    await send('Runtime.evaluate', {
      expression: 'sessionStorage.clear(); window.location.reload();',
    });

    // Act 4 triggers at 4900ms. We wait 5900ms to capture mid-emergence
    await sleep(5900);
    const snapAct4 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(
      path.join(OUTPUT_DIR, `${prefix}_01_intro_act4.png`),
      Buffer.from(snapAct4.data, 'base64')
    );
    console.log(`[${prefix}] Captured 01_intro_act4.png (Original portrait in intro)`);

    // Wait for transition into live portfolio (at ~7200ms + exit animation)
    await sleep(3500);

    // Wait until #about is mounted in DOM
    for (let i = 0; i < 30; i++) {
      const check = await send('Runtime.evaluate', {
        expression: 'Boolean(document.querySelector("#about"))',
        returnByValue: true,
      });
      if (check?.result?.value) break;
      await sleep(300);
    }

    // ----------------------------------------------------
    // PHASE 2: Live Hero (Original portrait, aurora background, no orb)
    // ----------------------------------------------------
    const snapHero = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(
      path.join(OUTPUT_DIR, `${prefix}_02_live_hero.png`),
      Buffer.from(snapHero.data, 'base64')
    );
    console.log(`[${prefix}] Captured 02_live_hero.png (Hero with original portrait & aurora)`);

    // ----------------------------------------------------
    // PHASE 3: About Section at Three Scroll Positions
    // ----------------------------------------------------
    if (!viewport.mobile) {
      // Get bounding client rect of #about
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

      // Position 1: 15% scroll -> Outlined word "DARSHAN"
      await send('Runtime.evaluate', {
        expression: `window.scrollTo({ top: ${aboutTop + maxScroll * 0.12}, behavior: 'instant' });`,
      });
      await sleep(700);
      const snapAbout1 = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(
        path.join(OUTPUT_DIR, `${prefix}_03_about_pos1_outline.png`),
        Buffer.from(snapAbout1.data, 'base64')
      );
      console.log(`[${prefix}] Captured 03_about_pos1_outline.png (About pos 1: Outlined word)`);

      // Position 2: 50% scroll -> Cutout portrait rising with cyan rim sweep
      await send('Runtime.evaluate', {
        expression: `window.scrollTo({ top: ${aboutTop + maxScroll * 0.50}, behavior: 'instant' });`,
      });
      await sleep(700);
      const snapAbout2 = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(
        path.join(OUTPUT_DIR, `${prefix}_03_about_pos2_cutout.png`),
        Buffer.from(snapAbout2.data, 'base64')
      );
      console.log(`[${prefix}] Captured 03_about_pos2_cutout.png (About pos 2: Cutout rising with rim light)`);

      // Position 3: 88% scroll -> Full narrative and spec cards revealed beside portrait
      await send('Runtime.evaluate', {
        expression: `window.scrollTo({ top: ${aboutTop + maxScroll * 0.88}, behavior: 'instant' });`,
      });
      await sleep(700);
      const snapAbout3 = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(
        path.join(OUTPUT_DIR, `${prefix}_03_about_pos3_narrative.png`),
        Buffer.from(snapAbout3.data, 'base64')
      );
      console.log(`[${prefix}] Captured 03_about_pos3_narrative.png (About pos 3: Full narrative & specs)`);
    } else {
      // Mobile: Scroll to #about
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
    // PHASE 4: New Skills Section (Cluster Cards)
    // ----------------------------------------------------
    await send('Runtime.evaluate', {
      expression: `document.querySelector("#skills").scrollIntoView({ behavior: 'instant' });`,
    });
    await sleep(600);
    const snapSkills = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(
      path.join(OUTPUT_DIR, `${prefix}_04_skills_section.png`),
      Buffer.from(snapSkills.data, 'base64')
    );
    console.log(`[${prefix}] Captured 04_skills_section.png (New cluster cards)`);

    // Expand the first card (AI & ML) on desktop
    if (!viewport.mobile) {
      await send('Runtime.evaluate', {
        expression: `(() => {
          const cards = document.querySelectorAll("#skills [role='button']");
          if (cards[0]) cards[0].click();
        })()`,
      });
      await sleep(600);
      const snapSkillsExpanded = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(
        path.join(OUTPUT_DIR, `${prefix}_04_skills_expanded.png`),
        Buffer.from(snapSkillsExpanded.data, 'base64')
      );
      console.log(`[${prefix}] Captured 04_skills_expanded.png (Interactive card expansion)`);
    }

    // Write Network Log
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
  console.log('\nAll Stage 1.2c verification captures successfully finished!');
}

main();

