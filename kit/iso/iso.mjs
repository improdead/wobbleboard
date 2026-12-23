/**
 * Isometric figures: solids on white plates, names lying on the plate, thin wires between them.
 * Everything is a pure function that returns SVG markup, so it runs in Node, in a browser and inside React.
 *
 * World units are pixels at 1:1. x runs down and to the right, y down and to the left, z up.
 * `o` is where a plate's own (0, 0, 0) lands on the sheet, so each plate can be placed by itself,
 * or many things can share one `o` when they stand on one floor.
 */
import { ICONS } from "./icons.mjs";
import { LOGOS } from "./logos.mjs";

export const C = Math.cos(Math.PI / 6);
export const INK = "#16181D", GREY = "#6C7178", FAINT = "#C6CAD2";
export const VIOLET = "#5000C4", BLUE = "#2F6FE0", RED = "#DC2626", AMBER = "#B4690E", GREEN = "#1E8E5A";
export const MONO = "'JetBrains Mono',ui-monospace,'SF Mono',Menlo,monospace";
export const SANS = "Inter,Geist,system-ui,sans-serif";

/** Three tones a solid: top, the face to the reader's left, the face to the right. A white top takes a logo or a dark icon. */
export const TONE = {
  white: { top: "#FFFFFF", left: "#E4E6EB", right: "#F5F6F8" },
  grey: { top: "#FFFFFF", left: "#C9CDD5", right: "#E4E6EB" },
  ink: { top: "#3A3D45", left: "#101216", right: "#4B4F59", mark: "#FFFFFF" },
  blue: { top: "#FFFFFF", left: "#2F6FE0", right: "#A9D3FA" },
  violet: { top: "#FFFFFF", left: "#5000C4", right: "#A583F0" },
  deep: { top: "#8D63E6", left: "#3C0096", right: "#5F1BCB", mark: "#FFFFFF" },
  pale: { top: "#FFFFFF", left: "#D9CAFB", right: "#EFE8FE" },
  amber: { top: "#FFFFFF", left: "#E08A1E", right: "#FBD7A2" },
  green: { top: "#FFFFFF", left: "#1E8E5A", right: "#A9E2C4" },
  red: { top: "#FFFFFF", left: "#D64545", right: "#F7C1C1" },
  // Coloured tops, for a dense map where the kind of thing has to read from far away.
  azure: { top: "#3D8BF2", left: "#2F6FE0", right: "#A9D3FA", mark: "#FFFFFF" },
  orange: { top: "#F5A13A", left: "#EA6A2B", right: "#F8CE6A", mark: "#FFFFFF" },
  ghost: { top: "#FFFFFF", left: "#FFFFFF", right: "#FFFFFF", mark: "#C4C7CC" },
};

const n1 = (v) => (Math.round(v * 10) / 10).toString();
export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const pts = (list) => list.map(([x, y]) => `${n1(x)},${n1(y)}`).join(" ");
const M = C.toFixed(4);

// ───────────────────────── shapes ─────────────────────────

/** Where a world point lands on the sheet. */
export const iso = (o, x, y, z = 0) => [o[0] + (x - y) * C, o[1] + (x + y) * 0.5 - z];

export const poly = (list, fill, stroke = INK, w = 1, dash = "") =>
  `<polygon points="${pts(list)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
/** A line drawn on a surface: a seam, a grid line. The checker ignores it. For a connection use `wire`. */
export const line = (list, stroke = INK, w = 1) =>
  `<polyline data-quiet="" points="${pts(list)}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;

/** A solid box: its corner at (x, y, z), then width along x, depth along y, height. */
export function box(o, x, y, z, w, d, h, tone = TONE.white, stroke = INK, sw = 1, dash = "") {
  const a = iso(o, x, y, z + h), b = iso(o, x + w, y, z + h), c = iso(o, x + w, y + d, z + h), e = iso(o, x, y + d, z + h);
  const c0 = iso(o, x + w, y + d, z), b0 = iso(o, x + w, y, z), e0 = iso(o, x, y + d, z);
  return poly([e, c, c0, e0], tone.left, stroke, sw, dash) + poly([c, b, b0, c0], tone.right, stroke, sw, dash) + poly([a, b, c, e], tone.top, stroke, sw, dash);
}

