// Drives the built Excalidraw app in headless Chrome, finds the grid dots on the real
// canvas and works out which lattice they sit on.
//
//   node isogrid.mjs iso      "Isometric grid" draws dots on a triangular (isometric) lattice,
//                             is kept after a reload, and switching it off brings lines back (proof)
//   node isogrid.mjs square   "Dot grid" still draws a square lattice of dots              (guard)
//
// Needs the app built into $APEX_BUILD/app and Google Chrome or Chromium (set CHROME).
import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";

const mode = process.argv[2];
if (mode !== "iso" && mode !== "square") {
  console.error("usage: node isogrid.mjs iso|square");
  process.exit(2);
}
const ROOT = path.join(process.env.APEX_BUILD || "", "app");
if (!fs.existsSync(path.join(ROOT, "index.html"))) {
  console.error(`no built app at ${ROOT} (run the build first)`);
  process.exit(2);
}

const findChrome = () => {
  const found = [
    process.env.CHROME,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter(Boolean).find((c) => fs.existsSync(c));
  if (!found) {
    console.error("no Chrome/Chromium found; set CHROME");
    process.exit(2);
  }
  return found;
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let done = false;
const fail = (msg) => {
  console.error(`FAIL: ${msg}`);
  cleanup();
  process.exit(1);
};

// ---- a tiny static server for the build ------------------------------------------------
const TYPES = {
  ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json",
  ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2", ".ico": "image/x-icon",
  ".webmanifest": "application/manifest+json", ".wasm": "application/wasm",
};
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (p.endsWith("/")) p += "index.html";
  const file = path.join(ROOT, path.normalize(p));
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404);
    return res.end();
  }
  res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const appUrl = `http://127.0.0.1:${server.address().port}/`;

// ---- headless Chrome over the DevTools protocol ----------------------------------------
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "isogrid-chrome-"));
const chrome = spawn(
  findChrome(),
  [
    // the check already runs inside the operating-system sandbox; Chrome cannot nest its own
    "--headless=new", "--no-sandbox", "--disable-gpu", "--disable-crash-reporter",
    "--disable-breakpad", "--no-first-run", "--no-default-browser-check",
    "--disable-extensions", "--disable-background-networking", "--disable-sync",
    "--hide-scrollbars", "--force-device-scale-factor=1", "--window-size=1200,800",
    `--user-data-dir=${profile}`, "--remote-debugging-port=0", "about:blank",
  ],
  { stdio: ["ignore", "ignore", "pipe"] },
);
let chromeErr = "";
chrome.stderr.on("data", (d) => (chromeErr += d));
function cleanup() {
  done = true;
  try { chrome.kill("SIGKILL"); } catch {}
  try { server.close(); } catch {}
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
}
process.on("exit", cleanup);
setTimeout(() => fail("timed out"), 240_000);
chrome.on("exit", (code, sig) => {
  if (!done) fail(`Chrome stopped (${code ?? sig}): ${chromeErr.slice(-800)}`);
});

let port;
for (let i = 0; i < 300 && !port; i++) {
  const f = path.join(profile, "DevToolsActivePort");
  if (fs.existsSync(f)) port = fs.readFileSync(f, "utf8").split("\n")[0].trim() || undefined;
  if (!port) await sleep(100);
}
if (!port) fail(`Chrome did not start: ${chromeErr.slice(-500)}`);
const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
const page = targets.find((t) => t.type === "page");
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
let nextId = 1;
const pending = new Map();
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
  }
};
const send = (method, params = {}, ms = 20_000) =>
  new Promise((resolve, reject) => {
    const id = nextId++;
    const timer = setTimeout(() => {
      pending.delete(id);
      reject(new Error(`no answer from Chrome to ${method}`));
    }, ms);
    pending.set(id, {
      resolve: (v) => { clearTimeout(timer); resolve(v); },
      reject: (e) => { clearTimeout(timer); reject(e); },
    });
    ws.send(JSON.stringify({ id, method, params }));
  });
const evaluate = async (expr) => {
  const r = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
  return r.result.value;
};
const waitFor = async (expr, what, ms = 60_000) => {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    try { if (await evaluate(expr)) return; } catch {}
    await sleep(250);
  }
  fail(`waited ${ms / 1000}s for ${what}`);
};
const mouse = async (type, x, y, button = "left") =>
  send("Input.dispatchMouseEvent", { type, x, y, button, clickCount: 1 });

