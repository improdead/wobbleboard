// Files to hand over: every picture as a sharp PNG and, for a sketch page, the whole page as one HTML file.
//   node export.mjs <folder> [--out pictures] [--scale 2] [--name file-name]
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { launch } from "./browser.mjs";
const args = process.argv.slice(2); const opt = {}; const rest = [];
for (let i = 0; i < args.length; i += 1) if (args[i].startsWith("--")) opt[args[i].slice(2)] = args[(i += 1)]; else rest.push(args[i]);
const dir = resolve(rest[0] || "."); const out = resolve(opt.out || join(dir, "pictures")); const scale = Number(opt.scale || 2); mkdirSync(out, { recursive: true });
const sketch = existsSync(join(dir, "index.html")); const page = join(dir, sketch ? "index.html" : "figure.html"); const saved = [];
const b = await launch();
try {
  if (sketch) {
    // One file with the fonts, icons and pictures inside: it opens from an email or a folder, with no server.
    let html = readFileSync(page, "utf8").replace(/url\(([^)]+\.woff2)\)/g, (_, f) => `url(data:font/woff2;base64,${readFileSync(join(dir, f)).toString("base64")})`);
    html = html.replace(/<script src="([^"]+)"><\/script>/g, (_, f) => `<script>\n${readFileSync(join(dir, f), "utf8").replace(/<\/script/g, "<\\/script")}\n</script>`);
    const url = pathToFileURL(page).href; const p0 = await b.page({ width: 1600, height: 1000 }); await p0.goto(url);
    const { list, title } = await p0.eval(() => ({ title: POSTERS[ORDER[0]].title, list: ORDER.flatMap((id, i) => (LIST.length ? LIST.map((v) => v.id) : [""]).filter((v) => !POSTERS[id].only || POSTERS[id].only === v).map((v, k) => ({ id, i, v, tag: k || v !== (LIST[0] || {}).id ? v : "" }))) }));
    html = html.replace(/<title>[^<]*<\/title>/, () => `<title>${title.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</title>`); const one = join(out, "page.html"); writeFileSync(one, html); saved.push(one);
    const hide = "document.head.insertAdjacentHTML('beforeend','<style>.back,nav,.cue,.switch{display:none!important}</style>')";
    await Promise.all(Array.from({ length: 4 }, async () => { let j; while ((j = list.shift())) {
      const p = await b.page({ width: 1600, height: 1000, scale }); await p.goto(`${url}#/${j.id}${j.v ? `/${j.v}` : ""}`); await p.eval(hide); await p.wait(80);
      const [head, pic] = await p.eval(() => ["header", ".pic"].map((s) => { const r = document.querySelector(s).getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; }));
      // The title and the picture without the empty space a screen leaves around them.
      await p.eval(() => { document.querySelector(".poster").style.height = "auto"; document.querySelector(".scroll").style.margin = "12px 0 28px"; }); await p.wait(60); const h = await p.eval(() => document.querySelector(".scroll").getBoundingClientRect().bottom + 28);
      const file = join(out, `${String(j.i + 1).padStart(2, "0")}-${j.id}${j.tag ? `-${j.tag}` : ""}.png`); const x = Math.max(0, Math.min(head[0], pic[0]) - 10); await p.shot(file, { x, y: 0, width: 1600 - 2 * x, height: h }); saved.push(file); await p.close();
    } }));
    // The small picture a chat app shows under a link.
    const s = await b.page({ width: 1200, height: 630 }); await s.goto(url); await s.eval(`${hide};document.querySelector('.poster').style.setProperty('--fit','1200px');document.body.style.overflow='hidden'`); await s.wait(120); await s.shot(join(out, "preview.png")); saved.push(join(out, "preview.png"));
  } else {
    const p = await b.page({ width: 1600, height: 1200, scale }); await p.goto(pathToFileURL(page).href); const [w, h] = await p.eval(() => { const v = document.querySelector("svg.iso").viewBox.baseVal; return [v.width, v.height]; });
    await p.size(w, h); await p.eval(() => { const v = document.querySelector("svg.iso"); v.pauseAnimations(); v.setCurrentTime(1.1); }); await p.wait(80); const file = join(out, `${opt.name || basename(dir)}.png`); await p.shot(file); saved.push(file);
  }
} finally { await b.close(); }
console.log(saved.sort().join("\n"));
