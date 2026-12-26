// One picture of a page: node shot.mjs <file.html|.svg|folder> <out.png> [--width 1440] [--height 900] [--scale 2] [--hash attack] [--zoom x,y,w,h] [--select css]
// --hash a,b,c takes a picture of each: out-a.png, out-b.png, out-c.png. A picture that is not in ORDER opens too, so rough ones can wait there.
// --zoom cuts out a part, in page pixels, for a close look. --select cuts out one element.
import { mkdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { launch } from "./browser.mjs";
const args = process.argv.slice(2); const opt = {}; const rest = [];
for (let i = 0; i < args.length; i += 1) if (args[i].startsWith("--")) opt[args[i].slice(2)] = args[(i += 1)]; else rest.push(args[i]);
const [file, out] = rest; if (!file || !out) { console.log("node shot.mjs <page|folder> <out.png> [--width 1440] [--height 900] [--scale 2] [--hash name] [--zoom x,y,w,h] [--select css]"); process.exit(1); }
let path = resolve(file); if (statSync(path).isDirectory()) path = join(path, "index.html");
mkdirSync(dirname(resolve(out)), { recursive: true });
const b = await launch();
try {
  const p = await b.page({ width: Number(opt.width || 1440), height: Number(opt.height || 900), scale: Number(opt.scale || 2) });
  const many = String(opt.hash || "").split(","); for (const hash of many) {
  const to = resolve(many.length > 1 ? out.replace(/(\.png)?$/, `-${hash.replace(/\W+/g, "-")}.png`) : out);
  await p.goto("about:blank"); await p.goto(pathToFileURL(path).href + (hash ? `#/${hash}` : "")); await p.wait(300);
  let clip; if (opt.zoom) { const [x, y, width, height] = opt.zoom.split(",").map(Number); clip = { x, y, width, height }; }
  if (opt.select) clip = await p.eval((s) => { const r = document.querySelector(s).getBoundingClientRect(); return { x: r.x + scrollX, y: r.y + scrollY, width: r.width, height: r.height }; }, opt.select);
  await p.shot(to, clip); console.log(to); }
  for (const e of p.errors) console.log("page error:", e);
} finally { await b.close(); }