/** A standing cylinder around (x, y): a disk, a database, a bucket. */
export function cylinder(o, x, y, z, r, h, tone = TONE.grey, stroke = INK) {
  const rx = r * Math.SQRT2 * C, ry = r * Math.SQRT2 * 0.5, [a, b] = iso(o, x, y, z), t = b - h; const f = n1;
  return `<path d="M${f(a - rx)} ${f(b)}A${f(rx)} ${f(ry)} 0 0 0 ${f(a + rx)} ${f(b)}V${f(t)}H${f(a - rx)}Z" fill="${tone.right}"/>` +
    `<path d="M${f(a - rx)} ${f(b)}A${f(rx)} ${f(ry)} 0 0 0 ${f(a)} ${f(b + ry)}V${f(t)}H${f(a - rx)}Z" fill="${tone.left}"/>` +
    `<path d="M${f(a - rx)} ${f(t)}V${f(b)}A${f(rx)} ${f(ry)} 0 0 0 ${f(a + rx)} ${f(b)}V${f(t)}" fill="none" stroke="${stroke}"/>` +
    `<ellipse cx="${f(a)}" cy="${f(t)}" rx="${f(rx)}" ry="${f(ry)}" fill="${tone.top}" stroke="${stroke}"/>`;
}

/** The thin white plate a thing stands on. `front` is the strip in front (towards +y) where its name lies. */
export function slab(o, w, d, { pad = 14, front = 42, thick = 6, ghost = false } = {}) {
  const a = iso(o, -pad, -pad), b = iso(o, w + pad, -pad), c = iso(o, w + pad, d + front), e = iso(o, -pad, d + front);
  const low = ([x, y]) => [x, y + thick]; const s = ghost ? "#B4B7BD" : INK, dash = ghost ? "3 3" : "";
  return poly([e, c, low(c), low(e)], "#FFFFFF", s, 1, dash) + poly([c, b, low(b), low(c)], "#FFFFFF", s, 1, dash) + poly([a, b, c, e], "#FFFFFF", s, 1, dash);
}

/** The ground somebody owns (an account, a server), with a faint grid. Plates and solids stand on it. */
export function ground(o, x0, y0, x1, y1, { step = 30, thick = 9 } = {}) {
  const a = iso(o, x0, y0), b = iso(o, x1, y0), c = iso(o, x1, y1), e = iso(o, x0, y1); const low = ([x, y]) => [x, y + thick];
  let s = poly([e, c, low(c), low(e)], "#D9DCE3") + poly([c, b, low(b), low(c)], "#E9EBEF") + poly([a, b, c, e], "#EEF0F4");
  for (let x = x0 + step; x < x1; x += step) s += line([iso(o, x, y0), iso(o, x, y1)], "#E1E4EA", 0.7);
  for (let y = y0 + step; y < y1; y += step) s += line([iso(o, x0, y), iso(o, x1, y)], "#E1E4EA", 0.7);
  return s;
}

/** A dashed area on a floor: a network, a region, what an attacker can reach. */
export const area = (o, x0, y0, x1, y1, stroke = "#A9ACB3") => poly([iso(o, x0, y0), iso(o, x1, y0), iso(o, x1, y1), iso(o, x0, y1)], "none", stroke, 1, "5 4");

// ───────────────────────── drawings on faces ─────────────────────────

const plane = (m) => (o, x, y, z, inner) => { const [a, b] = iso(o, x, y, z); return `<g transform="matrix(${m},${n1(a)},${n1(b)})">${inner}</g>`; };
/** Flat artwork on a top face, u along x and v along y. */
export const onTop = plane(`${M},0.5,-${M},0.5`);
/** On the face towards +y (the reader's left). Give the face's top left corner: u along x, v down. */
export const onLeft = plane(`${M},0.5,0,1`);
/** On the face towards +x (the reader's right). Give its top left corner: u along -y, v down. */
export const onRight = plane(`${M},-0.5,0,1`);

/** A Lucide icon as flat artwork, `size` wide. */
export const icon = (name, size, color = INK) => {
  if (!ICONS[name]) throw new Error(`No icon "${name}". Add it: node scripts/add.mjs icon ${name} <folder>`);
  return `<g transform="scale(${(size / 24).toFixed(3)})" fill="none" stroke="${color}" stroke-width="${(1.5 * 24 / size).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</g>`;
};
/** A brand logo as flat artwork, as big as fits in size x size. */
export const logo = (name, size) => {
  if (!LOGOS[name]) throw new Error(`No logo "${name}". Add it: node scripts/add.mjs logo ${name} <folder>`);
  const [vx, vy, vw, vh, , body] = LOGOS[name]; const k = Math.min(size / vw, size / vh);
  return `<g transform="translate(${n1((size - vw * k) / 2)},${n1((size - vh * k) / 2)}) scale(${k.toFixed(4)}) translate(${-vx},${-vy})">${body}</g>`;
};

