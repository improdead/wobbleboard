// Draws every picture and reports what a careful eye would: words over an edge, touching words, a line through a name,
// something cut off, a page that doesn't fit the screen, letters too small to read.
//   node check.mjs <folder> [--out shots] [--only overview,attack] [--width 1200]
// Works on a sketch folder (index.html) and an isometric one (figure.html). Exit code 1 when anything is wrong.
import { existsSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { launch } from "./browser.mjs";
const args = process.argv.slice(2); const opt = {}; const rest = [];
for (let i = 0; i < args.length; i += 1) if (args[i].startsWith("--")) opt[args[i].slice(2)] = args[(i += 1)]; else rest.push(args[i]);
const dir = resolve(rest[0] || "."); const out = resolve(opt.out || join(dir, "shots")); mkdirSync(out, { recursive: true });
const page = ["index.html", "figure.html"].map((n) => join(dir, n)).find(existsSync);
if (!page) { console.log(`No index.html or figure.html in ${dir}`); process.exit(1); }
const url = pathToFileURL(page).href; let count = 0; const say = (where, what) => { count += 1; console.log(`${where}: ${what}`); };

/* ---------------------------------------------------------------- sketch */
function auditSketch() {
  const bad = []; const svg = document.querySelector(".pic"); const vb = svg.viewBox.baseVal;
  const m = (el) => { const b = el.getBBox(); return { x: b.x, y: b.y, r: b.x + b.width, b: b.y + b.height, w: b.width, h: b.height }; };
  const texts = [...svg.querySelectorAll("text")].filter((t) => t.ownerSVGElement === svg).map((t) => ({ t, s: t.textContent, b: m(t) })).filter((x) => x.s.trim());
  const rects = [...svg.querySelectorAll("rect")].filter((r) => r.ownerSVGElement === svg && r.width.baseVal.value > 20).map((r) => ({ r, b: m(r) }));
  const after = (a, b) => b.compareDocumentPosition(a) & 4; // a is drawn after b
  for (const a of texts) {
    if (a.b.x < 8 || a.b.r > 1592 || a.b.y < vb.y - 2 || a.b.b > vb.y + vb.height + 2) bad.push(`outside the picture: "${a.s}"`);
    for (const { r, b } of rects) {
      if (!(a.b.x < b.r && a.b.r > b.x && a.b.y + 4 < b.b && a.b.b - 5 > b.y)) continue;
      const inside = a.b.x >= b.x + 5 && a.b.r <= b.r - 5 && a.b.y + 4 >= b.y && a.b.b - 5 <= b.b;
      if (!inside || (after(r, a.t) && r.getAttribute("fill") !== "none")) bad.push(`words over a box edge: "${a.s}" on the box at ${Math.round(b.x)},${Math.round(b.y)} (${Math.round(b.w)}x${Math.round(b.h)}), ${Math.round(Math.max(b.x + 5 - a.b.x, a.b.r - b.r + 5, 0))} too wide`);
    }
  }
  for (let i = 0; i < texts.length; i += 1) for (let j = i + 1; j < texts.length; j += 1) { const a = texts[i].b, b = texts[j].b; if (a.x < b.r - 1 && a.r > b.x + 1 && a.y + 5 < b.b - 5 && a.b - 5 > b.y + 5) bad.push(`words touch: "${texts[i].s}" and "${texts[j].s}"`); }
  for (const b of svg.querySelectorAll(".bracket")) { const q = m(b); for (const a of texts) if (a.b.b < q.b && a.b.b > q.y - 24 && a.b.x > q.x && a.b.x < q.x + 60 && a.b.r > q.r + 2) bad.push(`heading is longer than its bracket: "${a.s}"`); }
  const box4 = (e) => ({ x: e.x.baseVal.value, y: e.y.baseVal.value, r: e.x.baseVal.value + e.width.baseVal.value, b: e.y.baseVal.value + e.height.baseVal.value });
  const pics = [...svg.querySelectorAll(":scope > svg, :scope > a > svg")].filter((e) => !e.classList.contains("cue")).map((e) => ({ e, b: box4(e), n: `${e.getAttribute("aria-label") || e.getAttribute("class") || "icon"} at ${Math.round(e.x.baseVal.value)},${Math.round(e.y.baseVal.value)}` }));
  for (const p of pics) {
    if (p.b.x < 4 || p.b.r > 1596 || p.b.y < vb.y || p.b.b > vb.y + vb.height) bad.push(`drawing outside the picture: ${p.n}`);
    for (const a of texts) if (a.b.x < p.b.r - 2 && a.b.r > p.b.x + 2 && a.b.y + 6 < p.b.b - 2 && a.b.b - 6 > p.b.y + 2) bad.push(`words on a drawing: "${a.s}" on ${p.n}`);
    for (const { r, b } of rects) { if (r.getAttribute("fill") === "none" || after(r, p.e)) continue; if (p.b.x < b.r && p.b.r > b.x && p.b.y < b.b && p.b.b > b.y && !(p.b.x >= b.x + 3 && p.b.r <= b.r - 3 && p.b.y >= b.y + 3 && p.b.b <= b.b - 3)) bad.push(`drawing over a box edge: ${p.n}, box at ${Math.round(b.x)},${Math.round(b.y)}`); }
  }
  for (const c of svg.querySelectorAll(".cue")) { const b = box4(c); for (const p of pics) if (b.x < p.b.r && b.r > p.b.x && b.y < p.b.b && b.b > p.b.y) bad.push(`corner arrow on a drawing: ${p.n}`); for (const t of texts) if (b.x < t.b.r && b.r > t.b.x && b.y < t.b.b - 5 && b.b > t.b.y + 5) bad.push(`corner arrow on words: "${t.s}"`); }
  for (let i = 0; i < pics.length; i += 1) for (let j = i + 1; j < pics.length; j += 1) { const a = pics[i].b, b = pics[j].b; if (a.x < b.r - 1 && a.r > b.x + 1 && a.y < b.b - 1 && a.b > b.y + 1) bad.push(`drawings touch: ${pics[i].n} and ${pics[j].n}`); }
  const rounds = [...svg.querySelectorAll("circle")].filter((c) => c.ownerSVGElement === svg);
  for (const w of [...svg.querySelectorAll("path.wire, path.wall")].filter((e) => e.ownerSVGElement === svg)) {
    const len = w.getTotalLength(); const hit = new Set();
    for (const [end, name] of [[0, "start"], [len, "end"]]) { const p = w.getPointAtLength(end); for (const { r, b } of rects) if (r.getAttribute("fill") !== "none" && after(r, w) && p.x > b.x + 4 && p.x < b.r - 4 && p.y > b.y + 4 && p.y < b.b - 4) bad.push(`the ${name} of an arrow is hidden: ${Math.round(p.x)},${Math.round(p.y)} is under the box at ${Math.round(b.x)},${Math.round(b.y)}. Draw the box first, then the arrow`); }
    for (let k = 0; k <= len; k += 3) { const p = w.getPointAtLength(k);
      for (const a of texts) if (p.x > a.b.x - 2 && p.x < a.b.r + 2 && p.y > a.b.y + 3 && p.y < a.b.b - 3) {
        const covered = rounds.some((c) => Math.hypot(p.x - c.cx.baseVal.value, p.y - c.cy.baseVal.value) <= c.r.baseVal.value && after(c, w)) || rects.some(({ r, b }) => r.getAttribute("fill") !== "none" && p.x >= b.x && p.x <= b.r && p.y >= b.y && p.y <= b.b && after(r, w));
        if (!covered) hit.add(a.s);
      } }
    hit.forEach((s) => bad.push(`line through words: "${s}"`));
  }
  return [...new Set(bad)];
}
function auditPage() {
  const bad = []; const box = document.querySelector(".scroll"); const h1 = document.querySelector("h1").getBoundingClientRect(); const logo = document.querySelector(".logo").getBoundingClientRect();
  if (innerWidth > 880) {
    if (document.documentElement.scrollHeight > innerHeight + 1) bad.push(`page is taller than the screen (${document.documentElement.scrollHeight} of ${innerHeight})`);
    if (box.scrollHeight > box.clientHeight + 1 || box.scrollWidth > box.clientWidth + 1) bad.push(`picture doesn't fit the screen: ${box.scrollWidth}x${box.scrollHeight} in ${box.clientWidth}x${box.clientHeight}`);
  }
  if (h1.right > logo.left - 8 || h1.height > 64) bad.push("the title is too long for the header");
  if (document.documentElement.scrollWidth > innerWidth) bad.push(`page scrolls sideways (${document.documentElement.scrollWidth} of ${innerWidth})`);
  return bad;
}

/* ------------------------------------------------------------- isometric */
// Reads the picture the way the screen paints it: for points along every name, what is on top of it and what is under it.
function auditIso(want) {
  const bad = []; const svg = document.querySelector("svg.iso"); const vb = svg.viewBox.baseVal; const R = svg.getBoundingClientRect(); const k = R.width / vb.width;
  const css = document.createElement("style"); css.textContent = "svg.iso text{pointer-events:bounding-box!important}svg.iso [data-quiet],svg.iso [data-quiet] *{pointer-events:none!important}"; document.head.append(css);
  const cx = (e) => { const g = e.closest("[data-solid]"); return g ? g.dataset.solid || "a solid" : ""; };
  const texts = [...svg.querySelectorAll("text")].filter((t) => t.textContent.trim()); const say = (t) => `"${t.textContent}"`; let small = [1e9, ""];
  for (const t of texts) {
    const b = t.getBBox(), m = t.getScreenCTM(), fs = Number(t.getAttribute("font-size") || 12); const at = (u, v) => { const p = new DOMPoint(b.x + b.width * u, b.y + b.height * v).matrixTransform(m); return [p.x, p.y]; };
    const size = fs * Math.hypot(m.a, m.b) / k * (want / vb.width); if (size < small[0]) small = [size, t.textContent];
    const on = new Set(), under = new Set(), over = new Set(); let out = false;
    const n = Math.max(4, Math.ceil(b.width / 5));
    for (const v of [0.34, 0.52, 0.72]) for (let i = 0; i <= n; i += 1) {
      const [x, y] = at(0.01 + (0.98 * i) / n, v); if (x < R.left + 4 || x > R.right - 4 || y < R.top + 4 || y > R.bottom - 4) { out = true; continue; }
      const stack = document.elementsFromPoint(x, y).filter((e) => svg.contains(e) && e !== svg); const me = stack.indexOf(t); if (me < 0) continue;
      stack.slice(0, me).forEach((e) => (e.tagName === "text" ? over.add(say(e)) : e.hasAttribute("data-wire") ? over.add("a wire") : over.add(cx(e) || "a mark")));
      const below = stack.slice(me + 1); const wireUnder = below.find((e) => e.hasAttribute("data-wire")); const face = below.find((e) => e.tagName !== "text" && !e.hasAttribute("data-wire") && getComputedStyle(e).fill !== "none");
      if (wireUnder && below.indexOf(wireUnder) < below.indexOf(face)) under.add("wire"); if (face) on.add(face);
    }
    if (out) bad.push(`outside the picture: ${say(t)}`);
    over.forEach((o) => bad.push(`${say(t)} is covered by ${o}`)); if (under.size) bad.push(`a wire runs through ${say(t)}`);
    const solids = new Set([...on].map(cx).filter(Boolean)); if (on.size > 1) bad.push(`${say(t)} runs over an edge${solids.size ? ` onto ${[...solids].join(", ")}` : ""}: it needs a longer plate, a shorter name or a bigger step`);
  }
  // Two names in one line need a clear gap, or they read as one.
  const flat = texts.map((t) => { const m = t.transform.baseVal.consolidate()?.matrix; const b = t.getBBox(); return { t, b, fs: Number(t.getAttribute("font-size")), m: m || svg.createSVGMatrix().translate(0, 0) }; });
  for (const p of flat) for (const q of flat) { if (p === q || ["a", "b", "c", "d"].some((x) => Math.abs(p.m[x] - q.m[x]) > 0.01)) continue; const o = new DOMPoint(q.b.x, q.b.y + q.b.height).matrixTransform(p.m.inverse().multiply(q.m)); const gap = o.x - (p.b.x + p.b.width); if (Math.abs(o.y - p.b.y - p.b.height) < 3 && gap > -p.b.width && gap < 0.95 * p.fs && o.x > p.b.x) bad.push(`${say(p.t)} and ${say(q.t)} read as one line: shorten one, or make the step bigger`); }
  // A wire in the air may end on a solid, but not cross another one.
  for (const w of svg.querySelectorAll("path[data-wire]")) {
    const len = w.getTotalLength(), m = w.getScreenCTM(); const crossed = new Map();
    for (let s = 14; s < len - 14; s += 4) { const q = w.getPointAtLength(s), p = new DOMPoint(q.x, q.y).matrixTransform(m); const stack = document.elementsFromPoint(p.x, p.y); const me = stack.indexOf(w); if (me < 0) continue; const g = stack.slice(me + 1).find((e) => svg.contains(e) && e.tagName !== "text" && !e.hasAttribute("data-wire")); const c = g && cx(g); if (c) crossed.set(c, (crossed.get(c) || 0) + 4); }
    crossed.forEach((v, c) => { if (v > 12) bad.push(`a wire crosses ${c}: go around it, or draw it with f.under so it passes behind`); });
  }
  // Both ends of a wire have to touch something: a solid, a plate or another wire.
  for (const w of svg.querySelectorAll("path[data-wire]")) {
    const len = w.getTotalLength(), m = w.getScreenCTM();
    for (const [s, which] of [[0, "starts"], [len, "ends"]]) {
      const q = w.getPointAtLength(s), hit = [[0, 0], [2, 0], [-2, 0], [0, 2], [0, -2], [3, 3], [-3, 3], [3, -3], [-3, -3], [0, 5], [5, 0], [-5, 0], [0, -5]].some(([dx, dy]) => { const p = new DOMPoint(q.x + dx, q.y + dy).matrixTransform(m); return document.elementsFromPoint(p.x, p.y).some((e) => e !== w && svg.contains(e) && e !== svg && e.tagName !== "text" && !e.hasAttribute("data-paper")); });
      if (!hit) bad.push(`a wire ${which} in the air at ${Math.round(q.x)},${Math.round(q.y)}`);
    }
  }
  for (const g of svg.querySelectorAll("[data-solid]")) { const r = g.getBoundingClientRect(); if (r.left < R.left || r.right > R.right || r.top < R.top || r.bottom > R.bottom) bad.push(`cut off: ${g.dataset.solid || "a solid"}`); }
  css.remove(); const seen = [...svg.querySelectorAll("polygon, [data-wire]")].map((e) => e.getBoundingClientRect()); const L = Math.min(...seen.map((r) => r.left)), T = Math.min(...seen.map((r) => r.top)), X = Math.max(...seen.map((r) => r.right)), Y = Math.max(...seen.map((r) => r.bottom));
  return { bad: [...new Set(bad)], small, margins: [L - R.left, T - R.top, R.right - X, R.bottom - Y].map((v) => Math.round(v / k)), size: [vb.width, vb.height] };
}

const b = await launch();
try {
  if (page.endsWith("index.html")) {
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
        if (w === 1600) for (const x of await p.eval(auditSketch)) say(tag, x); for (const x of await p.eval(auditPage)) say(`${tag} at ${w}x${h}`, x);
        if (w === 1600 || w === 390) await p.shot(join(out, `${tag}-${w}.png`));
      }
      p.errors.forEach((e) => say("page", e));
    }));
  } else {
    const p = await b.page({ width: 1600, height: 1200, scale: 1.5 }); await p.goto(url); p.errors.forEach((e) => say("page", e));
    const box = await p.eval(() => { const s = document.querySelector("svg.iso").viewBox.baseVal; return [s.width, s.height]; }); await p.size(box[0], box[1]); await p.wait(80);
    const want = Number(opt.width || 1200); const r = await p.eval(auditIso, want); r.bad.forEach((x) => say("figure", x));
    if (r.small[0] < 8) say("figure", `smallest letters are ${r.small[0].toFixed(1)}px when shown ${want}px wide ("${r.small[1]}"): 8px is the least that reads`);
    await p.shot(join(out, "figure.png")); console.log(`space around the drawing: left ${r.margins[0]}, top ${r.margins[1]}, right ${r.margins[2]}, bottom ${r.margins[3]} of ${r.size.join("x")}; smallest letters ${r.small[0].toFixed(1)}px at ${want}px wide`);
    const q = await b.page({ width: 390, height: 844, scale: 2 }); await q.goto(url); if (await q.eval(() => document.documentElement.scrollWidth > innerWidth)) say("figure at 390", "the page itself scrolls sideways"); await q.shot(join(out, "figure-390.png"));
  }
} finally { await b.close(); }
console.log(count ? `${count} to fix. Pictures in ${out}` : `Clean. Now look at the pictures yourself: ${out}`); process.exitCode = count ? 1 : 0;
