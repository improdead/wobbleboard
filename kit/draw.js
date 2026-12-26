/* The pen. Every picture is one SVG, 1600 units wide, and everything in it is drawn with the same slightly shaky hand.
   There is no box of ready-made pictures: `pen` turns any path into a hand-drawn line, and the rest is built on it.
   references/drawing.md explains each tool. */
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
// A colour by its name in look.js (or ink, sub, faint, edge, panel, area, zone), or any CSS colour as it is.
const T = (n) => (/^[a-z]\w*$/i.test(n) && !["none", "transparent", "currentColor", "white", "black"].includes(n) ? `var(--${n})` : n);
const PALETTE = { main: LOOK.main, green: LOOK.green, red: LOOK.red, amber: LOOK.amber, ...LOOK.colors };
for (const n of Object.keys(PALETTE)) if (/^(ink|sub|faint|edge|panel|area|zone|bg|rule|focus)$/.test(n)) throw new Error(`"${n}" in look.js is a name the pen already uses. Call that colour something else.`);
for (const [n, c] of Object.entries(PALETTE)) for (const [k, v] of [["", c], ["Box", `color-mix(in srgb, ${c} 9%, #fff)`], ["Text", `color-mix(in srgb, ${c} 76%, #000)`]]) document.documentElement.style.setProperty(`--${n}${k}`, v);
document.documentElement.style.setProperty("--bg", LOOK.paper); document.documentElement.style.setProperty("--area", `color-mix(in srgb, ${LOOK.paper} 97%, #000)`);

// The chosen variant (an optional switch in the header, see VARIANTS in posters.js). The address keeps it: #/setup, or #/setup/aws.
const variants = () => (typeof VARIANTS === "undefined" ? [] : VARIANTS.list);
let V = { id: "" };
const href = (id, v = V.id) => `#/${id}${!v || v === (variants()[0] || {}).id ? "" : `/${v}`}`;
// Handwriting runs smaller than Geist, so sizes given in Geist terms are scaled up.
const HAND = 1.2;
// The same shape always gets the same wobble, so nothing moves between two draws.
function wobble(...n) {
  let a = n.reduce((h, v) => Math.imul(h ^ Math.round(v * 7), 2654435761), 1234567) >>> 0;
  return (s) => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((((t ^ (t >>> 14)) >>> 0) / 4294967296) - 0.5) * 2 * s; };
}
const P = (n) => n.toFixed(1);
const codes = (s) => [...s].map((c) => c.charCodeAt(0)).filter((_, i, a) => i % Math.ceil(a.length / 40) === 0);

