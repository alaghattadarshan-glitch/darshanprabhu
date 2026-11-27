import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9480;
const OUTPUT_DIR = '/tmp/mobile_inspection';

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function inspectFullMobile() {
  const chrome = spawn(CHROME_PATH, [
    '--headless=new',
    `--remote-debugging-port=${PORT}`,
    '--window-size=390,844',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=/tmp/chrome-mobile-inspect-${Date.now()}`,
  ]);

  await sleep(2000);

  let wsUrl = null;
  for (let attempt = 0; attempt < 30; attempt++) {
    try {
      const putRes = await fetch(`http://127.0.0.1:${PORT}/json/new?http://localhost:5173/`, {
        method: 'PUT',
      });
      const target = await putRes.json();
      if (target.webSocketDebuggerUrl) {
        wsUrl = target.webSocketDebuggerUrl;
        break;
      }
    } catch {
      await sleep(250);
    }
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
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true,
  });

  await send('Page.navigate', { url: 'http://localhost:5173/' });
  await sleep(1500);

  // Capture Intro Act 2 (Name)
  const snapIntro2 = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(OUTPUT_DIR, '01_intro_mobile.png'), Buffer.from(snapIntro2.data, 'base64'));

  // Skip intro
  await send('Runtime.evaluate', {
    expression: `(() => {
      const btn = Array.from(document.querySelectorAll("button")).find(b => b.textContent?.includes("SKIP"));
      if (btn) btn.click();
    })()`,
  });
  await sleep(1200);

  // Capture Hero
  const snapHero = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(OUTPUT_DIR, '02_hero_mobile.png'), Buffer.from(snapHero.data, 'base64'));

  // Scroll to About
  await send('Runtime.evaluate', {
    expression: `document.querySelector("#about").scrollIntoView({ behavior: 'instant' });`,
  });
  await sleep(600);
  const snapAbout = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(OUTPUT_DIR, '03_about_mobile.png'), Buffer.from(snapAbout.data, 'base64'));

  // Scroll to Skills
  await send('Runtime.evaluate', {
    expression: `document.querySelector("#skills").scrollIntoView({ behavior: 'instant' });`,
  });
  await sleep(600);
  const snapSkills = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(OUTPUT_DIR, '04_skills_mobile.png'), Buffer.from(snapSkills.data, 'base64'));

  // Scroll to Projects
  await send('Runtime.evaluate', {
    expression: `document.querySelector("#projects").scrollIntoView({ behavior: 'instant' });`,
  });
  await sleep(600);
  const snapProjects = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(OUTPUT_DIR, '05_projects_mobile.png'), Buffer.from(snapProjects.data, 'base64'));

  // Scroll to Journey / Education
  await send('Runtime.evaluate', {
    expression: `document.querySelector("#journey").scrollIntoView({ behavior: 'instant' });`,
  });
  await sleep(600);
  const snapJourney = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(OUTPUT_DIR, '06_journey_mobile.png'), Buffer.from(snapJourney.data, 'base64'));

  // Scroll to Contact
  await send('Runtime.evaluate', {
    expression: `document.querySelector("#contact").scrollIntoView({ behavior: 'instant' });`,
  });
  await sleep(600);
  const snapContact = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(OUTPUT_DIR, '07_contact_mobile.png'), Buffer.from(snapContact.data, 'base64'));

  // Scroll to Footer
  await send('Runtime.evaluate', {
    expression: `document.querySelector("footer").scrollIntoView({ behavior: 'instant' });`,
  });
  await sleep(600);
  const snapFooter = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(OUTPUT_DIR, '08_footer_mobile.png'), Buffer.from(snapFooter.data, 'base64'));

  // Open Project Modal
  await send('Runtime.evaluate', {
    expression: `(() => {
      const card = document.querySelector("#projects button, #projects [role='button'], #projects a");
      const btn = Array.from(document.querySelectorAll("button")).find(b => b.textContent?.includes("ARCHITECTURE") || b.textContent?.includes("INSPECT") || b.textContent?.includes("VIEW"));
      if (btn) btn.click();
    })()`,
  });
  await sleep(600);
  const snapModal = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(OUTPUT_DIR, '09_modal_mobile.png'), Buffer.from(snapModal.data, 'base64'));

  console.log('Finished capturing all mobile sections!');
  ws.close();
  chrome.kill();
}

inspectFullMobile().catch(console.error);
