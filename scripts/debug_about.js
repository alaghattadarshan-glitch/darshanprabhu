import { spawn } from 'child_process';

const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new',
  '--remote-debugging-port=9232',
  '--window-size=1440,900',
  '--disable-gpu',
  '--user-data-dir=/tmp/test-about-debug'
]);

await new Promise(r => setTimeout(r, 1500));
const list = await (await fetch('http://127.0.0.1:9232/json/list')).json();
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
await send('Page.navigate', { url: 'http://localhost:5173/' });
await new Promise(r => setTimeout(r, 1000));
await send('Runtime.evaluate', { expression: 'sessionStorage.setItem("portfolio_intro_seen", "true"); window.location.reload();' });
await new Promise(r => setTimeout(r, 2000));

const res = await send('Runtime.evaluate', {
  expression: `(() => {
    const hero = document.querySelector("#home");
    const about = document.querySelector("#about");
    const skills = document.querySelector("#skills");
    const stickyStage = about.querySelector(".sticky");
    const stickyRect = stickyStage ? stickyStage.getBoundingClientRect() : null;
    return {
      heroHeight: hero.offsetHeight,
      aboutOffsetTop: about.offsetTop,
      aboutHeight: about.offsetHeight,
      stickyRect,
      skillsOffsetTop: skills.offsetTop,
      skillsHeight: skills.offsetHeight,
      windowHeight: window.innerHeight,
      scrollY: window.scrollY
    };
  })()`,
  returnByValue: true
});

console.log('Layout metrics:', JSON.stringify(res.result.value, null, 2));

// Test scrolling to various offsets inside About and checking stickyRect
for (const fraction of [0.0, 0.2, 0.5, 0.8, 1.0]) {
  const scrollY = res.result.value.aboutOffsetTop + (res.result.value.aboutHeight - 900) * fraction;
  await send('Runtime.evaluate', { expression: `window.scrollTo(0, ${scrollY});` });
  await new Promise(r => setTimeout(r, 300));
  const snap = await send('Runtime.evaluate', {
    expression: `(() => {
      const sticky = document.querySelector("#about .sticky");
      const r = sticky.getBoundingClientRect();
      const content = sticky.querySelector(".grid");
      const cr = content.getBoundingClientRect();
      const skills = document.querySelector("#skills");
      const sr = skills.getBoundingClientRect();
      return {
        scrollY: window.scrollY,
        stickyTop: r.top,
        stickyBottom: r.bottom,
        contentTop: cr.top,
        contentHeight: cr.height,
        skillsTop: sr.top
      };
    })()`,
    returnByValue: true
  });
  console.log(`Fraction ${fraction}:`, JSON.stringify(snap.result.value));
}

ws.close();
chrome.kill();