/* Reads shapes the browser understands (paths, circles, rects) as points, so they can be drawn again by hand. */
const bench = document.createElementNS("http://www.w3.org/2000/svg", "svg"); bench.setAttribute("style", "position:absolute;width:0;height:0;visibility:hidden;color:rgb(1,2,3)"); document.documentElement.append(bench);
function strokesOf(markup, step) {
  bench.innerHTML = markup; const out = [];
  for (const el of bench.querySelectorAll("path,circle,ellipse,rect,line,polyline,polygon")) {
    const css = getComputedStyle(el); const own = { fill: css.fill }; const from = el.getCTM && bench.getCTM(); const m = from ? from.inverse().multiply(el.getCTM()) : null;
    const read = (e) => { const L = e.getTotalLength(); if (!(L > 0)) return []; const n = Math.max(2, Math.ceil(L / step)); return Array.from({ length: n + 1 }, (_, i) => { const p = e.getPointAtLength((L * i) / n); const q = m ? new DOMPoint(p.x, p.y).matrixTransform(m) : p; return [q.x, q.y]; }); };
    if (el.tagName !== "path") { out.push({ ...own, pts: read(el) }); continue; }
    // One line per "pen down". A relative m starts where the line before it ended.
    let at = [0, 0]; for (const bit of (el.getAttribute("d") || "").split(/(?=[Mm])/).filter((x) => x.trim())) {
      const e = document.createElementNS("http://www.w3.org/2000/svg", "path"); e.setAttribute("d", bit[0] === "m" ? `M${at[0]},${at[1]}${bit}` : bit); bench.append(e);
      const L = e.getTotalLength(); const q = e.getPointAtLength(L); at = [q.x, q.y]; if (L > 0) out.push({ ...own, pts: read(e) }); e.remove();
    }
  }
  bench.innerHTML = ""; return out;
}
/** Points as a hand would follow them: a slow drift, soft corners, and a closed line that runs a little past its start. */
function follow(pts, amp, j) {
  const first = pts[0], last = pts[pts.length - 1]; const closed = pts.length > 6 && Math.hypot(first[0] - last[0], first[1] - last[1]) < 0.6; const list = closed ? [...pts, ...pts.slice(1, 3)] : pts;
  const whole = list.reduce((n, p, i) => n + (i ? Math.hypot(p[0] - list[i - 1][0], p[1] - list[i - 1][1]) : 0), 0); const every = Math.max(8, whole / 7);
  let len = 0; let a = [j(amp), j(amp)], b = [j(amp), j(amp)], from = 0;
  const q = list.map((p, i) => { if (i) len += Math.hypot(p[0] - list[i - 1][0], p[1] - list[i - 1][1]); while (len - from > every) { from += every; a = b; b = [j(amp), j(amp)]; } const t = (len - from) / every, s = t * t * (3 - 2 * t); return [p[0] + a[0] + (b[0] - a[0]) * s, p[1] + a[1] + (b[1] - a[1]) * s]; });
  let d = `M${P(q[0][0])},${P(q[0][1])}`; for (let i = 1; i < q.length - 1; i += 1) d += ` Q${P(q[i][0])},${P(q[i][1])} ${P((q[i][0] + q[i + 1][0]) / 2)},${P((q[i][1] + q[i + 1][1]) / 2)}`;
  return `${d} L${P(q[q.length - 1][0])},${P(q[q.length - 1][1])}`;
}

