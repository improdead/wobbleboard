// A tiny headless Chrome driver over the DevTools protocol, so the checks need no npm install.
// Needs Node 22+ (built-in WebSocket) and any Chrome, Chromium or Playwright browser. CHROME_PATH overrides the search.
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";

function findChrome() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const home = homedir();
  const list = [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge", "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser",
    "/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/snap/bin/chromium",
    "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  ];
  // Playwright's own browsers, newest first.
  for (const root of [process.env.PLAYWRIGHT_BROWSERS_PATH, join(home, "Library/Caches/ms-playwright"), join(home, ".cache/ms-playwright"), join(home, "AppData/Local/ms-playwright")]) {
    if (!root || !existsSync(root)) continue;
    for (const d of readdirSync(root).filter((n) => n.startsWith("chromium")).sort().reverse()) {
      for (const sub of existsSync(join(root, d)) ? readdirSync(join(root, d)) : []) {
        for (const exe of ["chrome-headless-shell", "chrome", "chrome.exe", "Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing", "Chromium.app/Contents/MacOS/Chromium"]) list.push(join(root, d, sub, exe));
      }
    }
  }
  const hit = list.find((p) => existsSync(p));
  if (!hit) throw new Error("No Chrome found. Install Chrome, run `npx playwright install chromium`, or set CHROME_PATH.");
  return hit;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function launch() {
  if (typeof WebSocket === "undefined") throw new Error(`Node 22 or newer is needed (this is ${process.version}).`);
  const dir = mkdtempSync(join(tmpdir(), "illustration-"));
  const child = spawn(findChrome(), ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${dir}`, "--no-first-run", "--hide-scrollbars", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows", "--force-color-profile=srgb", "--allow-file-access-from-files", "about:blank"], { stdio: "ignore" });
  const portFile = join(dir, "DevToolsActivePort");
  for (let i = 0; i < 200 && !(existsSync(portFile) && readFileSync(portFile, "utf8").includes("\n")); i += 1) await sleep(50);
  if (!existsSync(portFile)) { child.kill(); throw new Error("Chrome did not start."); }
  const [port, path] = readFileSync(portFile, "utf8").trim().split("\n");
  const ws = new WebSocket(`ws://127.0.0.1:${port}${path}`);
  await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = () => no(new Error("Could not talk to Chrome.")); });
  let id = 0; const waiting = new Map(); const listeners = new Map();
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id) { const w = waiting.get(d.id); waiting.delete(d.id); if (d.error) w.no(new Error(`${w.method}: ${d.error.message}`)); else w.ok(d.result); return; }
    for (const f of listeners.get(d.sessionId) || []) f(d.method, d.params);
  };
  // If Chrome goes away, say so instead of waiting for an answer that never comes.
  let closing = false; ws.onclose = () => { for (const w of waiting.values()) if (closing) w.ok({}); else w.no(new Error("Chrome closed while working. Run it again.")); waiting.clear(); };
  const send = (method, params = {}, sessionId) => new Promise((ok, no) => { if (ws.readyState !== 1) return closing ? ok({}) : no(new Error("Chrome closed while working. Run it again.")); id += 1; waiting.set(id, { ok, no, method }); ws.send(JSON.stringify({ id, method, params, sessionId })); });

  const page = async ({ width = 1440, height = 900, scale = 1, reduced = false } = {}) => {
    const { targetId } = await send("Target.createTarget", { url: "about:blank" });
    const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
    const s = (m, p) => send(m, p, sessionId);
    const errors = []; let loaded = null;
    listeners.set(sessionId, [(m, p) => {
      if (m === "Runtime.exceptionThrown") errors.push(p.exceptionDetails.exception?.description || p.exceptionDetails.text);
      if (m === "Page.loadEventFired" && loaded) loaded();
    }]);
    await s("Page.enable"); await s("Runtime.enable");
    const size = (w, h, k = scale) => s("Emulation.setDeviceMetricsOverride", { width: Math.round(w), height: Math.round(h), deviceScaleFactor: k, mobile: false });
    await size(width, height);
    if (reduced) await s("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
    const evaluate = async (fn, ...args) => {
      const expression = typeof fn === "string" ? fn : `(${fn})(...${JSON.stringify(args)})`;
      const r = await s("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
      return r.result.value;
    };
    const mouse = (type, x, y, extra = {}) => s("Input.dispatchMouseEvent", { type, x, y, ...extra });
    return {
      errors, size, eval: evaluate, wait: sleep,
      goto: async (url) => { const done = new Promise((r) => { loaded = r; }); let late; await s("Page.navigate", { url }); await Promise.race([done, new Promise((r) => { late = setTimeout(r, 15000); })]); clearTimeout(late); loaded = null; await evaluate("document.fonts.ready.then(() => true)"); await sleep(60); },
      move: (x, y) => mouse("mouseMoved", x, y),
      // Another picture or another size in the same page: much faster than a new page.
      turn: async (hash, w, h, k) => { await size(w, h, k); await evaluate((x) => { location.hash = x; return new Promise((r) => { setTimeout(() => requestAnimationFrame(() => requestAnimationFrame(r)), 20); }); }, hash); },
      click: async (x, y) => { await mouse("mouseMoved", x, y); await mouse("mousePressed", x, y, { button: "left", clickCount: 1 }); await mouse("mouseReleased", x, y, { button: "left", clickCount: 1 }); },
      key: async (key) => { const text = key === "Enter" ? "\r" : undefined; const code = { Enter: 13, Escape: 27, Tab: 9 }[key]; await s("Input.dispatchKeyEvent", { type: "keyDown", key, code: key, text, windowsVirtualKeyCode: code }); await s("Input.dispatchKeyEvent", { type: "keyUp", key, code: key, windowsVirtualKeyCode: code }); },
      // clip: { x, y, width, height } in page pixels.
      shot: async (file, clip) => { const r = await s("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, ...(clip ? { clip: { scale: 1, ...clip } } : {}) }); writeFileSync(file, Buffer.from(r.data, "base64")); },
      close: () => send("Target.closeTarget", { targetId }).catch(() => {}),
    };
  };
  return { page, close: async () => { closing = true; let late; await Promise.race([send("Browser.close").catch(() => {}), new Promise((r) => { late = setTimeout(r, 1500); })]); clearTimeout(late); ws.close(); child.kill(); await sleep(60); rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }); } };
}
