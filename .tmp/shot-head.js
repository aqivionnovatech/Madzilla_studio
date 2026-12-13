const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");
const os = require("os");

const chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const userDir = path.join(os.tmpdir(), "madzilla-head-" + Date.now());
const port = 9342;

const proc = spawn(chrome, [
  "--headless=new",
  "--disable-gpu",
  "--hide-scrollbars",
  "--remote-debugging-port=" + port,
  "--user-data-dir=" + userDir,
  "--window-size=1440,900",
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

  async function shot(width, height, name, mobile) {
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height,
      deviceScaleFactor: 1,
      mobile,
    });
    await send("Page.navigate", { url: "http://localhost:3000/" });
    await sleep(2200);
    await send("Runtime.evaluate", {
      expression:
        "document.querySelector('#portfolio .section-head').scrollIntoView({block:'center'})",
    });
    await sleep(1200);
    const png = await send("Page.captureScreenshot", { format: "png" });
    fs.writeFileSync(path.join(__dirname, name), Buffer.from(png.data, "base64"));
    console.log("saved", name);
  }

  await shot(1440, 900, "head-desktop.png", false);
  await shot(390, 844, "head-mobile.png", true);
  ws.close();
  proc.kill();
}
run().catch((e) => {
  console.error(e);
  proc.kill();
  process.exit(1);
});
