import { spawn } from 'child_process';

const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new',
  '--remote-debugging-port=9229',
  '--window-size=390,844',
  '--disable-gpu',
  '--user-data-dir=/tmp/test-hero-debug-file'
]);

await new Promise(r => setTimeout(r, 1500));
const list = await (await fetch('http://127.0.0.1:9229/json/list')).json();
const ws = new WebSocket(list[0].webSocketDebuggerUrl);
let id = 1;
const pending = new Map();
ws.onmessage = (e) => {
  const d = JSON.parse(e.data);
  if (d.id && pending.has(d.id)) { pending.get(d.id)(d.result); pending.delete(d.id); }
};
await new Promise(r => ws.onopen = r);
const send = (method, params = {}) => new Promise(res => {
  const i = id++; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params }));
});

await send('Page.enable');
await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
await send('Page.navigate', { url: 'http://localhost:5173/' });
await new Promise(r => setTimeout(r, 1000));
await send('Runtime.evaluate', { expression: 'sessionStorage.setItem("portfolio_intro_seen", "true"); window.location.reload();' });
await new Promise(r => setTimeout(r, 2000));

const evalRes = await send('Runtime.evaluate', {
  expression: `(() => {
    const hero = document.querySelector("#home");
    const h1 = hero ? hero.querySelector("h1") : null;
    const rect = h1 ? h1.getBoundingClientRect() : null;
    const docWidth = document.documentElement.scrollWidth;
    const bodyWidth = document.body.scrollWidth;
    const winWidth = window.innerWidth;
    
    const elements = Array.from(document.querySelectorAll("*"));
    const overflowing = elements.filter(el => {
      const r = el.getBoundingClientRect();
      return (r.right > winWidth + 1 || r.left < -1) && !['HTML', 'BODY'].includes(el.tagName);
    }).map(el => ({
      tag: el.tagName,
      id: el.id,
      class: el.className?.toString?.().slice(0, 50),
      left: Math.round(el.getBoundingClientRect().left),
      right: Math.round(el.getBoundingClientRect().right),
      width: Math.round(el.getBoundingClientRect().width)
    }));

    return {
      winWidth,
      docWidth,
      bodyWidth,
      scrollX: window.scrollX,
      h1Rect: rect ? { left: rect.left, right: rect.right, width: rect.width } : null,
      overflowingCount: overflowing.length,
      overflowing: overflowing.slice(0, 20)
    };
  })()`,
  returnByValue: true
});

console.log(JSON.stringify(evalRes.result.value, null, 2));
ws.close();
chrome.kill();

