const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");
const os = require("os");

const chrome = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const userDir = path.join(os.tmpdir(), "madzilla-theme-" + Date.now());
const port = 9340;

const proc = spawn(chrome, [
  "--headless=new", "--disable-gpu", "--hide-scrollbars",
  "--remote-debugging-port=" + port, "--user-data-dir=" + userDir,
  "--window-size=1440,900", "about:blank",
]);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function run() {
  let targets;
  for (let i = 0; i < 40; i++) {
    try {
      targets = await (await fetch("http://127.0.0.1:" + port + "/json")).json();
      if (targets.length) break;
    } catch (e) {}
    await sleep(250);
  }
  const page = targets.find((t) => t.type === "page");
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  let id = 0;
  const pending = new Map();
  ws.onmessage = (e) => {
    const msg = JSON.parse(e.data);
    if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg.result); pending.delete(msg.id); }
  };
  await new Promise((r) => (ws.onopen = r));
  const send = (method, params) => new Promise((r) => { const mid = ++id; pending.set(mid, r); ws.send(JSON.stringify({ id: mid, method, params })); });

  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: "http://localhost:3000/" });
  await sleep(2500);

  const info = await send("Runtime.evaluate", {
    expression: `(() => { document.querySelectorAll('.reveal').forEach(e=>e.classList.add('is-visible')); const h=document.body.scrollHeight; return JSON.stringify({page:h, width: document.documentElement.scrollWidth}); })()`,
    returnByValue: true,
  });
  const meta = JSON.parse(info.result.value);
  console.log(meta);
  await sleep(600);

  const shot = await send("Page.captureScreenshot", {
    format: "png", captureBeyondViewport: true,
    clip: { x: 0, y: 0, width: 1440, height: meta.page, scale: 0.28 },
  });
  fs.writeFileSync(path.join(__dirname, "theme-full.png"), Buffer.from(shot.data, "base64"));

  const hero = await send("Page.captureScreenshot", {
    format: "png", captureBeyondViewport: true,
    clip: { x: 0, y: 0, width: 1440, height: 900, scale: 0.65 },
  });
  fs.writeFileSync(path.join(__dirname, "theme-hero.png"), Buffer.from(hero.data, "base64"));
  ws.close();
  proc.kill();
}
run().catch((e) => { console.error(e); proc.kill(); process.exit(1); });