await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 1200, height: 800, deviceScaleFactor: 1, mobile: false });

const load = async () => {
  // a busy machine can take a while to answer a navigation: wait longer, and try once more
  try { await send("Page.navigate", { url: appUrl }, 60_000); }
  catch { await send("Page.navigate", { url: appUrl }, 60_000); }
  await waitFor(`!!document.querySelector("canvas.excalidraw__canvas.static") && !document.querySelector(".LoadingMessage")`, "the canvas");
  await sleep(1500);
};

// right-click an empty spot of the canvas, then click the context-menu item with this label
const contextMenu = async (label) => {
  await mouse("mouseMoved", 900, 650);
  await mouse("mousePressed", 900, 650, "right");
  await mouse("mouseReleased", 900, 650, "right");
  await waitFor(`!!document.querySelector(".context-menu")`, "the context menu", 10_000);
  const box = await evaluate(`(() => {
    const items = [...document.querySelectorAll(".context-menu li")];
    const li = items.find((el) => (el.querySelector(".context-menu-item__label")?.textContent || "").trim() === ${JSON.stringify(label)});
    if (!li) return { missing: items.map((el) => el.textContent.trim()) };
    const r = li.getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  })()`);
  if (box.missing) return { ok: false, items: box.missing };
  await mouse("mouseMoved", box.x, box.y);
  await mouse("mousePressed", box.x, box.y);
  await mouse("mouseReleased", box.x, box.y);
  await sleep(800);
  return { ok: true };
};

// The ink on the static canvas: row/column coverage (lines cover whole rows) and the
// centres of the separate blobs of ink (dots).
const measure = () =>
  evaluate(`(() => {
    const c = document.querySelector("canvas.excalidraw__canvas.static");
    const { width: w, height: h } = c;
    const d = c.getContext("2d").getImageData(0, 0, w, h).data;
    const counts = new Map();
    for (let i = 0; i < d.length; i += 4 * 97) { const k = (d[i] << 16) | (d[i+1] << 8) | d[i+2]; counts.set(k, (counts.get(k) || 0) + 1); }
    const top = [...counts].sort((a, b) => b[1] - a[1])[0][0];
    const bg = [(top >> 16) & 255, (top >> 8) & 255, top & 255];
    const x0 = Math.floor(w * 0.1), x1 = Math.floor(w * 0.9), y0 = Math.floor(h * 0.1), y1 = Math.floor(h * 0.9);
    const ink = (x, y) => { const i = (y * w + x) * 4; return Math.abs(d[i]-bg[0]) + Math.abs(d[i+1]-bg[1]) + Math.abs(d[i+2]-bg[2]) > 12; };
    let total = 0, maxRow = 0, maxCol = 0;
    for (let y = y0; y < y1; y++) { let n = 0; for (let x = x0; x < x1; x++) if (ink(x, y)) n++; total += n; maxRow = Math.max(maxRow, n / (x1 - x0)); }
    for (let x = x0; x < x1; x++) { let n = 0; for (let y = y0; y < y1; y++) if (ink(x, y)) n++; maxCol = Math.max(maxCol, n / (y1 - y0)); }
    // blobs (4-connected), only when the ink is sparse
    const dots = [];
    if (total / ((x1 - x0) * (y1 - y0)) < 0.2) {
      const seen = new Uint8Array(w * h);
      for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
        if (seen[y * w + x] || !ink(x, y)) continue;
        let sx = 0, sy = 0, n = 0; const stack = [[x, y]]; seen[y * w + x] = 1;
        while (stack.length) {
          const [px, py] = stack.pop(); sx += px; sy += py; n++;
          for (const [qx, qy] of [[px+1,py],[px-1,py],[px,py+1],[px,py-1]]) {
            if (qx < x0 || qx >= x1 || qy < y0 || qy >= y1 || seen[qy * w + qx] || !ink(qx, qy)) continue;
            seen[qy * w + qx] = 1; stack.push([qx, qy]);
          }
        }
        if (n <= 60) dots.push([sx / n, sy / n]);
      }
    }
    return { inkShare: total / ((x1 - x0) * (y1 - y0)), maxRow, maxCol, dots };
  })()`);

const looksLikeLines = (m) => m.maxRow > 0.45 && m.maxCol > 0.45;

