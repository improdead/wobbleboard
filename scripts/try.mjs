// Shows the drawings you made in art.js on one sheet: small as in a picture, large, and as a shadow.
//   node try.mjs <folder> [--only kettle,ledger] [--out drawings.png]
// Ask three things. Small: can you still tell what it is? Large: does it look drawn by someone who has seen the thing?
// Shadow: does the outline alone give it away, and is it different from its neighbours?
import { mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { launch } from "./browser.mjs";
const args = process.argv.slice(2); const opt = {}; const rest = [];
for (let i = 0; i < args.length; i += 1) if (args[i].startsWith("--")) opt[args[i].slice(2)] = args[(i += 1)]; else rest.push(args[i]);
const dir = resolve(rest[0] || "."); const out = resolve(opt.out || join(dir, "shots", "drawings.png")); mkdirSync(dirname(out), { recursive: true });
const b = await launch(); let bad = 0;
try {
  const p = await b.page({ width: 1200, height: 900, scale: 1.5 }); await p.goto(pathToFileURL(join(dir, "index.html")).href);
  const r = await p.eval((only) => {
    const names = Object.keys(ART).filter((n) => !only || only.includes(n)); const say = [];
    document.body.innerHTML = `<style>body{padding:20px}main{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}section{border:1px solid var(--rule);border-radius:8px;padding:14px;display:grid;grid-template-columns:200px 1fr;gap:4px 14px;align-items:center;background:var(--panel)}p{grid-column:1/-1;margin:0;font:13px "JetBrains Mono",monospace;color:var(--sub)}section>div{display:grid;gap:20px;justify-items:center}.shadow{filter:brightness(0)}svg{display:block;overflow:visible}</style><main></main>`;
    for (const n of names) {
      const [w, h, fn] = ART[n]; const show = (s) => { const k = Math.min(s / w, (s * 0.9) / h); const d = Draw(); d.pic(n, (w * k) / 2, (h * k) / 2, w * k, h * k); return `<svg class="pic" style="width:${w * k}px;height:${h * k}px" viewBox="0 0 ${w * k} ${h * k}">${d.out.join("")}</svg>`; };
      const box = document.createElement("section"); box.innerHTML = `${show(190)}<div>${show(66)}<div class="shadow">${show(66)}</div></div><p>${n} ${w} x ${h}</p>`; document.querySelector("main").append(box);
      const a = Draw(); fn(a); const g = document.createElementNS("http://www.w3.org/2000/svg", "svg"); g.innerHTML = a.out.join(""); g.querySelectorAll("[clip-path]").forEach((e) => e.remove()); g.classList.add("pic"); document.body.append(g); const q = g.getBBox(); g.remove();
      if (!q.width) say.push(`${n} draws nothing`); else if (q.x < -5 || q.y < -5 || q.x + q.width > w + 5 || q.y + q.height > h + 5) say.push(`${n} says ${w} x ${h}, but it draws from ${Math.round(q.x)},${Math.round(q.y)} to ${Math.round(q.x + q.width)},${Math.round(q.y + q.height)}: words and arrows will run into it`);
      else if (q.width < w * 0.8 && q.height < h * 0.8) say.push(`${n} fills only ${Math.round(q.width)} x ${Math.round(q.height)} of its ${w} x ${h}: it will look smaller than its neighbours`);
    }
    return { say, n: names.length, h: Math.ceil(document.querySelector("main").getBoundingClientRect().bottom) + 20 };
  }, opt.only ? opt.only.split(",") : null);
  p.errors.forEach((e) => { bad += 1; console.log(e); }); r.say.forEach((x) => { bad += 1; console.log(x); });
  if (r.n) { await p.shot(out, { x: 0, y: 0, width: 1200, height: r.h }); console.log(`${r.n} drawings, look at ${out}`); } else console.log("art.js has no drawings yet.");
} finally { await b.close(); }
process.exitCode = bad ? 1 : 0;
