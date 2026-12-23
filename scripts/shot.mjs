// One picture of a page: node shot.mjs <file.html|.svg|folder> <out.png> [--width 1440] [--height 900] [--scale 2] [--hash attack] [--zoom x,y,w,h] [--select css]
// --zoom cuts out a part, in page pixels, for a close look. --select cuts out one element.
import { existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { launch } from "./browser.mjs";
const args = process.argv.slice(2); const opt = {}; const rest = [];
for (let i = 0; i < args.length; i += 1) if (args[i].startsWith("--")) opt[args[i].slice(2)] = args[(i += 1)]; else rest.push(args[i]);
const [file, out] = rest; if (!file || !out) { console.log("node shot.mjs <page|folder> <out.png> [--width 1440] [--height 900] [--scale 2] [--hash name] [--zoom x,y,w,h] [--select css]"); process.exit(1); }
let path = resolve(file); if (statSync(path).isDirectory()) path = ["index.html", "figure.html"].map((n) => join(path, n)).find(existsSync);
mkdirSync(dirname(resolve(out)), { recursive: true });
const b = await launch();
try {
  const p = await b.page({ width: Number(opt.width || 1440), height: Number(opt.height || 900), scale: Number(opt.scale || 2) });
  await p.goto(pathToFileURL(path).href + (opt.hash ? `#/${opt.hash}` : "")); await p.wait(300);
  let clip; if (opt.zoom) { const [x, y, width, height] = opt.zoom.split(",").map(Number); clip = { x, y, width, height }; }
  if (opt.select) clip = await p.eval((s) => { const r = document.querySelector(s).getBoundingClientRect(); return { x: r.x + scrollX, y: r.y + scrollY, width: r.width, height: r.height }; }, opt.select);
  await p.shot(resolve(out), clip); for (const e of p.errors) console.log("page error:", e); console.log(resolve(out));
} finally { await b.close(); }
