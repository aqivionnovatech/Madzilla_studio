const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");
const os = require("os");

const chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const userDir = path.join(os.tmpdir(), "madzilla-shot-" + Date.now());
const port = 9335;

const proc = spawn(chrome, [
  "--headless=new",
  "--disable-gpu",
  "--hide-scrollbars",
  "--remote-debugging-port=" + port,
  "--user-data-dir=" + userDir,
  "--window-size=1440,1000",
  "about:blank",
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
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg.result);
      pending.delete(msg.id);
    }
  };
  await new Promise((r) => (ws.onopen = r));
  const send = (method, params) =>
    new Promise((r) => {
      const mid = ++id;
      pending.set(mid, r);
      ws.send(JSON.stringify({ id: mid, method, params }));
    });

  await send("Page.enable");

  async function shot(width, height, name) {
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: width < 700,
    });
    await send("Page.navigate", { url: "http://localhost:3000/" });
    await sleep(2500);
    const top = await send("Runtime.evaluate", {
      expression:
        "Math.max(0, document.getElementById('portfolio').getBoundingClientRect().top + window.scrollY - 40)",
      returnByValue: true,
    });
    await send("Runtime.evaluate", {
      expression: "window.scrollTo(0, " + top.result.value + ")",
    });
    await sleep(1200);
    const secH = await send("Runtime.evaluate", {
      expression: "document.getElementById('portfolio').getBoundingClientRect().height",
      returnByValue: true,
    });
    await sleep(600);
    const shot = await send("Page.captureScreenshot", {
      format: "png",
      captureBeyondViewport: true,
      clip: {
        x: 0,
        y: top.result.value,
        width,
        height: Math.min(6000, Math.ceil(secH.result.value) + 40),
        scale: 1,
      },
    });
    fs.writeFileSync(path.join(__dirname, name), Buffer.from(shot.data, "base64"));
    console.log("saved", name);
  }

  await shot(1440, 1000, "video-desktop.png");
  await shot(390, 900, "video-mobile.png");
  ws.close();
  proc.kill();
}
run().catch((e) => {
  console.error(e);
  proc.kill();
  process.exit(1);
});
