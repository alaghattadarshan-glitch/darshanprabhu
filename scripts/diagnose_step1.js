import { spawn } from 'child_process';

const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new',
  '--remote-debugging-port=9241',
  '--window-size=1440,900',
  '--disable-gpu',
  '--user-data-dir=/tmp/diagnose-about-script'
]);

await new Promise(r => setTimeout(r, 1500));
const list = await (await fetch('http://127.0.0.1:9241/json/list')).json();
const ws = new WebSocket(list[0].webSocketDebuggerUrl);
let id = 1;
const pending = new Map();
const netLogs = [];

ws.onmessage = (e) => {
  const d = JSON.parse(e.data);
  if (d.id && pending.has(d.id)) { pending.get(d.id)(d.result); pending.delete(d.id); }
  if (d.method === 'Network.responseReceived') {
    const r = d.params.response;
    if (r.url.includes('darshan-about')) {
      netLogs.push({ url: r.url, status: r.status, mime: r.mimeType, size: r.encodedDataLength });
    }
  }
};

await new Promise(r => ws.onopen = r);
const send = (method, params = {}) => new Promise(res => {
  const i = id++; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params }));
});

await send('Page.enable');
await send('Runtime.enable');
await send('Network.enable');

await send('Page.navigate', { url: 'http://localhost:5173/' });
await new Promise(r => setTimeout(r, 1000));
await send('Runtime.evaluate', { expression: 'sessionStorage.setItem("portfolio_intro_seen", "true"); window.location.reload();' });
await new Promise(r => setTimeout(r, 2000));

// Scroll to #about
await send('Runtime.evaluate', {
  expression: 'document.querySelector("#about").scrollIntoView({ behavior: "instant" });'
});
await new Promise(r => setTimeout(r, 1000));

const diag = await send('Runtime.evaluate', {
  expression: `(() => {
    const section = document.querySelector("#about");
    const img = section.querySelector("img");
    const motionWrapper = img ? img.closest("div") : null;
    const computed = motionWrapper ? window.getComputedStyle(motionWrapper) : {};
    const imgComputed = img ? window.getComputedStyle(img) : {};
    
    // Check all parent elements for opacity, filter, overflow, mix-blend-mode
    const parents = [];
    let p = img;
    while (p && p !== document.body) {
      const cs = window.getComputedStyle(p);
      parents.push({
        tag: p.tagName,
        id: p.id,
        class: p.className ? p.className.toString().slice(0, 40) : '',
        opacity: cs.opacity,
        filter: cs.filter,
        overflow: cs.overflow,
        overflowX: cs.overflowX,
        overflowY: cs.overflowY,
        mixBlendMode: cs.mixBlendMode,
        zIndex: cs.zIndex
      });
      p = p.parentElement;
    }

    return {
      computedWrapper: {
        opacity: computed.opacity,
        filter: computed.filter,
        transform: computed.transform,
        webkitMaskImage: computed.webkitMaskImage,
        maskImage: computed.maskImage
      },
      img: {
        currentSrc: img ? img.currentSrc : null,
        naturalWidth: img ? img.naturalWidth : null,
        naturalHeight: img ? img.naturalHeight : null,
        complete: img ? img.complete : null,
        display: imgComputed.display,
        visibility: imgComputed.visibility
      },
      scrollY: window.scrollY,
      parents
    };
  })()`,
  returnByValue: true
});

console.log('--- NETWORK LOGS ---');
console.log(JSON.stringify(netLogs, null, 2));
console.log('--- COMPUTED STYLES & PARENT TREE ---');
console.log(JSON.stringify(diag.result.value, null, 2));

ws.close();
chrome.kill();

