const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");
const os = require("os");

const chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const userDir = path.join(os.tmpdir(), "madzilla-form-" + Date.now());
const port = 9339;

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
  const errors = [];
  ws.onmessage = (e) => {
    const msg = JSON.parse(e.data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg.result);
      pending.delete(msg.id);
    }
    if (msg.method === "Runtime.exceptionThrown")
      errors.push(msg.params.exceptionDetails.text);
  };
  await new Promise((r) => (ws.onopen = r));
  const send = (method, params) =>
    new Promise((r) => {
      const mid = ++id;
      pending.set(mid, r);
      ws.send(JSON.stringify({ id: mid, method, params }));
    });

  await send("Page.enable");
  await send("Runtime.enable");
  await send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await send("Page.navigate", { url: "http://localhost:3000/" });
  await sleep(2500);

  // empty submit
  const emptyResult = await send("Runtime.evaluate", {
    expression: `(function(){
      var form = document.getElementById('order-form');
      var reported = null;
      var origReport = form.reportValidity;
      form.reportValidity = function(){ reported = false; return false; };
      form.dispatchEvent(new Event('submit', {cancelable:true, bubbles:true}));
      form.reportValidity = origReport;
      return JSON.stringify({status: document.getElementById('order-status').textContent, reported: reported});
    })()`,
    returnByValue: true,
  });
  console.log("empty submit:", emptyResult.result.value);

  // fill and submit with stubbed window.open
  const filledResult = await send("Runtime.evaluate", {
    expression: `(function(){
      var captured = null;
      window.open = function(url){ captured = url; return {}; };
      document.getElementById('order-name').value = 'Made Wirawan';
      document.getElementById('order-phone').value = '081234567890';
      document.getElementById('order-service').value = 'Resin';
      document.getElementById('order-qty').value = '2 pcs';
      document.getElementById('order-detail').value = 'Miniatur ksatria tinggi 15 cm, warna abu. Selesai 2 minggu.';
      var form = document.getElementById('order-form');
      form.dispatchEvent(new Event('submit', {cancelable:true, bubbles:true}));
      return JSON.stringify({url: captured, decoded: captured ? decodeURIComponent(captured.split('?text=')[1]) : null, status: document.getElementById('order-status').textContent});
    })()`,
    returnByValue: true,
  });
  console.log("filled submit:", filledResult.result.value);

  // screenshot form
  const top = await send("Runtime.evaluate", {
    expression: "Math.max(0, document.getElementById('order-form').getBoundingClientRect().top + window.scrollY - 24)",
    returnByValue: true,
  });
  const box = await send("Runtime.evaluate", {
    expression: "JSON.stringify((function(){var r=document.getElementById('order-form').getBoundingClientRect(); return {h:r.height};})())",
    returnByValue: true,
  });
  const h = JSON.parse(box.result.value).h;
  await send("Runtime.evaluate", { expression: "window.scrollTo(0, " + top.result.value + ")" });
  await sleep(700);
  let shot = await send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: true,
    clip: { x: 0, y: top.result.value, width: 1440, height: Math.ceil(h) + 40, scale: 1 },
  });
  fs.writeFileSync(path.join(__dirname, "form-desktop.png"), Buffer.from(shot.data, "base64"));

  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 900,
    deviceScaleFactor: 1,
    mobile: true,
  });
  await sleep(1000);
  const topM = await send("Runtime.evaluate", {
    expression: "Math.max(0, document.getElementById('order-form').getBoundingClientRect().top + window.scrollY - 24)",
    returnByValue: true,
  });
  const boxM = await send("Runtime.evaluate", {
    expression: "JSON.stringify((function(){var r=document.getElementById('order-form').getBoundingClientRect(); return {h:r.height};})())",
    returnByValue: true,
  });
  await send("Runtime.evaluate", { expression: "window.scrollTo(0, " + topM.result.value + ")" });
  await sleep(600);
  shot = await send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: true,
    clip: { x: 0, y: topM.result.value, width: 390, height: Math.ceil(JSON.parse(boxM.result.value).h) + 40, scale: 1 },
  });
  fs.writeFileSync(path.join(__dirname, "form-mobile.png"), Buffer.from(shot.data, "base64"));

  console.log("errors:", JSON.stringify(errors));
  ws.close();
  proc.kill();
}
run().catch((e) => {
  console.error(e);
  proc.kill();
  process.exit(1);
});