/** A cube with an icon or a logo on its top. `fill` below 1 fills it only that far up: "how much of it we have read". */
export function cube(o, x, y, { z = 0, s = 40, h = s, tone = TONE.blue, icon: ic = "", logo: lg = "", ghost = false, fill = 1 } = {}) {
  const t = ghost ? TONE.ghost : tone; const mark = s * 0.6, at = (s - mark) / 2;
  const top = (level) => (lg ? onTop(o, x + at, y + at, level, ghost ? `<g opacity=".35">${logo(lg, mark)}</g>` : logo(lg, mark)) : ic ? onTop(o, x + at, y + at, level, icon(ic, mark, t.mark || INK)) : "");
  if (ghost) return box(o, x, y, z, s, s, h, t, FAINT, 1, "3 3") + top(z + h);
  if (fill >= 1) return box(o, x, y, z, s, s, h, t) + top(z + h);
  const lv = h * Math.max(0, fill); const edge = (z1) => [iso(o, x, y + s, z1), iso(o, x + s, y + s, z1), iso(o, x + s, y, z1)];
  const [e1, c1, b1] = edge(z + h), [e0, c0, b0] = edge(z);
  return box(o, x, y, z, s, s, h, TONE.ghost, "none") + (lv > 0.5 ? box(o, x, y, z, s, s, lv, t, INK, 0.8) : "") + top(z + lv) +
    poly([iso(o, x, y, z + h), b1, c1, e1], "none") + line([e1, e0, c0, b0, b1]) + line([c1, c0]);
}

// ───────────────────────── words ─────────────────────────

/** How long a mono word is, in world units. JetBrains Mono is 0.6 em wide, so this is exact and names can be planned. */
export const textWidth = (s, size = 12, spacing = 0.04) => String(s).length * size * (0.6 + spacing);

const words = (m, x, y, s, { size = 12, weight = 600, fill = INK, spacing = 0.04 } = {}) =>
  `<text transform="matrix(${m},${n1(x)},${n1(y)})" font-family="${MONO}" font-size="${size}" font-weight="${weight}" letter-spacing="${spacing}em" fill="${fill}">${esc(s)}</text>`;
/** Words lying on a surface, read along x (down and to the right). */
export const along = (o, x, y, s, opts = {}) => words(`${M},0.5,-${M},0.5`, ...iso(o, x, y, opts.z), s, opts);
/** Words lying on a surface, read against y (up and to the right): the name of a whole plate. */
export const across = (o, x, y, s, opts = {}) => words(`${M},-0.5,${M},0.5`, ...iso(o, x, y, opts.z), s, opts);
/** A thing's name on the strip in front of it, with one quiet line under it. */
export const name = (o, x, y, title, note = "", { fill = INK, tone = GREY, z = 0, size = 12 } = {}) =>
  along(o, x, y, title, { z, size, fill }) + (note ? along(o, x, y + size + 3, note, { z, size: size * 0.875, weight: 400, spacing: 0.03, fill: tone }) : "");
/** Upright words on the sheet, for a legend or beside a wire. */
export const tag = (x, y, s, { size = 10.5, fill = GREY, weight = 500, anchor = "start" } = {}) =>
  `<text x="${n1(x)}" y="${n1(y)}" text-anchor="${anchor}" font-family="${MONO}" font-size="${size}" font-weight="${weight}" letter-spacing="0.05em" fill="${fill}">${esc(s)}</text>`;

// ───────────────────────── connections ─────────────────────────

/**
 * A wire through points on the sheet. Keep it horizontal and vertical there: it runs in the air above the floor.
 * start: "dot" | "ring" | "square". dots: how many marks travel along it, one lap in `seconds`.
 */
