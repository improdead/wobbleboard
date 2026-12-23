/* Drawing helpers. Every picture is one SVG, 1600 units wide, drawn like a whiteboard sketch.
   Read references/drawing.md for what each helper is for and which sizes to use. */
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const T = (n) => `var(--${n})`;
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

function Draw() {
  const o = [];
  const d = { out: o };
  const areas = [];
  // What is behind a label, so its little gap in the line has the right colour.
  const behind = (x, y) => (areas.filter((a) => x > a[0] && x < a[0] + a[2] && y > a[1] && y < a[1] + a[3]).pop() || [0, 0, 0, 0, "bg"])[4];

  d.text = (x, y, s, { size = 17, w = 400, fill = T("ink"), a = "start", mono = false } = {}) =>
    o.push(`<text x="${x}" y="${y}" xml:space="preserve" class="${mono ? "m" : "g"}" font-size="${mono ? size : P(size * HAND * (w >= 600 ? 1.06 : 1))}" fill="${fill}" text-anchor="${a}">${esc(s)}</text>`);
  const line = (x1, y1, x2, y2, j, r) => { const b = Math.min(2.6, Math.max(0.8, Math.hypot(x2 - x1, y2 - y1) * 0.01)) * r; return `M${P(x1 + j(r))},${P(y1 + j(r))} Q${P((x1 + x2) / 2 + j(b))},${P((y1 + y2) / 2 + j(b))} ${P(x2 + j(r))},${P(y2 + j(r))}`; };
  d.rect = (x, y, w, h, { fill = T("panel"), stroke = T("edge"), r = 5, dash = "", sw = 1.7, cls = "", hatch = "" } = {}) => {
    const j = wobble(x, y, w, h);
    o.push(`<rect${cls ? ` class="${cls}"` : ""} x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`);
    if (hatch) {
      let p = ""; const lean = h * 0.6;
      for (let s = -lean + 6; s < w; s += 14) {
        const t1 = Math.max(0, (3 - s) / lean); const t2 = Math.min(1, (w - 3 - s) / lean); if (t2 - t1 < 0.04) continue;
        p += `M${P(x + s + lean * t1 + j(1))},${P(y + h - 3 - (h - 6) * t1)} L${P(x + s + lean * t2 + j(1))},${P(y + h - 3 - (h - 6) * t2)} `;
      }
      o.push(`<path d="${p}" stroke="${hatch}" stroke-width="1.2" stroke-linecap="round" opacity=".17"/>`);
    }
    if (stroke === "none") return;
    const S = [[x, y, x + w, y], [x + w, y, x + w, y + h], [x + w, y + h, x, y + h], [x, y + h, x, y]];
    const small = Math.min(1, 0.3 + Math.min(w, h) / 80); const pass = (k) => S.map((q) => line(...q, j, k * small)).join(" ");
    o.push(`<path class="sk" d="${pass(1.6)}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`);
    if (!dash) o.push(`<path class="sk" d="${pass(1.2)}" fill="none" stroke="${stroke}" stroke-width="${sw * 0.62}" stroke-linecap="round" opacity=".55"/>`);
  };
  d.icon = (n, x, y, size = 24, color = T("ink"), cls = "") =>
    o.push(`<svg${cls ? ` class="${cls}"` : ""} x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" color="${color}" stroke-width="${P(Math.min(1.6, 44 / size))}" stroke-linecap="round" stroke-linejoin="round">${ICONS[n]}</svg>`);
  d.mark = (x, y, size, color = T("ink")) =>
    o.push(`<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="${BRAND.mark[0]}" color="${color}">${BRAND.mark[1]}</svg>`);
  d.dot = (x, y, r, c) => o.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="${T(c)}"/>`);
  // A real brand logo, as big as fits in the space, around its middle. Returns its width.
  d.logo = (n, cx, cy, mw, mh = mw) => {
    const [vx, vy, vw, vh, name, body] = LOGOS[n]; const k = Math.min(mw / vw, mh / vh); const w = vw * k; const h = vh * k;
    o.push(`<svg class="brand" x="${P(cx - w / 2)}" y="${P(cy - h / 2)}" width="${P(w)}" height="${P(h)}" viewBox="${vx} ${vy} ${vw} ${vh}" role="img" aria-label="${name}">${body}</svg>`); return w;
  };
  // A sketch from art.js, around its middle.
  d.art = (n, cx, cy, k = 1) => {
    const [w, h, fn] = ART[n]; const a = Draw(); fn(a);
    o.push(`<svg class="art" x="${P(cx - (w * k) / 2)}" y="${P(cy - (h * k) / 2)}" width="${P(w * k)}" height="${P(h * k)}" viewBox="0 0 ${w} ${h}" overflow="visible" aria-hidden="true">${a.out.join("")}</svg>`);
  };
  // A face: a friendly one, or one with a burglar's mask.
  d.face = (x, y, r, kind = "good", tone = kind === "bad" ? "red" : "green") => {
    const c = T(tone); const q = (v) => P(v * r);
    ring(x, y, r, T(kind === "bad" ? "redBox" : tone === "green" ? "greenBox" : "panel"), c, 1.9);
    if (kind === "bad") o.push(`<g transform="translate(${x} ${y})"><path d="M${q(-0.93)},${q(-0.36)} Q0,${q(-0.52)} ${q(0.93)},${q(-0.36)} L${q(0.97)},${q(0.12)} Q${q(0.45)},${q(0.3)} 0,${q(0.02)} Q${q(-0.45)},${q(0.3)} ${q(-0.97)},${q(0.12)} Z" fill="${T("ink")}"/><ellipse cx="${q(-0.42)}" cy="${q(-0.13)}" rx="${q(0.17)}" ry="${q(0.12)}" fill="${T("panel")}"/><ellipse cx="${q(0.42)}" cy="${q(-0.13)}" rx="${q(0.17)}" ry="${q(0.12)}" fill="${T("panel")}"/><path d="M${q(-0.32)},${q(0.55)} Q0,${q(0.42)} ${q(0.34)},${q(0.5)}" fill="none" stroke="${T("ink")}" stroke-width="1.9" stroke-linecap="round"/></g>`);
    else o.push(`<g transform="translate(${x} ${y})"><circle cx="${q(-0.34)}" cy="${q(-0.2)}" r="${q(0.09)}" fill="${T("ink")}"/><circle cx="${q(0.34)}" cy="${q(-0.2)}" r="${q(0.09)}" fill="${T("ink")}"/><path d="M${q(-0.45)},${q(0.22)} Q0,${q(0.75)} ${q(0.45)},${q(0.2)}" fill="none" stroke="${T("ink")}" stroke-width="1.9" stroke-linecap="round"/></g>`);
  };
  const ring = d.ring = (x, y, r, fill, stroke, sw = 1.7) => {
    const j = wobble(x, y, r); const loop = (k) => { let p = ""; for (let i = 0; i <= 8; i += 1) { const a = (i / 8) * Math.PI * 2 - 1.2; const q = [x + Math.cos(a) * (r + j(k)), y + Math.sin(a) * (r + j(k))]; const b = a - Math.PI / 8; p += i ? ` Q${P(x + Math.cos(b) * r * 1.082)},${P(y + Math.sin(b) * r * 1.082)} ${P(q[0])},${P(q[1])}` : `M${P(q[0])},${P(q[1])}`; } return p; };
    o.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/><path class="sk" d="${loop(1)}" fill="none" stroke="${stroke}" stroke-width="${sw}"/><path class="sk" d="${loop(1.4)}" fill="none" stroke="${stroke}" stroke-width="${sw * 0.55}" opacity=".5"/>`);
  };

  // A hand-drawn arrow: slightly bowed lines, soft corners and an open head.
  d.wire = (p, { c = T("ink"), dash = "", head = true, r = 22, sw = 1.7, cls = "" } = {}) => {
    const unit = (f, g) => { const l = Math.hypot(g[0] - f[0], g[1] - f[1]); return [(g[0] - f[0]) / l, (g[1] - f[1]) / l, l]; };
    const j = wobble(...p.flat());
    const draw = (k) => {
      let at = [p[0][0], p[0][1]]; let s = `M${P(at[0])},${P(at[1])}`;
      const to = (q) => { const [ux, uy, l] = unit(at, q); const b = j(Math.min(3, l * 0.014) * k); s += ` Q${P((at[0] + q[0]) / 2 - uy * b)},${P((at[1] + q[1]) / 2 + ux * b)} ${P(q[0])},${P(q[1])}`; at = q; };
      for (let i = 1; i < p.length - 1; i += 1) {
        const b = p[i]; const i1 = unit(b, p[i - 1]); const i2 = unit(b, p[i + 1]); const rr = Math.min(r, i1[2] / 2, i2[2] / 2);
        to([b[0] + i1[0] * rr, b[1] + i1[1] * rr]); at = [b[0] + i2[0] * rr, b[1] + i2[1] * rr]; s += ` Q${P(b[0])},${P(b[1])} ${P(at[0])},${P(at[1])}`;
      }
      to(p[p.length - 1]); return s;
    };
    o.push(`<path class="wire${cls}" d="${draw(1)}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`);
    if (!dash) o.push(`<path d="${draw(2)}" fill="none" stroke="${c}" stroke-width="${sw * 0.6}" stroke-linecap="round" opacity=".45"/>`);
    if (head) {
      const e = p[p.length - 1]; const u = unit(p[p.length - 2], e); const a = Math.atan2(u[1], u[0]);
      const arm = (t) => `M${P(e[0] - Math.cos(a + t) * 11)},${P(e[1] - Math.sin(a + t) * 11)} Q${P(e[0] - Math.cos(a + t) * 5 + j(0.8))},${P(e[1] - Math.sin(a + t) * 5 + j(0.8))} ${P(e[0])},${P(e[1])}`;
      o.push(`<path d="${arm(0.45 + j(0.05))} ${arm(-0.45 + j(0.05))}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round"/>`);
    }
  };
  d.quiet = { c: T("faint"), dash: "7 6" };
  d.green = { c: T("green") };
  d.red = { c: T("red") };

  // Words written on an arrow. Real requests keep the code font.
  d.pill = (x, y, s, tone = "", on = behind(x, y)) => {
    const mono = /^((GET|POST|PUT|PATCH|DELETE) |\d{3} )/.test(s); const w = mono ? s.length * 9 + 14 : s.length * 8.6 + 14;
    o.push(`<rect x="${P(x - w / 2)}" y="${y - 13}" width="${P(w)}" height="26" fill="${T(on)}"/>`);
    d.text(x, y + (mono ? 5 : 6), s, { mono, size: mono ? 15 : 16.5, a: "middle", fill: T({ green: "greenText", red: "redText", amber: "amberText" }[tone] || "sub") });
  };

  // A link around any drawing. `go` names the picture it opens.
  d.link = (go, label, x, y, w, h, fn, cue = true) => {
    if (go && !POSTERS[go.split("/")[0]]) throw new Error(`"${label}" opens "${go}", and there is no such picture`);
    // A picture about one variant has nothing to show on another.
    if (!go || (!go.includes("/") && POSTERS[go].only && POSTERS[go].only !== V.id)) return fn();
    o.push(`<a class="hot" href="${href(...go.split("/"))}" data-go="${go.split("/")[0]}" data-box="${x},${y},${w},${h}" aria-label="${esc(label)}: look inside">`);
    fn();
    if (cue) d.icon("arrow-up-right", x + w - 21, y + 7, 14, "currentColor", "cue");
    o.push("</a>");
  };

  // A dashed area: who owns what is inside it. The picture before the label is the brand mark ("mark"), a logo or an icon.
  d.zone = (x, y, w, h, label, ic) => {
    d.rect(x, y, w, h, { fill: T("area"), stroke: T("zone"), r: 10, dash: "10 7", sw: 1.5 }); areas.push([x, y, w, h, "area"]);
    let tx = x + 50;
    if (ic === "mark") d.mark(x + 20, y + 14, 23); else if (LOGOS[ic]) { const [, , vw, vh] = LOGOS[ic]; const lw = Math.min(48, (24 * vw) / vh); d.logo(ic, x + 20 + lw / 2, y + 26, 48, 24); tx = x + 30 + lw; } else d.icon(ic, x + 21, y + 17, 20, T("sub"));
    d.text(tx, y + 33, label, { size: 16.5, fill: T("sub") });
  };
  // The one blue part: the thing this picture is about. Use it once per picture.
  d.box = (x, y, w, h, title, right = "", go = "", brand = "") => {
    d.rect(x, y, w, h, { fill: T("skyBox"), stroke: T("sky"), r: 8, sw: 2.1 }); areas.push([x, y, w, h, "skyBox"]);
    d.link(go, title, x, y, w, 44, () => {
      o.push(`<rect class="bar" x="${x + 6}" y="${y + 6}" width="${w - 12}" height="36" rx="5" fill="${T("skyBox")}"/>`);
      d.mark(x + 14, y + 10, 28); d.text(x + 48, y + 31, title, { size: 18, w: 600 });
      const rx = x + w - (go ? 36 : 16); if (right) d.text(rx, y + 30, right, { size: 15, a: "end", fill: T("sub") });
      if (brand) d.logo(brand, rx - (right ? right.length * 6.4 + 28 : 20), y + 24, 40, 20);
      if (go) d.icon("arrow-up-right", x + w - 27, y + 15, 15, "currentColor", "cue");
    }, false);
  };

  const KIND = { amber: ["amberBox", "amber"], red: ["redBox", "red"], green: ["greenBox", "green"], dash: ["panel", "faint"], "": ["panel", "edge"] };
  // A box with a picture (sketch, logo or icon) and its name: under it, or beside it when side is set.
  d.node = (x, y, w, h, { t, s = [], ic = "", is = 28, logo = "", lw = 60, lh = lw, art = "", as = 1, bare = false, k = "", go = "", side = false, ts = 18, ss = 15.5, pad: pd = 20, gap = 10, hatch = true } = {}) => {
    const subs = [].concat(s).filter(Boolean); const [fill, stroke] = KIND[k];
    const pic = art ? [ART[art][0] * as, ART[art][1] * as, (px, py) => d.art(art, px, py, as)]
      : logo ? [LOGOS[logo][2] * Math.min(lw / LOGOS[logo][2], lh / LOGOS[logo][3]), LOGOS[logo][3] * Math.min(lw / LOGOS[logo][2], lh / LOGOS[logo][3]), (px, py) => d.logo(logo, px, py, lw, lh)]
        : ic ? [is, is, (px, py) => (ic === "mark" ? d.mark(px - is / 2, py - is / 2, is) : d.icon(ic, px - is / 2, py - is / 2, is))] : null;
    d.link(go, t, x, y, w, h, () => {
      d.rect(x, y, w, h, { fill: T(fill), stroke: T(stroke), dash: k === "dash" ? "7 6" : "", cls: "b", hatch: hatch && ["amber", "red", "green"].includes(k) ? T(stroke) : "" });
      const sub = { size: ss, fill: T("sub") };
      if (side) {
        const top = y + h / 2 - (subs.length * 24) / 2; const tx = x + pd + (pic ? pic[0] + 14 : 0);
        if (pic) pic[2](x + pd + pic[0] / 2, y + h / 2);
        d.text(tx, top + 7, t, { size: ts, w: 500 });
        subs.forEach((l, i) => d.text(tx, top + 31 + i * 22, l, sub));
        return;
      }
      const cx = x + w / 2; const words = (bare ? 0 : 18) + subs.length * 22; const total = (pic ? pic[1] + (words ? gap : 0) : 0) + words;
      let cy = y + (h - total) / 2;
      if (pic) { pic[2](cx, cy + pic[1] / 2); cy += pic[1] + gap; }
      if (!bare) d.text(cx, cy + 16, t, { size: ts, w: 500, a: "middle" });
      subs.forEach((l, i) => d.text(cx, cy + (bare ? 18 : 40) + i * 21, l, { ...sub, a: "middle" }));
    });
  };
  // A small file or trace with coloured pieces.
  d.code = (x, y, w, h, title, lines, k = "") => {
    d.rect(x, y, w, h, { fill: T(KIND[k][0]), stroke: T(KIND[k][1]) });
    if (title) d.text(x + 20, y + 32, title, { size: 17, w: 500 });
    lines.forEach((ln, i) => {
      let cx = x + 20;
      for (const [s, c] of ln) { d.text(cx, y + (title ? 62 : 34) + i * 26, s, { mono: true, size: 15, fill: T(c || "ink") }); cx += s.length * 9; }
    });
  };
  // A page drawn large, for the words a person really sees. Put its content below y + 40.
  d.window = (x, y, w, h, tone = "edge") => { d.rect(x, y, w, h, { stroke: T(tone), r: 7 }); d.wire([[x + 2, y + 34], [x + w - 2, y + 34]], { c: T(tone), head: false, sw: 1.4 }); [18, 34, 50].forEach((k) => d.dot(x + k, y + 17, 4, tone)); };
  d.person = (x, y, tone, label, ly = y + 53, more = "") => {
    d.face(x, y, 24, tone === "red" ? "bad" : "good", tone);
    d.text(x, ly + 1, label, { size: 17, w: 500, a: "middle" });
    if (more) d.text(x, ly + 22, more, { size: 14, mono: true, a: "middle", fill: T("sub") });
  };
  // Numbered steps, and the bracket that says which part of the picture a step covers.
  d.num = (x, y, n) => { ring(x, y, 13, T("panel"), T("ink"), 1.6); d.text(x, y + 6, n, { size: 15, a: "middle" }); };
  d.stage = (x, w, n, label, y = 26) => {
    d.num(x + 14, y, n); d.text(x + 38, y + 7, label, { size: 18.5, w: 600 });
    d.wire([[x, y + 36], [x, y + 27], [x + w, y + 27], [x + w, y + 36]], { head: false, r: 5, c: T("faint"), sw: 1.5, cls: " bracket" });
  };
  d.stop = (x, y) => { ring(x, y, 13, T("redBox"), T("red"), 1.4); o.push(`<path d="M${x - 4.5},${y - 4} l9,8.5 m0.5,-9 l-9.5,9" stroke="${T("redText")}" stroke-width="1.8" stroke-linecap="round"/>`); };
  d.cross = (x, y) => o.push(`<path d="M${x - 7},${y - 6} q7,5 13,13 m1,-14 q-8,6 -14,14" stroke="${T("red")}" stroke-width="2.1" stroke-linecap="round" fill="none"/>`);
  d.wall = (x, y1, y2, label, ly = y2 + 28) => {
    o.push(`<path class="wall" d="M${x + 2},${y1} Q${x + 5},${(y1 + y2) / 2} ${x + 2},${y2}" fill="none" stroke="${T("faint")}" stroke-width="1.8" stroke-dasharray="3 7" stroke-linecap="round"/>`);
    if (label) d.text(x + 3, ly, label, { size: 16, a: "middle", fill: T("sub") });
  };
  d.cap = (x, y, s, a = "start", back = "") => {
    if (back) o.push(`<rect x="${x - 6}" y="${y - 20}" width="${s.length * 8.2 + 12}" height="28" fill="${T(behind(x, y))}"/>`);
    d.text(x, y, s, { size: 16, fill: T("sub"), a });
  };
  return d;
}

function svgFor(p) {
  const d = Draw(); p.draw(d);
  return `<svg class="pic" viewBox="0 0 1600 ${p.height}" role="group" aria-label="${esc(`${p.title}. ${p.sub || ""}`)}">${d.out.join("")}</svg>`;
}
