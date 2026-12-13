const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");
const os = require("os");

const chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const userDir = path.join(os.tmpdir(), "madzilla-test-" + Date.now());
const port = 9337;

const proc = spawn(chrome, [
  "--headless=new",
  "--disable-gpu",
  "--hide-scrollbars",
  "--autoplay-policy=no-user-gesture-required",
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

  const top = await send("Runtime.evaluate", {
    expression:
      "Math.max(0, document.getElementById('portfolio').getBoundingClientRect().top + window.scrollY - 40)",
    returnByValue: true,
  });
  const secH = await send("Runtime.evaluate", {
    expression: "document.getElementById('portfolio').getBoundingClientRect().height",
    returnByValue: true,
  });
  await sleep(400);
  const gridShot = await send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: true,
    clip: {
      x: 0,
      y: top.result.value,
      width: 1440,
      height: Math.ceil(secH.result.value) + 40,
      scale: 1,
    },
  });
  fs.writeFileSync(path.join(__dirname, "video-grid.png"), Buffer.from(gridShot.data, "base64"));

  // Open first video card in the lightbox
  await send("Runtime.evaluate", {
    expression:
      "document.querySelectorAll('.portfolio-video')[0].scrollIntoView({block:'center'}); document.querySelectorAll('.portfolio-video')[0].click()",
  });
  await sleep(2500);
  const state = await send("Runtime.evaluate", {
    expression: `JSON.stringify((function(){
      var v = document.getElementById('lightbox-video');
      var img = document.getElementById('lightbox-img');
      return {
        dialogOpen: document.getElementById('lightbox').open,
        videoHidden: v.hidden,
        videoSrc: v.getAttribute('src'),
        videoTime: Math.round(v.currentTime*10)/10,
        paused: v.paused,
        imgHidden: img.hidden,
        imgSrc: img.getAttribute('src'),
        caption: document.getElementById('lightbox-caption').textContent.trim()
      };
    })())`,
    returnByValue: true,
  });
  console.log("video lightbox:", state.result.value);
  const lbShot = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(__dirname, "video-lightbox.png"), Buffer.from(lbShot.data, "base64"));

  // Next -> should go to next video
  await send("Runtime.evaluate", { expression: "document.getElementById('lightbox-next').click()" });
  await sleep(1500);
  const nextState = await send("Runtime.evaluate", {
    expression:
      "JSON.stringify({src: document.getElementById('lightbox-video').getAttribute('src'), caption: document.getElementById('lightbox-caption').textContent.trim()})",
    returnByValue: true,
  });
  console.log("next video:", nextState.result.value);

  // Close, then open a photo
  await send("Runtime.evaluate", { expression: "document.getElementById('lightbox-close').click()" });
  await sleep(600);
  const closed = await send("Runtime.evaluate", {
    expression:
      "JSON.stringify({open: document.getElementById('lightbox').open, videoSrc: document.getElementById('lightbox-video').getAttribute('src')})",
    returnByValue: true,
  });
  console.log("after close:", closed.result.value);

  await send("Runtime.evaluate", {
    expression: "document.querySelectorAll('[data-lightbox]')[0].click()",
  });
  await sleep(1200);
  const photoState = await send("Runtime.evaluate", {
    expression:
      "JSON.stringify({open: document.getElementById('lightbox').open, imgHidden: document.getElementById('lightbox-img').hidden, imgSrc: document.getElementById('lightbox-img').getAttribute('src'), videoHidden: document.getElementById('lightbox-video').hidden, caption: document.getElementById('lightbox-caption').textContent.trim()})",
    returnByValue: true,
  });
  console.log("photo lightbox:", photoState.result.value);

  console.log("errors:", JSON.stringify(errors));
  ws.close();
  proc.kill();
}
run().catch((e) => {
  console.error(e);
  proc.kill();
  process.exit(1);
});