// Which lattice do the dots sit on? Groups dots into columns (same x), then compares the
// spacing between columns with the spacing within a column, and whether neighbouring
// columns are shifted by half a step.
const lattice = (m) => {
  if (m.maxRow > 0.35 || m.maxCol > 0.35 || m.dots.length < 50) return { kind: "none", dots: m.dots.length };
  const xs = m.dots.map((p) => p[0]).sort((a, b) => a - b);
  const cols = [];
  for (const x of xs) {
    const last = cols[cols.length - 1];
    if (last && x - last.x < 3) { last.n++; last.sum += x; last.x = last.sum / last.n; }
    else cols.push({ x, sum: x, n: 1 });
  }
  const full = cols.filter((c) => c.n >= 5);
  if (full.length < 6) return { kind: "none", cols: full.length };
  const colGaps = full.slice(1).map((c, i) => c.x - full[i].x);
  const colStep = colGaps.sort((a, b) => a - b)[Math.floor(colGaps.length / 2)];
  const ysIn = (cx) => m.dots.filter((p) => Math.abs(p[0] - cx) < 3).map((p) => p[1]).sort((a, b) => a - b);
  const rowGaps = [];
  for (const c of full) { const ys = ysIn(c.x); for (let i = 1; i < ys.length; i++) rowGaps.push(ys[i] - ys[i - 1]); }
  const rowStep = rowGaps.sort((a, b) => a - b)[Math.floor(rowGaps.length / 2)];
  // shift of each column against its neighbour, as a fraction of the row step (0 … 0.5)
  const shifts = [];
  for (let i = 1; i < full.length; i++) {
    const a = ysIn(full[i - 1].x)[0], b = ysIn(full[i].x)[0];
    const f = (((b - a) % rowStep) + rowStep) % rowStep / rowStep;
    shifts.push(Math.min(f, 1 - f));
  }
  const meanShift = shifts.reduce((s, v) => s + v, 0) / shifts.length;
  const ratio = colStep / rowStep;
  let kind = "other";
  if (Math.abs(ratio - 1) < 0.06 && meanShift < 0.08) kind = "square";
  if (Math.abs(ratio - Math.sqrt(3) / 2) < 0.05 && meanShift > 0.42) kind = "triangular";
  return { kind, colStep: +colStep.toFixed(2), rowStep: +rowStep.toFixed(2), ratio: +ratio.toFixed(3), meanShift: +meanShift.toFixed(3), dots: m.dots.length };
};

await load();
const r1 = await contextMenu("Toggle grid");
if (!r1.ok) fail(`no "Toggle grid" in the canvas menu: ${JSON.stringify(r1.items)}`);
const lines = await measure();
if (!looksLikeLines(lines)) fail("the stock grid does not look like lines");

if (mode === "square") {
  const r = await contextMenu("Dot grid");
  if (!r.ok) fail(`no "Dot grid" in the canvas menu: ${JSON.stringify(r.items)}`);
  const l = lattice(await measure());
  console.log("dot grid:", JSON.stringify(l));
  if (l.kind !== "square") fail("Dot grid no longer draws a square lattice of dots");
  console.log("OK: Dot grid still draws a square lattice");
  cleanup();
  process.exit(0);
}

const r2 = await contextMenu("Isometric grid");
if (!r2.ok) fail(`no "Isometric grid" in the canvas menu: ${JSON.stringify(r2.items)}`);
const iso = lattice(await measure());
console.log("isometric grid:", JSON.stringify(iso));
if (iso.kind !== "triangular") fail("after choosing Isometric grid the dots are not on a triangular lattice");

await load();
const reloaded = lattice(await measure());
console.log("after reload:", JSON.stringify(reloaded));
if (reloaded.kind !== "triangular") fail("the isometric grid was not kept after reloading the page");

// switching from isometric to Dot grid gives square dots
const r3 = await contextMenu("Dot grid");
if (!r3.ok) fail(`no "Dot grid" in the canvas menu after reload`);
const sq = lattice(await measure());
console.log("dot grid after isometric:", JSON.stringify(sq));
if (sq.kind !== "square") fail("choosing Dot grid while the isometric grid is on does not give square dots");

// isometric on, then off again: back to lines
await contextMenu("Isometric grid");
await contextMenu("Isometric grid");
const back = await measure();
if (!looksLikeLines(back)) fail("switching Isometric grid off does not bring the lines back");

console.log("OK: Isometric grid draws a triangular lattice, is kept after a reload, and switches back");
cleanup();
process.exit(0);