export function wire(points, { color = INK, w = 1.2, dashed = false, arrow = true, start = "", dots = 0, seconds = 6, square = false } = {}) {
  const d = points.map(([x, y], i) => `${i ? "L" : "M"}${n1(x)} ${n1(y)}`).join(""); const [a, b] = points.slice(-2);
  const head = arrow ? `<path data-quiet="" d="M0 0L-7 -3.4L-7 3.4Z" transform="translate(${n1(b[0])},${n1(b[1])}) rotate(${n1((Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI)})" fill="${color}"/>` : "";
  const [sx, sy] = points[0].map(n1); const dot = (fill) => `<circle data-start="" data-quiet="" cx="${sx}" cy="${sy}" r="3.4" fill="${fill}" stroke="${color}" stroke-width="1.1"/>`;
  const first = { dot: dot(color), ring: dot("#FFFFFF"), square: `<rect data-start="" data-quiet="" x="${n1(points[0][0] - 3.4)}" y="${n1(points[0][1] - 3.4)}" width="6.8" height="6.8" fill="${color}"/>` }[start] || "";
  const go = Array.from({ length: dots }, (_, i) => `<g data-quiet="">${square ? `<rect x="-3.4" y="-3.4" width="6.8" height="6.8" fill="${color}"/>` : `<circle r="2.8" fill="${color}"/>`}<animateMotion path="${d}" dur="${seconds}s" begin="${((-i * seconds) / dots).toFixed(2)}s" repeatCount="indefinite"/></g>`).join("");
  return `<path data-wire="" d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dashed ? ' stroke-dasharray="4 4"' : ""}/>${head}${first}${go}`;
}
/** From one point up (or down) to a level `y` on the sheet, across, and onto another point. */
export const via = (a, b, y) => [a, [a[0], y], [b[0], y], b];
/** A connection lying on the floor, through world points [x, y, z]. */
export const trace = (o, points, opts) => wire(points.map((p) => iso(o, ...p)), opts);

// ───────────────────────── marks ─────────────────────────

