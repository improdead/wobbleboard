// Draws every picture and reports what a careful eye would: words over an edge, touching words, a line through a name,
// something cut off, a page that doesn't fit the screen, letters too small to read.
//   node check.mjs <folder> [--out shots] [--only overview,attack]
// It compares words, lines, boxes and drawings placed with d.pic. Two things drawn straight into a picture with the pen
// may lie on each other on purpose, so look at those yourself.
// It also points out what looks put together instead of drawn; those lines are advice. Exit code 1 when anything is wrong.
import { existsSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { launch } from "./browser.mjs";
const args = process.argv.slice(2); const opt = {}; const rest = [];
for (let i = 0; i < args.length; i += 1) if (args[i].startsWith("--")) opt[args[i].slice(2)] = args[(i += 1)]; else rest.push(args[i]);
const dir = resolve(rest[0] || "."); const out = resolve(opt.out || join(dir, "shots")); mkdirSync(out, { recursive: true });
const page = join(dir, "index.html");
if (!existsSync(page)) { console.log(`No index.html in ${dir}`); process.exit(1); }
const url = pathToFileURL(page).href; let count = 0; const look = new Set(), broken = new Set(); const say = (where, what) => { count += 1; console.log(`${where}: ${what}`); };

function auditSketch() {
  const bad = []; const svg = document.querySelector(".pic"); const vb = svg.viewBox.baseVal;
  const m = (el) => { const b = el.getBBox(); return { x: b.x, y: b.y, r: b.x + b.width, b: b.y + b.height, w: b.width, h: b.height }; };
  const pen = document.createElement("canvas").getContext("2d");
  // The letters themselves, without the air a font keeps above and below them.
  const letters = (t, b) => { const y = t.y.baseVal[0]?.value; if (y === undefined || t.hasAttribute("transform")) return { ...b, y: b.y + 3, b: b.b - 3 }; const c = getComputedStyle(t); pen.font = `${c.fontWeight} ${c.fontSize} ${c.fontFamily}`; const q = pen.measureText(t.textContent); return { ...b, y: y - q.actualBoundingBoxAscent, b: y + q.actualBoundingBoxDescent }; };
  const texts = [...svg.querySelectorAll("text")].filter((t) => t.ownerSVGElement === svg).map((t) => { const b = m(t); return { t, s: t.textContent, b, l: letters(t, b) }; }).filter((x) => x.s.trim());
  const clear = (r) => ["none", "transparent"].includes(r.getAttribute("fill") || "");
  const rects = [...svg.querySelectorAll("rect")].filter((r) => r.ownerSVGElement === svg && r.width.baseVal.value > 20 && (!clear(r) || r.classList.contains("free"))).map((r) => ({ r, b: m(r) }));
  const after = (a, b) => b.compareDocumentPosition(a) & 4; // a is drawn after b
  // Filled shapes drawn with the pen straight into the picture, and what they cover.
  const shapes = [...svg.querySelectorAll("path[fill]")].filter((e) => e.ownerSVGElement === svg && !clear(e)); const holds = (e, x, y) => { const t = e.transform.baseVal.consolidate(); return e.isPointInFill(t ? new DOMPoint(x, y).matrixTransform(t.matrix.inverse()) : new DOMPoint(x, y)); };
  for (const a of texts) {
    if (a.b.x < 8 || a.b.r > 1592 || a.b.y < vb.y - 2 || a.b.b > vb.y + vb.height + 2) bad.push(`outside the picture: "${a.s}"`);
    for (const { r, b } of rects) {
      if (!(a.b.x < b.r && a.b.r > b.x && a.b.y + 4 < b.b && a.b.b - 5 > b.y)) continue;
      const inside = a.b.x >= b.x + 5 && a.b.r <= b.r - 5 && a.b.y + 4 >= b.y && a.b.b - 5 <= b.b;
      if (!inside || (after(r, a.t) && !clear(r))) bad.push(`words over a box edge: "${a.s}" on the box at ${Math.round(b.x)},${Math.round(b.y)} (${Math.round(b.w)}x${Math.round(b.h)}), ${Math.round(Math.max(b.x + 5 - a.b.x, a.b.r - b.r + 5, 0))} too wide`);
    }
  }
  for (let i = 0; i < texts.length; i += 1) for (let j = i + 1; j < texts.length; j += 1) { const a = texts[i].b, b = texts[j].b; if (a.x < b.r - 1 && a.r > b.x + 1 && a.y + 5 < b.b - 5 && a.b - 5 > b.y + 5) bad.push(`words touch: "${texts[i].s}" and "${texts[j].s}"`); }
  for (const b of svg.querySelectorAll(".bracket")) { const q = m(b); for (const a of texts) if (a.b.b < q.b && a.b.b > q.y - 24 && a.b.x > q.x && a.b.x < q.x + 60 && a.b.r > q.r + 2) bad.push(`heading is longer than its bracket: "${a.s}"`); }
  const box4 = (e) => ({ x: e.x.baseVal.value, y: e.y.baseVal.value, r: e.x.baseVal.value + e.width.baseVal.value, b: e.y.baseVal.value + e.height.baseVal.value });
  const pics = [...svg.querySelectorAll(":scope > svg, :scope > a > svg")].filter((e) => !e.classList.contains("cue")).map((e) => ({ e, b: box4(e), n: `${e.dataset.n || e.getAttribute("class") || "picture"} at ${Math.round(e.x.baseVal.value)},${Math.round(e.y.baseVal.value)}` }));
  // What is really drawn inside a picture, stroke by stroke: its empty corners may be used.
  const S = svg.getBoundingClientRect(), z = S.width / vb.width; for (const p of pics) { const leaves = p.e.matches(".art, .face") ? [...p.e.querySelectorAll("path, rect, circle, text")].filter((x) => !x.closest("clipPath") && !x.hasAttribute("clip-path")) : []; p.ink = leaves.length ? leaves.map((x) => { const q = x.getBoundingClientRect(); return { x: (q.left - S.left) / z, y: vb.y + (q.top - S.top) / z, r: (q.right - S.left) / z, b: vb.y + (q.bottom - S.top) / z }; }) : [p.b]; }
  const meet = (a, b, g) => a.x < b.r - g && a.r > b.x + g && a.y < b.b - g && a.b > b.y + g;
  for (const p of pics) {
    if (p.b.x < 4 || p.b.r > 1596 || p.b.y < vb.y || p.b.b > vb.y + vb.height) bad.push(`drawing outside the picture: ${p.n}`);
    for (const a of texts) if (p.ink.some((q) => meet({ ...a.b, y: a.b.y + 6, b: a.b.b - 6 }, q, 2))) bad.push(`words on a drawing: "${a.s}" on ${p.n}`);
    for (const { r, b } of rects) { if (clear(r) || after(r, p.e)) continue; if (p.b.x < b.r && p.b.r > b.x && p.b.y < b.b && p.b.b > b.y && !(p.b.x >= b.x + 3 && p.b.r <= b.r - 3 && p.b.y >= b.y + 3 && p.b.b <= b.b - 3)) bad.push(`drawing over a box edge: ${p.n}, box at ${Math.round(b.x)},${Math.round(b.y)}`); }
  }
  for (const c of svg.querySelectorAll(".cue")) { const b = box4(c); for (const p of pics) if (p.ink.some((q) => meet(b, q, 0))) bad.push(`corner arrow on a drawing: ${p.n}`); for (const t of texts) if (b.x < t.b.r && b.r > t.b.x && b.y < t.b.b - 5 && b.b > t.b.y + 5) bad.push(`corner arrow on words: "${t.s}"`); }
  for (let i = 0; i < pics.length; i += 1) for (let j = i + 1; j < pics.length; j += 1) { const a = pics[i].b, b = pics[j].b; if (meet(a, b, 1) && pics[i].ink.some((q) => pics[j].ink.some((t) => meet(q, t, 2)))) bad.push(`drawings touch: ${pics[i].n} and ${pics[j].n}`); }
  const heads = pics.filter((p) => p.e.classList.contains("face"));
  const covered = (p, w) => heads.some(({ e, b }) => after(e, w) && Math.hypot(p.x - (b.x + b.r) / 2, p.y - (b.y + b.b) / 2) <= (b.r - b.x) / 2) || shapes.some((e) => after(e, w) && holds(e, p.x, p.y)) || rects.some(({ r, b }) => !clear(r) && p.x >= b.x && p.x <= b.r && p.y >= b.y && p.y <= b.b && after(r, w));
  for (const w of [...svg.querySelectorAll("path.wire, path.wall, path.pn")].filter((e) => e.ownerSVGElement === svg)) {
    const len = w.getTotalLength(); const hit = new Set();
    if (!w.classList.contains("pn")) for (const [end, name] of [[0, "start"], [len, "end"]]) { const p = w.getPointAtLength(end); for (const { r, b } of rects) if (!clear(r) && after(r, w) && p.x > b.x + 4 && p.x < b.r - 4 && p.y > b.y + 4 && p.y < b.b - 4) bad.push(`the ${name} of an arrow is hidden: ${Math.round(p.x)},${Math.round(p.y)} is under the box at ${Math.round(b.x)},${Math.round(b.y)}. Draw the box first, then the arrow`); }
    for (let k = 0; k <= len; k += 3) { const p = w.getPointAtLength(k);
      for (const a of texts) if (p.x > a.b.x - 2 && p.x < a.b.r + 2 && p.y > a.l.y - 1 && p.y < a.l.b + 1) {
        if (!covered(p, w)) hit.add(`"${a.s}" at ${Math.round(a.b.x)},${Math.round(a.l.b)}`);
      } }
    hit.forEach((s) => bad.push(`line through words: ${s}`));
  }
  // Not wrong, but worth a look: signs that the picture was put together instead of drawn.
  const notes = []; const own = pics.filter((p) => p.e.classList.contains("art")), found = pics.filter((p) => p.e.classList.contains("found") && p.b.r - p.b.x > 30);
  for (const a of texts) { const y = (a.b.y + a.b.b) / 2; for (const e of shapes) { if (!after(a.t, e)) continue; const n = [0.02, 0.25, 0.5, 0.75, 0.98].filter((u) => holds(e, a.b.x + a.b.w * u, y)).length; if (n && n < 5) notes.push(`"${a.s}" runs over the edge of a drawn shape`); } }
  if (found.length && found.length >= own.length) notes.push(`${found.length} of ${found.length + own.length} pictures are icons somebody else drew (${[...new Set(found.map((p) => p.e.dataset.n))].join(", ")}). Draw the ones the story is about`);
  const uses = {}; own.concat(found).filter((p) => p.e.dataset.n !== "a drawing").forEach((p) => { uses[p.e.dataset.n] = (uses[p.e.dataset.n] || 0) + 1; }); for (const [n, k] of Object.entries(uses)) if (k > 2) notes.push(`"${n}" is there ${k} times. Are they the same thing? If not, each needs its own picture`);
  const ink = texts.map((a) => a.b).concat(rects.map((q) => q.b), pics.flatMap((p) => p.ink), [...svg.querySelectorAll("path.pn, path.wire")].filter((e) => e.ownerSVGElement === svg).map(m)); const air = [Math.min(...ink.map((q) => q.y)) - vb.y, vb.y + vb.height - Math.max(...ink.map((q) => q.b))].map(Math.round);
  if (air[0] > 70) notes.push(`${air[0]} empty units above the drawing: give the picture top: ${Math.round(vb.y + air[0] - 24)}, and make height smaller by as much`); if (air[1] > 70) notes.push(`${air[1]} empty units below the drawing: make height smaller`);
  const sizes = {}; svg.querySelectorAll("rect.free, .sk").forEach((e) => { if (e.ownerSVGElement !== svg || !e.classList.contains("sk")) return; const r = e.previousElementSibling; if (r && r.tagName === "rect" && r.width.baseVal.value > 120 && r.height.baseVal.value > 80) { const k = `${Math.round(r.width.baseVal.value)}x${Math.round(r.height.baseVal.value)}`; sizes[k] = (sizes[k] || 0) + 1; } }); for (const [k, n] of Object.entries(sizes)) if (n > 4) notes.push(`${n} boxes of the same size (${k}): a grid of cards. Which one matters most? Make that one bigger, or draw things instead of boxes`);
  return { bad: [...new Set(bad)], notes: [...new Set(notes)] };
}
function auditPage() {
  const bad = []; const box = document.querySelector(".scroll"); const h1 = document.querySelector("h1").getBoundingClientRect(); const mark = document.querySelector(".logo, .switch"); const edge = mark ? mark.getBoundingClientRect().left : innerWidth;
  if (innerWidth > 880) {
    if (document.documentElement.scrollHeight > innerHeight + 1) bad.push(`page is taller than the screen (${document.documentElement.scrollHeight} of ${innerHeight})`);
    if (box.scrollHeight > box.clientHeight + 1 || box.scrollWidth > box.clientWidth + 1) bad.push(`picture doesn't fit the screen: ${box.scrollWidth}x${box.scrollHeight} in ${box.clientWidth}x${box.clientHeight}`);
  }
  if (h1.right > edge - 8 || h1.height > 64) bad.push("the title is too long for the header");
  if (document.documentElement.scrollWidth > innerWidth) bad.push(`page scrolls sideways (${document.documentElement.scrollWidth} of ${innerWidth})`);
  return bad;
}

const b = await launch();
try {
  const first = await b.page({ width: 1600, height: 1000 }); await first.goto(url); first.errors.forEach((e) => say("page", e));
  const { ids, forks } = await first.eval(() => ({ ids: ORDER.map((id) => [id, POSTERS[id].only || ""]), forks: LIST.map((v) => v.id) })); await first.close();
  const only = opt.only && opt.only.split(","); const jobs = [];
  for (const [id, lone] of ids) { if (only && !only.includes(id)) continue; for (const v of (forks.length ? forks : [""]).filter((x) => !lone || x === lone)) for (const [w, h] of [[1600, 1000], [1920, 1080], [1440, 790], [1280, 720], [820, 1100], [390, 844]]) jobs.push([id, v, w, h]); }
  jobs.sort((x, y) => y[2] - x[2]);
  await Promise.all(Array.from({ length: 4 }, async () => {
    const p = await b.page({ width: 1600, height: 1000, reduced: true }); await p.goto(url); let j;
    while ((j = jobs.shift())) {
      const [id, v, w, h] = j; const tag = `${id}${v ? `-${v}` : ""}`; await p.turn(`#/${id}${v ? `/${v}` : ""}`, w, h, w === 1600 ? 1.25 : 1);
      if (await p.eval(() => document.querySelector(".poster").dataset.id) !== id) { say(tag, "did not open"); continue; }
      if (w === 1600) { const r = await p.eval(auditSketch); r.bad.forEach((x) => say(tag, x)); r.notes.forEach((x) => look.add(`${tag}: ${x}`)); } for (const x of await p.eval(auditPage)) say(`${tag} at ${w}x${h}`, x);
      if (w === 1600 || w === 390) await p.shot(join(out, `${tag}-${w}.png`));
    }
    p.errors.forEach((e) => broken.add(e));
  }));
  broken.forEach((e) => say("page", e));
} finally { await b.close(); }
if (look.size) console.log(`\nNot wrong, but look again:\n${[...look].join("\n")}\n`);
console.log(count ? `${count} to fix. Pictures in ${out}` : `Clean. Now look at the pictures yourself: ${out}`); process.exitCode = count ? 1 : 0;