/** K is how much bigger the drawing is shown than it was drawn. The pen keeps its width, as a real one does. */
function Draw(K = 1) {
  const pw = (v) => +(v / (K < 1 ? Math.sqrt(K) : K)).toFixed(2); const o = [];
  const d = { out: o };
  const areas = [];
  // What is behind a label, so its little gap in the line has the right colour.
  const behind = (x, y) => (areas.filter((a) => x > a[0] && x < a[0] + a[2] && y > a[1] && y < a[1] + a[3]).pop() || [0, 0, 0, 0, "bg"])[4];

  d.text = (x, y, s, { size = 17, w = 400, fill = "ink", a = "start", mono = false } = {}) =>
    o.push(`<text x="${x}" y="${y}" xml:space="preserve" class="${mono ? "m" : "g"}" font-size="${mono ? size : P(size * HAND * (w >= 600 ? 1.06 : 1))}" fill="${T(fill)}" text-anchor="${a}">${esc(s)}</text>`);

  /* ------------------------------------------------------------ the pen */
  const hatched = (id, x, y, w, h, c) => { const j = wobble(x, y, w, h); const lean = h * 0.6; let p = ""; for (let s = -lean; s < w; s += 14 / Math.max(1, K)) p += `M${P(x + s + j(1))},${P(y + h)} L${P(x + s + lean + j(1))},${P(y)} `; return `<path clip-path="url(#${id})" d="${p}" stroke="${T(c)}" stroke-width="${pw(1.2)}" stroke-linecap="round" opacity=".2"/>`; };
  const tip = (pts, c, sw, j) => {
    const L = Math.max(1, sw / 2.4); const e = pts[pts.length - 1]; let k = pts.length - 2; while (k > 0 && Math.hypot(e[0] - pts[k][0], e[1] - pts[k][1]) < 7 * L) k -= 1; const a = Math.atan2(e[1] - pts[k][1], e[0] - pts[k][0]);
    const arm = (t) => `M${P(e[0] - Math.cos(a + t) * 11 * L)},${P(e[1] - Math.sin(a + t) * 11 * L)} Q${P(e[0] - Math.cos(a + t) * 5 * L + j(0.8))},${P(e[1] - Math.sin(a + t) * 5 * L + j(0.8))} ${P(e[0])},${P(e[1])}`;
    return `<path d="${arm(0.45 + j(0.05))} ${arm(-0.45 + j(0.05))}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round"/>`;
  };
  /** Any SVG path, drawn by hand. at and k move and scale it. `once` leaves out the second, fainter pass. */
  d.pen = (path, { c = "ink", fill = "", hatch = "", sw = 1.7, dash = "", head = false, at = [0, 0], k = 1, once = false, amp = 0 } = {}) => {
    const put = `transform="translate(${at[0]} ${at[1]}) scale(${k})"`;
    if (fill) o.push(`<path d="${path}" ${put} fill="${T(fill)}"/>`);
    sw = pw(sw); const lines = strokesOf(`<path d="${path}"/>`, 2.6 / k / Math.max(1, K)).map((s) => s.pts.map(([x, y]) => [at[0] + x * k, at[1] + y * k]));
    if (hatch && lines.length) { const all = lines.flat(); const xs = all.map((p) => p[0]), ys = all.map((p) => p[1]); const x = Math.min(...xs), y = Math.min(...ys), w = Math.max(...xs) - x, h = Math.max(...ys) - y; const id = `h${Math.abs(codes(path + at).reduce((a, b) => Math.imul(a, 31) + b, 7))}`; o.push(`<clipPath id="${id}"><path d="${path}" ${put}/></clipPath>${hatched(id, x, y, w, h, hatch)}`); }
    if (c === "none") return;
    for (const pts of lines) {
      const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]); const big = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)); const a = (amp || Math.min(1.5, 0.35 + big * K * 0.012)) / K; const j = wobble(pts[0][0], pts[0][1], big, pts.length);
      o.push(`<path class="${head ? "wire" : "pn"}" d="${follow(pts, a, j)}" fill="none" stroke="${T(c)}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`);
      if (!dash && !once) o.push(`<path d="${follow(pts, a * 1.1, j)}" fill="none" stroke="${T(c)}" stroke-width="${(sw * 0.6).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/>`);
      if (head) o.push(tip(pts, T(c), sw, j));
    }
  };
  /** Straight strokes from point to point. */
  d.line = (pts, opt) => d.pen(pts.map(([x, y], i) => `${i ? "L" : "M"}${x},${y}`).join(" "), opt);
  /** One smooth line through points. `closed` joins the ends: a puddle, a cloud, a loaf. */
  d.curve = (pts, { closed = false, ...opt } = {}) => {
    const n = pts.length; const at = (i) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]); let s = `M${pts[0]}`;
    for (let i = 0; i < (closed ? n : n - 1); i += 1) { const [p, q, r, t] = [at(i - 1), at(i), at(i + 1), at(i + 2)]; s += ` C${P(q[0] + (r[0] - p[0]) / 6)},${P(q[1] + (r[1] - p[1]) / 6)} ${P(r[0] - (t[0] - q[0]) / 6)},${P(r[1] - (t[1] - q[1]) / 6)} ${P(r[0])},${P(r[1])}`; }
    d.pen(s + (closed ? " Z" : ""), opt);
  };
  d.oval = (x, y, rx, ry, opt) => d.pen(`M${x - rx},${y} A${rx},${ry} 0 1 1 ${x + rx},${y} A${rx},${ry} 0 1 1 ${x - rx},${y} Z`, opt);
  const ring = d.ring = (x, y, r, opt) => d.oval(x, y, r, r, opt);
  /** Words too small to read: a wavy line. */
  d.words = (x, y, w, { c = "faint", sw = 1.8 } = {}) => o.push(`<path d="M${x},${y} q${w * 0.25},-2 ${w * 0.5},0 t${w * 0.5},0" fill="none" stroke="${T(c)}" stroke-width="${pw(sw)}" stroke-linecap="round"/>`);
  d.dot = (x, y, r, c = "ink") => o.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="${T(c)}"/>`);

  const line = (x1, y1, x2, y2, j, r) => { const b = Math.min(2.6, Math.max(0.8, Math.hypot(x2 - x1, y2 - y1) * 0.01)) * r; return `M${P(x1 + j(r))},${P(y1 + j(r))} Q${P((x1 + x2) / 2 + j(b))},${P((y1 + y2) / 2 + j(b))} ${P(x2 + j(r))},${P(y2 + j(r))}`; };
  /** A box drawn in four strokes that cross at the corners. */
  d.rect = (x, y, w, h, { fill = "panel", c = "edge", r = 5, dash = "", sw = 1.7, cls = "", hatch = "" } = {}) => {
    const j = wobble(x, y, w, h); sw = pw(sw);
    o.push(`<rect${cls ? ` class="${cls}"` : ""} x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${T(fill)}"/>`);
    if (hatch) {
      let p = ""; const lean = h * 0.6;
      for (let s = -lean + 6; s < w; s += 14) {
        const t1 = Math.max(0, (3 - s) / lean); const t2 = Math.min(1, (w - 3 - s) / lean); if (t2 - t1 < 0.04) continue;
        p += `M${P(x + s + lean * t1 + j(1))},${P(y + h - 3 - (h - 6) * t1)} L${P(x + s + lean * t2 + j(1))},${P(y + h - 3 - (h - 6) * t2)} `;
      }
      o.push(`<path d="${p}" stroke="${T(hatch)}" stroke-width="${pw(1.2)}" stroke-linecap="round" opacity=".17"/>`);
    }
    if (c === "none") return;
    const S = [[x, y, x + w, y], [x + w, y, x + w, y + h], [x + w, y + h, x, y + h], [x, y + h, x, y]];
    const small = Math.min(1, 0.3 + (Math.min(w, h) * K) / 80) / K; const pass = (k) => S.map((q) => line(...q, j, k * small)).join(" ");
    o.push(`<path class="sk" d="${pass(1.6)}" fill="none" stroke="${T(c)}" stroke-width="${sw}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`);
    if (!dash) o.push(`<path class="sk" d="${pass(1.2)}" fill="none" stroke="${T(c)}" stroke-width="${sw * 0.62}" stroke-linecap="round" opacity=".55"/>`);
  };

  /* ------------------------------------------------------------ pictures */
  /** A picture by name, as big as fits in w x h, around its middle: your own drawing (art.js), or a logo or icon you added.
      Icons are drawn again by the pen, so they look like the rest. Returns [width, height]. */
  d.pic = (n, cx, cy, w, h = w, { c = "ink" } = {}) => {
    const art = Array.isArray(n) ? n : ART[n]; const got = FOUND[n];
    if (!art && !got) throw new Error(`There is no picture called "${n}". Draw it in art.js, or look for one: node find.mjs "${n}"`);
    const [vw, vh] = art || [got.box[2], got.box[3]]; const k = Math.min(w / vw, h / vh); const W = vw * k, H = vh * k; const at = `x="${P(cx - W / 2)}" y="${P(cy - H / 2)}" width="${P(W)}" height="${P(H)}"`; const label = Array.isArray(n) ? "a drawing" : n;
    if (art) { const a = Draw(k); art[2](a); o.push(`<svg class="art" data-n="${esc(label)}" ${at} viewBox="0 0 ${vw} ${vh}" overflow="visible" aria-hidden="true">${a.out.join("")}</svg>`); return [W, H]; }
    const [vx, vy] = got.box;
    if (got.kind === "logo") { o.push(`<svg class="brand" data-n="${esc(label)}" ${at} viewBox="${got.box.join(" ")}" role="img" aria-label="${esc(got.name)}">${got.body}</svg>`); return [W, H]; }
    // Line icons are followed by the pen. Solid ones keep their exact shape.
    const parts = strokesOf(`<g fill="none">${got.body}</g>`, 2.4 / k); const open = `<svg class="found" data-n="${esc(label)}" ${at} color="${T(c)}" overflow="visible" aria-hidden="true"`;
    if (parts.some((s) => s.fill !== "none")) { o.push(`${open} viewBox="${got.box.join(" ")}">${got.body}</svg>`); return [W, H]; }
    const amp = Math.min(1.1, 0.25 + W * 0.008); const lines = parts.map((s) => { const pts = s.pts.map(([x, y]) => [(x - vx) * k, (y - vy) * k]); const j = wobble(W, ...pts[0], pts.length); const one = (sw, more) => `<path d="${follow(pts, amp, j)}" fill="none" stroke="${T(c)}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"${more}/>`; return one(1.7, "") + (W > 34 ? one(1, ' opacity=".45"') : ""); });
    o.push(`${open} viewBox="0 0 ${P(W)} ${P(H)}">${lines.join("")}</svg>`); return [W, H];
  };
  /** A head around (x, y). mouth: 1 smiles, -1 is unhappy. `wear` draws hair, a cap, glasses, a mask in a 100 x 100 square the head fills. */
  d.face = (x, y, r, { c = "edge", fill = "panel", mouth = 0.7, eyes = true, wear } = {}) => {
    const a = Draw(r / 50); a.ring(50, 50, 50, { c, fill, sw: 1.9 });
    if (eyes) { a.dot(33, 41, 4.6); a.dot(67, 41, 4.6); }
    if (mouth !== null) a.pen(`M29,${64 - mouth * 4} Q50,${64 + mouth * 22} 71,${63 - mouth * 4}`, { sw: 1.9, once: true });
    if (wear) wear(a);
    o.push(`<svg class="face" x="${P(x - r)}" y="${P(y - r)}" width="${P(r * 2)}" height="${P(r * 2)}" viewBox="0 0 100 100" overflow="visible" aria-hidden="true">${a.out.join("")}</svg>`);
  };
  d.person = (x, y, r, label, { more = "", ...opt } = {}) => {
    d.face(x, y, r, opt); d.text(x, y + r + 25, label, { size: 17.5, w: 500, a: "middle" });
    if (more) d.text(x, y + r + 47, more, { size: 15.5, a: "middle", fill: "sub" });
  };

  /* ------------------------------------------------------------ arrows */
  // A hand-drawn arrow: slightly bowed lines, soft corners and an open head. For a bend or a loop use pen or curve with head: true.
  d.wire = (p, { c = "ink", dash = "", head = true, r = 22, sw = 1.7, cls = "" } = {}) => {
    const unit = (f, g) => { const l = Math.hypot(g[0] - f[0], g[1] - f[1]); return [(g[0] - f[0]) / l, (g[1] - f[1]) / l, l]; };
    const j = wobble(...p.flat()); sw = pw(sw);
    const draw = (k) => {
      let at = [p[0][0], p[0][1]]; let s = `M${P(at[0])},${P(at[1])}`;
      const to = (q) => { const [ux, uy, l] = unit(at, q); const b = j(Math.min(3, l * 0.014) * k); s += ` Q${P((at[0] + q[0]) / 2 - uy * b)},${P((at[1] + q[1]) / 2 + ux * b)} ${P(q[0])},${P(q[1])}`; at = q; };
      for (let i = 1; i < p.length - 1; i += 1) {
        const b = p[i]; const i1 = unit(b, p[i - 1]); const i2 = unit(b, p[i + 1]); const rr = Math.min(r, i1[2] / 2, i2[2] / 2);
        to([b[0] + i1[0] * rr, b[1] + i1[1] * rr]); at = [b[0] + i2[0] * rr, b[1] + i2[1] * rr]; s += ` Q${P(b[0])},${P(b[1])} ${P(at[0])},${P(at[1])}`;
      }
      to(p[p.length - 1]); return s;
    };
    o.push(`<path class="wire${cls}" d="${draw(1)}" fill="none" stroke="${T(c)}" stroke-width="${sw}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`);
    if (!dash) o.push(`<path d="${draw(2)}" fill="none" stroke="${T(c)}" stroke-width="${sw * 0.6}" stroke-linecap="round" opacity=".45"/>`);
    if (head) o.push(tip(p.slice(-2), T(c), sw, j));
  };
  d.quiet = { c: "faint", dash: "7 6" };

  // Words written on an arrow. Real requests keep the code font.
  d.pill = (x, y, s, c = "", on = behind(x, y)) => {
    const mono = /^((GET|POST|PUT|PATCH|DELETE) |\d{3} )/.test(s); const w = mono ? s.length * 9 + 14 : s.length * 8.6 + 14;
    o.push(`<rect x="${P(x - w / 2)}" y="${y - 13}" width="${P(w)}" height="26" fill="${T(on)}"/>`);
    d.text(x, y + (mono ? 5 : 6), s, { mono, size: mono ? 15 : 16.5, a: "middle", fill: c ? `${c}Text` : "sub" });
  };

  // The small corner arrow that says "there is more behind this".
  const cue = (x, y) => o.push(`<svg class="cue" x="${x}" y="${y}" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 7.5h8v8M7 17l9.5-9.5"/></svg>`);
  // A link around any drawing. `go` names the picture it opens. showCue: false for no corner arrow, or [x, y] for its place.
  d.link = (go, label, x, y, w, h, fn, showCue = true) => {
    if (go && !POSTERS[go.split("/")[0]]) throw new Error(`"${label}" opens "${go}", and there is no such picture`);
    // A picture about one variant has nothing to show on another.
    if (!go || (!go.includes("/") && POSTERS[go].only && POSTERS[go].only !== V.id)) return fn();
    o.push(`<a class="hot" href="${href(...go.split("/"))}" data-go="${go.split("/")[0]}" data-box="${x},${y},${w},${h}" aria-label="${esc(label)}: look inside"><rect class="b" x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/>`);
    fn(); if (showCue) cue(...(Array.isArray(showCue) ? showCue : [x + w - 21, y + 7]));
    o.push("</a>");
  };

  /* ------------------------------------------------------------ boxes, when a box is right */
  // A dashed area: who owns what is inside it. `pic` is a small picture before the label.
  d.zone = (x, y, w, h, label, pic = "") => {
    d.rect(x, y, w, h, { fill: "area", c: "zone", r: 10, dash: "10 7", sw: 1.5 }); areas.push([x, y, w, h, "area"]);
    let tx = x + 21; if (pic) { const n = ART[pic] || (FOUND[pic] && FOUND[pic].box.slice(2)) || [1, 1]; const pw = Math.min(48, (26 * n[0]) / n[1]); d.pic(pic, x + 20 + pw / 2, y + 27, 48, 26, { c: "sub" }); tx += pw + 9; }
    d.text(tx, y + 33, label, { size: 16.5, fill: "sub" });
  };
  // A box in the subject's colour with a title: the thing this picture is about. Once per picture.
  d.box = (x, y, w, h, title, { right = "", go = "", pic = "", c = "main" } = {}) => {
    d.rect(x, y, w, h, { fill: `${c}Box`, c, r: 8, sw: 2.1 }); areas.push([x, y, w, h, `${c}Box`]);
    d.link(go, title, x + 6, y + 6, w - 12, 38, () => {
      let tx = x + 20; if (pic) { const [pw] = d.pic(pic, x + 30, y + 25, 32, 28); tx = x + 30 + pw / 2 + 12; }
      d.text(tx, y + 31, title, { size: 18, w: 600 }); if (right) d.text(x + w - (go ? 38 : 18), y + 30, right, { size: 15, a: "end", fill: "sub" });
    });
  };
  /** A picture with its name and one line, in a box. `frame(x, y, w, h)` draws something else than a box around it (a ticket, a crate, a door), and `frame: false` draws nothing. */
  d.node = (x, y, w, h, { t = "", s = [], pic = "", pw = 64, ph = pw, k = "", go = "", side = false, ts = 18, ss = 15.5, pad = 20, gap = 10, frame, dash = k === "dash" ? "7 6" : "" } = {}) => {
    const subs = [].concat(s).filter(Boolean); const tone = k && k !== "dash" ? k : "";
    const size = pic ? (() => { const n = Array.isArray(pic) ? pic : ART[pic] || (FOUND[pic] && FOUND[pic].box.slice(2)); if (!n) return d.pic(pic, 0, 0, 1); const z = Math.min(pw / n[0], ph / n[1]); return [n[0] * z, n[1] * z]; })() : null;
    d.link(go, t || "This part", x, y, w, h, () => {
      if (frame === undefined) d.rect(x, y, w, h, { fill: tone ? `${tone}Box` : "panel", c: tone || (dash ? "faint" : "edge"), dash, hatch: tone }); else { o.push(`<rect class="free" x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/>`); if (frame) frame(x, y, w, h); }
      const sub = { size: ss, fill: "sub" };
      if (side) {
        const top = y + h / 2 - (subs.length * 24) / 2; const tx = x + pad + (size ? size[0] + 14 : 0);
        if (size) d.pic(pic, x + pad + size[0] / 2, y + h / 2, pw, ph);
        if (t) d.text(tx, top + 7, t, { size: ts, w: 500 }); subs.forEach((l, i) => d.text(tx, top + 31 + i * 22, l, sub)); return;
      }
      const cx = x + w / 2; const words = (t ? 18 : 0) + subs.length * 22; const total = (size ? size[1] + (words ? gap : 0) : 0) + words; let cy = y + (h - total) / 2;
      if (size) { d.pic(pic, cx, cy + size[1] / 2, pw, ph); cy += size[1] + gap; }
      if (t) d.text(cx, cy + 16, t, { size: ts, w: 500, a: "middle" });
      subs.forEach((l, i) => d.text(cx, cy + (t ? 40 : 18) + i * 21, l, { ...sub, a: "middle" }));
    });
  };
  // A small file, log or message with coloured pieces: lines of [words, colour].
  d.code = (x, y, w, h, title, lines, k = "") => {
    d.rect(x, y, w, h, { fill: k ? `${k}Box` : "panel", c: k || "edge" });
    if (title) d.text(x + 20, y + 32, title, { size: 17, w: 500 });
    lines.forEach((ln, i) => {
      let cx = x + 20;
      for (const [s, c] of ln) { d.text(cx, y + (title ? 62 : 34) + i * 26, s, { mono: true, size: 15, fill: c || "ink" }); cx += s.length * 9; }
    });
  };

  /* ------------------------------------------------------------ marks */
  d.num = (x, y, n) => { ring(x, y, 13, { fill: "panel", sw: 1.6 }); d.text(x, y + 6, n, { size: 15, a: "middle" }); };
  // A numbered step, and the bracket that says which part of the picture it covers.
  d.stage = (x, w, n, label, y = 26) => {
    d.num(x + 14, y, n); d.text(x + 38, y + 7, label, { size: 18.5, w: 600 });
    d.wire([[x, y + 36], [x, y + 27], [x + w, y + 27], [x + w, y + 36]], { head: false, r: 5, c: "faint", sw: 1.5, cls: " bracket" });
  };
  d.cross = (x, y, k = 1, c = "red") => d.pen("M-7,-6 q7,5 13,13 M7,-7 q-8,6 -14,14", { c, at: [x, y], k, sw: 2.1, once: true });
  d.tick = (x, y, k = 1, c = "green") => d.pen("M-7,0 l5,6 q4,-8 10,-13", { c, at: [x, y], k, sw: 2.3, once: true });
  d.wall = (x, y1, y2, label = "", ly = y2 + 28) => {
    o.push(`<path class="wall" d="M${x + 2},${y1} Q${x + 5},${(y1 + y2) / 2} ${x + 2},${y2}" fill="none" stroke="${T("faint")}" stroke-width="1.8" stroke-dasharray="3 7" stroke-linecap="round"/>`);
    if (label) d.text(x + 3, ly, label, { size: 16, a: "middle", fill: "sub" });
  };
  return d;
}

function svgFor(p) {
  const d = Draw(); p.draw(d);
  return `<svg class="pic" viewBox="0 ${p.top || 0} 1600 ${p.height}" role="group" aria-label="${esc(`${p.title}. ${p.sub || ""}`)}">${d.out.join("")}</svg>`;
}