/** Words in a small box on a wire. */
export function pill(x, y, s, { color = INK, solid = false, size = 9.5 } = {}) {
  const w = textWidth(s, size, 0.05) + 14;
  return `<rect x="${n1(x - w / 2)}" y="${n1(y - 9)}" width="${n1(w)}" height="18" rx="3" fill="${solid ? color : "#FFFFFF"}" stroke="${color}"/>${tag(x, y + size * 0.36, s, { size, weight: 600, anchor: "middle", fill: solid ? "#FFFFFF" : color })}`;
}
/** A number on a small flag, planted on a thing: what is still open there. */
export function flag([x, y], n, color = RED, up = 26) {
  const w = 20 + textWidth(n, 10, 0);
  return `<path data-quiet="" d="M${n1(x)} ${n1(y)}V${n1(y - up)}" stroke="${INK}"/><rect x="${n1(x)}" y="${n1(y - up - 16)}" width="${n1(w)}" height="16" rx="2" fill="#FFFFFF" stroke="${INK}"/><rect x="${n1(x + 5)}" y="${n1(y - up - 11.5)}" width="7" height="7" rx="1" fill="${color}"/>${tag(x + 16, y - up - 4.4, n, { size: 10, fill: INK })}`;
}
/** A round letter that points at a close-up beside or below the figure. */
export const callout = (x, y, k) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="12" fill="${INK}"/>${tag(x, y + 4, k, { size: 11.5, weight: 600, fill: "#FFFFFF", anchor: "middle" })}`;

// ───────────────────────── a row of things ─────────────────────────

/**
 * A plate with a row of things, named on the strip in front. Names lie along the plate, so the step between two
 * things is the longest name plus a gap; that one rule is what keeps a map readable.
 * items: [{ key, name, note, tone, icon, logo, ghost, fill, z, h, shape }]. Without a shape it is a cube; the shapes
 * (servers, database, bucket, queue, window) are SHAPES in parts.mjs.
 * Returns { [key]: { tip, right, out } }, points on the sheet: `tip` is the thing's back corner, where a wire lands
 * without covering its face; `right` its right corner, for a flag or a wire to the side; `out` is under it on the
 * plate's front edge, where a wire leaves downwards.
 */
export function row(f, o, title, items, { note = "", s = 40, step = 0, tone = TONE.blue, ghost = false } = {}) {
  const long = (it) => Math.max(textWidth(it.name), textWidth(it.note || "", 10.5, 0.03)); const notes = items.some((it) => it.note);
  const things = items.map((raw) => {
    const it = { tone, ...raw, s, ghost: ghost || raw.ghost }, h = raw.h || s, z = raw.z || 0;
    return { ...it, ...(raw.shape && !it.ghost ? raw.shape(it) : { w: s, d: s, h: z + h, draw: (p) => cube(p, 0, 0, { ...it, h, z }) }) };
  });
  const depth = Math.max(...things.map((t) => t.d)), front = notes ? 46 : 32; const need = things.map((t) => step || Math.max(t.w + 34, long(t) + 16));
  const even = things.some((t) => t.shape) ? 0 : Math.max(0, ...need.slice(0, -1)); const from = [0]; need.forEach((n) => from.push(from.at(-1) + (even || n)));
  const end = things.length - 1, w = from[end] + Math.max(things[end].w, long(things[end]) - 4);
  f.plate(slab(o, w, depth, { front, ghost, thick: 5 }));
  if (title) f.label(across(o, -26, depth + front, title) + (note ? across(o, -42, depth + front, note, { size: 9.5, weight: 400, fill: GREY }) : ""));
  const at = {};
  things.forEach((t, i) => {
    const x = from[i], p = iso(o, x, (depth - t.d) / 2); if (i) f.plate(line([iso(o, x - 13, depth + 10), iso(o, x - 13, depth + front)], "#E4E5E8"));
    f.solid(o, x + t.w / 2, depth / 2, t.draw(p), t.name); f.label(name(o, x - 6, depth + 22, t.name, t.note, { fill: t.ghost ? GREY : INK }));
    const k = Math.min(depth + front, w + 14 - x); at[t.key || t.name] = { tip: iso(p, ...(t.top || [0, 0, t.h])), right: iso(p, ...(t.side || [t.w, 0, t.h])), out: iso(o, x + k, k, -5) };
  });
  return at;
}

// ───────────────────────── the sheet ─────────────────────────

/**
 * Collects the parts and draws them in the right order: plates, wires on the floor, solids (far ones first),
 * wires in the air, names, marks.
 */
export function figure({ width = 1240, height = 600, title = "", legend = [], caption = "", source = "", label = "", paper = "#F8F8FA" }) {
  const L = { plate: [], under: [], solid: [], wire: [], label: [], over: [] };
  const f = {
    plate: (m) => { L.plate.push(m); },
    /** Wires that lie on a floor or pass behind the solids. The mark they start with stays in front. */
    under: (m) => { L.under.push(m.replace(/<(?:circle|rect) data-start[^>]*>/g, (x) => { L.wire.push(x); return ""; })); },
    /** A solid whose footprint has its middle at (x, y). That point decides what is in front of what. */
    solid: (o, x, y, m, called = "") => { L.solid.push([iso(o, x, y)[1], `<g data-solid="${esc(called)}">${m}</g>`]); },
    wire: (m) => { L.wire.push(m); }, label: (m) => { L.label.push(m); }, over: (m) => { L.over.push(m); },
    svg() {
      let lx = width - 40; const keys = [...legend].reverse().map(([kind, text, color = INK]) => {
        lx -= textWidth(text, 10.5, 0.05); const t = tag(lx, 42, text, { fill: INK }); lx -= 20;
        const mark = { dot: `<circle cx="${lx + 8}" cy="38.5" r="3.4" fill="${color}"/>`, ring: `<circle cx="${lx + 8}" cy="38.5" r="3.4" fill="#FFFFFF" stroke="${color}" stroke-width="1.1"/>`, square: `<rect x="${lx + 4.6}" y="35.1" width="6.8" height="6.8" fill="${color}"/>`, line: `<path d="M${lx - 6} 38.5h18" stroke="${color}" stroke-width="1.4"/>`, dashed: `<path d="M${lx - 6} 38.5h18" stroke="${color}" stroke-width="1.4" stroke-dasharray="4 3"/>` }[kind]; lx -= 26; return mark + t;
      }).join("");
      const lines = [].concat(caption).filter(Boolean); const base = height - 38 - (lines.length - 1) * 24;
      return `<svg xmlns="http://www.w3.org/2000/svg" class="iso" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${esc(label || [title, ...lines].join(". "))}">` +
        `<defs><pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".9" fill="#D3D7DE"/></pattern></defs><rect data-paper="" width="${width}" height="${height}" fill="${paper}"/><rect data-quiet="" width="${width}" height="${height}" fill="url(#dots)"/>` +
        (title ? tag(40, 42, title, { size: 11.5, fill: INK, weight: 600 }) : "") + keys +
        L.plate.join("") + L.under.join("") + L.solid.sort((a, b) => a[0] - b[0]).map((x) => x[1]).join("") + L.wire.join("") + L.label.join("") + L.over.join("") +
        lines.map((t, i) => `<text x="40" y="${base + i * 24}" font-family="${SANS}" font-size="17" fill="${INK}">${esc(t)}</text>`).join("") +
        (source ? tag(width - 40, height - 38, source, { size: 9.5, fill: "#8B8F98", weight: 400, anchor: "end" }) : "") + "</svg>";
    },
  };
  return f;
}
