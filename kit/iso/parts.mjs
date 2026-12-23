/**
 * Finished things to put on a plate. Each one is drawn from its own (0, 0) at the back corner; the comment gives
 * its footprint (along x by along y, height) so plates, names and wires can be planned. Compose more from `box`,
 * `cylinder`, `onLeft`, `onRight` and `onTop`: a thing reads as real when it has three to eight small true details.
 */
import { box, cylinder, INK, iso, line, onLeft, onRight, onTop, poly, TONE, VIOLET, icon, logo } from "./iso.mjs";

/** Colours for things that come in several coats. The same thing in another coat says "the same, but not the real one". */
export const COATS = {
  blue: { tone: TONE.blue, main: "#2F6FE0", pane: "#8FB6FF", bar: INK, art: "#A9D3FA", dark: "#17439A" },
  violet: { tone: TONE.violet, main: VIOLET, pane: "#B79BFF", bar: VIOLET, art: "#D9CAFB", dark: "#2A0069" },
  pale: { tone: TONE.pale, main: "#B9A3EE", pane: "#F4EFFF", bar: "#B9A3EE", art: "#EFE8FE", dark: "#8D7BC0" },
  green: { tone: TONE.green, main: "#1E8E5A", pane: "#8FDDB6", bar: INK, art: "#CDEFDD", dark: "#0F5132" },
  amber: { tone: TONE.amber, main: "#E08A1E", pane: "#FFD9A0", bar: INK, art: "#FBE3C0", dark: "#7A4A0C" },
};

/** An app or a server room as a solid building, nothing to look into. 150 x 78, 74 high (84 to 90 with the roof). */
export function building(o, coat = "blue") {
  const w = 150, d = 78, h = 74; const { tone, pane, bar, art } = COATS[coat];
  let s = box(o, 0, 0, 0, w, d, h, tone);
  for (let r = 0; r < 3; r += 1) {
    for (let k = 0; k < 7; k += 1) if (r || k !== 3) s += onLeft(o, 10 + k * 19.6, d, 24 + r * 21, `<rect width="12" height="10" fill="${r === 1 && k === 5 ? "#fff" : pane}" stroke="${INK}" stroke-width=".7"/>`);
    for (let k = 0; k < 3; k += 1) s += onRight(o, w, d - 10 - k * 21, 24 + r * 21, `<rect width="13" height="10" fill="#fff" stroke="${INK}" stroke-width=".7"/>`);
  }
  return s + onLeft(o, 67.8, d, 26, `<path d="M0 26V0h14v26" fill="#fff" stroke="${INK}" stroke-width=".9"/>`) +
    onTop(o, 14, 10, h, `<rect width="70" height="46" rx="2" fill="#fff" stroke="${INK}"/><rect width="70" height="9" fill="${bar}"/><circle cx="5" cy="4.5" r="1.5" fill="#fff"/><circle cx="10" cy="4.5" r="1.5" fill="#fff"/><rect x="7" y="16" width="26" height="5" fill="#CBD2DE"/><rect x="7" y="25" width="38" height="3.4" fill="#DDE2EA"/><rect x="7" y="31" width="33" height="3.4" fill="#DDE2EA"/><rect x="50" y="15" width="14" height="22" fill="${art}"/>`) +
    box(o, 100, 14, h, 30, 22, 10) + box(o, 104, 44, h, 14, 14, 16, TONE.grey);
}

/** Three slanted strokes: the default mark on a gate, a press or a tower. */
const SLASHES = (c) => `<path d="M4 19L13 4M12 21L21 6M20 23L29 8" stroke="${c}" stroke-width="3.4" fill="none" stroke-linecap="square"/>`;

/**
 * A gate everything walks through along x. 74 x 96, 92 high. Two halves, so a wire can pass between them:
 * draw `gateBack` as a plate, the wire with `f.under`, and `gateFront` as a solid.
 */
export function gateBack(o, coat = "violet") {
  const { tone, art, pane } = COATS[coat]; let s = box(o, 22, 0, 0, 30, 26, 92, tone);
  for (let k = 1; k < 5; k += 1) s += line([iso(o, 52, 0, k * 13), iso(o, 52, 26, k * 13)], pane, 0.8);
  return s + poly([iso(o, 22, 26), iso(o, 52, 26), iso(o, 52, 70), iso(o, 22, 70)], art, INK, 0.8);
}
export function gateFront(o, coat = "violet", mark = SLASHES("#fff")) {
  const { tone, pane } = COATS[coat]; let s = box(o, 22, 26, 62, 30, 44, 30, tone) + box(o, 22, 70, 0, 30, 26, 92, tone);
  for (let k = 1; k < 7; k += 1) { s += line([iso(o, 22, 96, k * 13), iso(o, 52, 96, k * 13)], pane, 0.6); if (k < 5) s += line([iso(o, 52, 70, k * 13), iso(o, 52, 96, k * 13)], pane, 0.8); }
  return s + onRight(o, 52, 62, 87, `<g transform="scale(.88)">${mark}</g>`);
}

/** A striped barrier: turned away. 96 x 40, 38 high. */
export function barrier(o) {
  let s = "";
  for (const z of [10, 24]) s += box(o, 4, 18, z, 88, 4, 8, TONE.white, INK, 0.9) + [0, 1, 2, 3, 4].map((k) => poly([iso(o, 8 + k * 18, 22, z), iso(o, 16 + k * 18, 22, z), iso(o, 21 + k * 18, 22, z + 8), iso(o, 13 + k * 18, 22, z + 8)], INK, "none")).join("");
  return s + box(o, 0, 16, 0, 7, 8, 38, TONE.ink) + box(o, 89, 16, 0, 7, 8, 38, TONE.ink);
}

// ───────────────────────── a cut-open house ─────────────────────────

/** What can stand in a room (80 wide, 100 deep). Things keep to the back 65, so people can stand in front. */
export const PROPS = {
  /** A sign-in page standing at the back. */
  page: (o, x, c) => box(o, x + 14, 8, 0, 52, 5, 40) + onLeft(o, x + 14, 13, 40, `<rect x="4" y="5" width="44" height="30" fill="#fff" stroke="${INK}" stroke-width=".9"/><rect x="4" y="5" width="44" height="5" fill="${c.main}"/><rect x="15" y="15" width="22" height="3.4" fill="#D8DCE4"/><rect x="15" y="21" width="22" height="3.4" fill="#D8DCE4"/><rect x="15" y="27.5" width="22" height="4" fill="${c.main}"/>`),
  /** A desk with a terminal. */
  desk: (o, x, c) => box(o, x + 12, 12, 0, 4, 22, 14) + box(o, x + 62, 12, 0, 4, 22, 14) + box(o, x + 10, 10, 14, 58, 26, 3) + box(o, x + 22, 16, 17, 30, 4, 20, TONE.ink) + onLeft(o, x + 22, 20, 37, `<rect x="2.5" y="2.5" width="25" height="15" fill="#23262E"/><path d="M5 6.5l3 2-3 2M10 11h7" stroke="${c.pane}" fill="none" stroke-width="1.2"/>`) + box(o, x + 26, 25, 17, 22, 7, 1.6),
  /** Two stacks of disks: data. */
  disks: (o, x, c) => [[24, 0], [54, 1]].map(([a, i]) => [0, 1, 2].map((k) => cylinder(o, x + a, 22, k * 11, 11, 9.5, i ? TONE.white : c.tone)).join("")).join(""),
  /** A control board with sliders: settings, admin. */
  board: (o, x, c) => box(o, x + 12, 10, 0, 56, 16, 12, TONE.grey) + poly([iso(o, x + 12, 10, 34), iso(o, x + 68, 10, 34), iso(o, x + 68, 26, 12), iso(o, x + 12, 26, 12)], "#FFFFFF") + poly([iso(o, x + 68, 10, 34), iso(o, x + 68, 10, 0), iso(o, x + 68, 26, 0), iso(o, x + 68, 26, 12)], TONE.grey.right) +
    [0, 1, 2, 3].map((k) => { const a = iso(o, x + 20 + k * 12, 15, 27), b = iso(o, x + 20 + k * 12, 21, 19), t = k % 2 ? 0.7 : 0.3; return line([a, b], INK, 1.2) + `<circle cx="${(a[0] * (1 - t) + b[0] * t).toFixed(1)}" cy="${(a[1] * (1 - t) + b[1] * t).toFixed(1)}" r="2.6" fill="${c.main}" stroke="${INK}" stroke-width=".8"/>`; }).join(""),
  /** A safe: secrets, payments. */
  safe: (o, x, c) => box(o, x + 18, 10, 0, 40, 28, 36, { top: c.pane, left: c.dark, right: c.main }) + onLeft(o, x + 18, 38, 36, `<rect x="4" y="4" width="32" height="28" fill="none" stroke="${c.pane}" stroke-width="1"/><circle cx="20" cy="18" r="7.5" fill="#fff" stroke="${INK}"/><path d="M20 10.5v15M12.5 18h15" stroke="${INK}" stroke-width="1"/><circle cx="20" cy="18" r="2.2" fill="${c.main}"/>`),
  /** Low walls that lead nowhere. */
  maze: (o, x, c) => [[9, 6, 60, 4], [9, 6, 4, 56], [22, 19, 34, 4], [65, 6, 4, 44], [22, 19, 4, 30], [35, 32, 4, 30], [35, 32, 18, 4], [51, 46, 18, 4], [51, 46, 4, 16]].sort((a, b) => a[0] + a[1] - b[0] - b[1]).map(([a, b, w, d]) => box(o, x + a, b, 0, w, d, 13, c.tone, INK, 0.8)).join(""),
  /** Shelves with boxes: stored files, a queue, stock. */
  shelves: (o, x, c) => box(o, x + 10, 8, 0, 4, 18, 42, TONE.grey) + [2, 16, 30].map((z, r) => box(o, x + 14, 8, z - 2, 52, 18, 2, TONE.grey, INK, 0.8) + [0, 1, 2].map((k) => ((r + k) % 4 === 3 ? "" : box(o, x + 17 + k * 16, 11, z, 12, 12, 9, (r + k) % 2 ? c.tone : TONE.white, INK, 0.8))).join("")).join("") + box(o, x + 66, 8, 0, 4, 18, 42, TONE.grey),
};
const mix = (a, b, t) => `#${[1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, "0")).join("")}`;

/** A row of rooms with the front wall gone. Every room is 80 x 100, the floor gets darker room by room. 44 high. */
export const ROOM = { w: 80, d: 100, h: 44 };
export function rooms(o, props, coat = "violet") {
  const c = COATS[coat], n = props.length, len = n * ROOM.w;
  let s = box(o, -4, -4, 0, 4, ROOM.d + 4, ROOM.h) + poly([iso(o, 0, 38), iso(o, 0, 68), iso(o, 0, 68, 34), iso(o, 0, 38, 34)], c.main) + box(o, 0, -4, 0, len, 4, ROOM.h);
  props.forEach((p, i) => {
    const x = i * ROOM.w; const seam = mix(c.art, c.main, 0.25);
    s += poly([iso(o, x, 0), iso(o, x + ROOM.w, 0), iso(o, x + ROOM.w, ROOM.d), iso(o, x, ROOM.d)], mix("#FFFFFF", c.art, n > 1 ? 0.2 + (0.8 * i) / (n - 1) : 0.4), INK, 0.8);
    for (let k = 1; k < 4; k += 1) s += line([iso(o, x, k * 25), iso(o, x + ROOM.w, k * 25)], seam, 0.5) + line([iso(o, x + k * 20, 0), iso(o, x + k * 20, ROOM.d)], seam, 0.5);
    s += PROPS[p](o, x, c);
    if (i < n - 1) s += box(o, x + ROOM.w - 2, 0, 0, 4, 62, 9, TONE.white, INK, 0.8) + box(o, x + ROOM.w - 2, 82, 0, 4, ROOM.d - 82, 9, TONE.white, INK, 0.8);
  });
  return s + box(o, len - 2, 0, 0, 4, ROOM.d, 9, TONE.white, INK, 0.8);
}

// ───────────────────────── a press on a belt ─────────────────────────

/** A belt that carries cards along x, and the press half way along it that changes them. 292 x 50, 15 high (74 at the press). */
export const BELT = { w: 292, d: 50, h: 15, from: 116, to: 176 };
export function belt(o) {
  const { w, d, h } = BELT;
  let s = box(o, 10, 4, 0, 12, d - 8, h - 5, TONE.grey) + box(o, w - 22, 4, 0, 12, d - 8, h - 5, TONE.grey) + box(o, 0, 0, h - 5, w, d, 5, TONE.ink) + poly([iso(o, 0, 0, h), iso(o, w, 0, h), iso(o, w, d, h), iso(o, 0, d, h)], "#F1F2F5");
  for (let k = 1; k < 24; k += 1) s += line([iso(o, k * 12.2, 0, h), iso(o, k * 12.2, d, h)], "#D8DCE4", 0.7);
  return s;
}
/** A flat card with four rows. Put it on the belt at `iso(o, x, 9, BELT.h)`. Cards go under the press: draw belt, cards, press. */
export function card(o, color = "#2F6FE0") {
  const r = (y, w) => `<rect x="4" y="${y}" width="8" height="3.4" fill="${INK}"/><rect x="15" y="${y}" width="${w}" height="3.4" fill="${color}"/>`;
  return box(o, 0, 0, 0, 44, 32, 2.4, TONE.white, INK, 0.9) + onTop(o, 0, 0, 2.4, r(5, 22) + r(12, 15) + r(19, 25) + r(26, 11));
}
export function press(o, coat = "violet") {
  const { d, h, from, to } = BELT, w = to - from, { tone, main, art, dark } = COATS[coat];
  return box(o, from, -7, 0, w, 7, 66, tone) + box(o, from, d, 0, w, 7, 66, tone) + box(o, from, -7, 52, w, d + 14, 22, tone) + poly([iso(o, to, 0, 52), iso(o, to, d, 52), iso(o, to, d, h), iso(o, to, 0, h)], dark) +
    [0, 1, 2, 3, 4, 5].map((k) => poly([iso(o, to, 2 + k * 8, 52), iso(o, to, 9 + k * 8, 52), iso(o, to, 9 + k * 8, 28), iso(o, to, 2 + k * 8, 28)], art, INK, 0.7)).join("") + onTop(o, from + 13, 16, 74, SLASHES(main));
}

// ───────────────────────── things for a row ─────────────────────────

const mark = (it, size) => (it.logo ? logo(it.logo, size) : it.icon ? icon(it.icon, size) : "");
/** The back and the right end of something round, `r` wide, with its middle at (22, 22). */
const round = (r, h) => ({ top: [22 - r * 0.7071, 22 - r * 0.7071, h], side: [22 + r * 0.7071, 22 - r * 0.7071, h] });
/** Shapes for `row`: { key: "db", name: "DB", shape: SHAPES.database, logo: "postgresql" }. Each says how big it is and where wires land. */
export const SHAPES = {
  /** Servers on top of each other, one for every copy (`n`, 3 without it). */
  servers: (it) => { const n = it.n || 3, h = n * 18 - 3, t = it.tone; return { w: 52, d: 46, h, draw: (o) => Array.from({ length: n }, (_, k) => (k ? box(o, 4, 4, k * 18 - 3, 44, 38, 3, TONE.ink, INK, 0.7) : "") + box(o, 0, 0, k * 18, 52, 46, 15, t) +
    onLeft(o, 0, 46, k * 18 + 15, `<rect x="6" y="5" width="22" height="5" rx="1" fill="#0B1020" opacity=".4"/><circle cx="39" cy="7.5" r="1.9" fill="#fff"/><circle cx="45" cy="7.5" r="1.9" fill="#fff" opacity=".5"/>`) +
    onRight(o, 52, 46, k * 18 + 15, [0, 1, 2, 3].map((i) => `<path d="M${10 + i * 7} 4.5v6" stroke="${t.left}" stroke-width="1.6"/>`).join(""))).join("") + onTop(o, 12, 9, h, mark(it, 28)) }; },
  /** Disks on top of each other. */
  database: (it) => ({ w: 44, d: 44, h: 48, ...round(22, 48), draw: (o) => [0, 1, 2].map((k) => cylinder(o, 22, 22, k * 16.5, 22, 15, it.tone)).join("") + onTop(o, 8, 8, 48, mark(it, 28)) }),
  /** A pail with a rim: stored files. */
  bucket: (it) => ({ w: 44, d: 44, h: 39, ...round(21, 39), draw: (o) => cylinder(o, 22, 22, 0, 18, 33, it.tone) + cylinder(o, 22, 22, 33, 21, 6, it.tone) + onTop(o, 9, 9, 39, mark(it, 26)) }),
  /** Cards standing in line on a tray, waiting their turn. */
  queue: (it) => ({ w: 70, d: 44, h: 43, top: [6, 5, 43], side: [44, 5, 43], draw: (o) => box(o, 0, 0, 0, 70, 44, 9, it.tone) + [6, 22, 38].map((x) => box(o, x, 5, 9, 6, 34, 34, TONE.white)).join("") + onRight(o, 44, 39, 43, `<g transform="translate(5,5)">${mark(it, 24)}</g>`) }),
  /** A browser window standing up: the pages people see. */
  window: (it) => ({ w: 58, d: 46, h: 60, top: [0, 8, 60], side: [58, 8, 60], draw: (o) => box(o, 0, 8, 0, 58, 7, 60) + onLeft(o, 0, 15, 60, `<rect x="4" y="5" width="50" height="48" fill="#fff" stroke="${INK}" stroke-width=".9"/><rect x="4" y="5" width="50" height="8" fill="${it.tone.left}"/><circle cx="8.5" cy="9" r="1.4" fill="#fff"/><circle cx="13" cy="9" r="1.4" fill="#fff"/><rect x="9" y="18" width="22" height="4" fill="#CBD2DE"/><rect x="9" y="25" width="17" height="3" fill="#DDE2EA"/><rect x="9" y="30.5" width="19" height="3" fill="#DDE2EA"/><rect x="9" y="39" width="16" height="7" rx="1" fill="${it.tone.left}"/><rect x="35" y="18" width="14" height="28" fill="${it.tone.right}"/>`) }),
  /** The desk bell: something that tells people. `coat` names its colour. */
  bell: (it) => ({ w: 60, d: 50, h: 12, draw: (o) => bell(o, it.coat || "blue") }),
};

// ───────────────────────── single things ─────────────────────────

/** A load balancer: one way in, several out. 70 x 70, 34 high. */
export function balancer(o, coat = "amber") {
  let s = box(o, 5, 5, 0, 60, 60, 10, TONE.grey) + box(o, 9, 9, 10, 52, 52, 24, COATS[coat].tone);
  for (let k = 0; k < 4; k += 1) s += line([iso(o, 9, 61, 15 + k * 5), iso(o, 61, 61, 15 + k * 5)], COATS[coat].dark, 0.7) + line([iso(o, 61, 61, 15 + k * 5), iso(o, 61, 9, 15 + k * 5)], COATS[coat].main, 0.7);
  return s + onTop(o, 9, 9, 34, `<g fill="none" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><path d="M8 26H20M20 26L31 12H43M20 26H43M20 26L31 40H43"/><path d="M39 8l4.6 4-4.6 4M39 22l4.6 4-4.6 4M39 36l4.6 4-4.6 4"/></g><circle cx="8" cy="26" r="3" fill="${INK}"/>`);
}
/** Our own end: a small machine with our mark on it. 68 x 62, 44 high. */
export function tower(o, coat = "violet", mark = SLASHES("#fff")) {
  const c = COATS[coat]; let s = box(o, 0, 4, 0, 68, 54, 10, TONE.white) + box(o, 8, 10, 10, 52, 42, 34, { top: c.main, left: c.dark, right: c.main });
  for (let k = 1; k < 5; k += 1) s += line([iso(o, 8, 52, 10 + k * 7), iso(o, 60, 52, 10 + k * 7)], c.main, 0.8) + line([iso(o, 60, 52, 10 + k * 7), iso(o, 60, 10, 10 + k * 7)], c.pane, 0.8);
  return s + onTop(o, 18, 17, 44, mark);
}
/** A desk bell on its base: somebody is told. 60 x 50, 54 high. */
export function bell(o, coat = "violet") {
  const c = COATS[coat], [x, y] = iso(o, 30, 25, 20), p = (dx, dy) => `${(x + dx).toFixed(1)} ${(y + dy).toFixed(1)}`; const dome = `M${p(-24, -2)}C${p(-24, -40)} ${p(24, -40)} ${p(24, -2)}A24 12 0 0 1 ${p(-24, -2)}Z`;
  return box(o, 0, 0, 0, 60, 50, 12, c.tone) + cylinder(o, 30, 25, 12, 19, 5, TONE.white) + `<path d="${dome}" fill="#FFFFFF"/><path d="M${p(5, 9.6)}C${p(26, 7)} ${p(27, -28)} ${p(4, -30)}C${p(16, -20)} ${p(15, -2)} ${p(5, 9.6)}Z" fill="${c.art}"/><path d="${dome}" fill="none" stroke="${INK}"/><ellipse cx="${x.toFixed(1)}" cy="${(y - 31.5).toFixed(1)}" rx="5.5" ry="3" fill="${c.main}" stroke="${INK}"/>`;
}
/** A letter lying down. 34 x 22, 3 high. */
export const letter = (o, color = VIOLET) => box(o, 0, 0, 0, 34, 22, 3) + line([iso(o, 0, 0, 3), iso(o, 17, 13, 3), iso(o, 34, 0, 3)], color, 1.2);
/** A browser window standing upright behind something. 100 along x, 118 high. `href`: a picture of the real page; without one the frame is dashed and says `why`. */
export function screen(o, href = "", why = "NO PICTURE", id = "s") {
  const w = 100, h = 118, edge = href ? INK : "#C6CAD2", dash = href ? "" : ' stroke-dasharray="3 3"';
  const inside = href ? `<clipPath id="clip-${id}"><rect y="9" width="${w}" height="${h - 9}"/></clipPath><image href="${href}" x="-40" y="9" width="${w + 80}" height="${h - 9}" preserveAspectRatio="xMidYMin slice" clip-path="url(#clip-${id})"/>` : `<text x="9" y="62" font-family="'JetBrains Mono',monospace" font-size="9.5" letter-spacing=".06em" fill="#8B8F98">${why.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</text>`;
  return onLeft(o, 0, 0, h, `<rect width="${w}" height="${h}" fill="#fff"/>${inside}<rect width="${w}" height="9" fill="${href ? "#F1F2F4" : "#fff"}"/>${[6, 11, 16].map((x) => `<circle cx="${x}" cy="4.5" r="1.5" fill="#C6CAD2"/>`).join("")}<rect width="${w}" height="${h}" fill="none" stroke="${edge}"${dash}/><path d="M0 9H${w}" stroke="${edge}" stroke-width=".8"${dash}/>`);
}
/** A pixel face on a small card, always the same for the same seed: one agent, one bot, one session. Its foot is at the point. */
export function face([x, y], seed, { ring = INK, cell = 3.9 } = {}) {
  let h = 2166136261; for (const ch of String(seed)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  const next = () => { h = (h + 0x6d2b79f5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const cells = []; for (let j = 0; j < 5; j += 1) for (let i = 0; i < 3; i += 1) if (next() < 0.5) { cells.push([i, j]); if (i < 2) cells.push([4 - i, j]); }
  if (cells.length < 6) cells.push([2, 1], [2, 2], [1, 3], [3, 3]);
  const f = cell * 5, s = f / 2 + 4;
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)})"><ellipse rx="11.5" ry="5.6" fill="${INK}" opacity=".16"/><path d="M-3.4 -6h6.8L0 -1.4z" fill="${ring}"/><rect x="${-s}" y="${-s * 2 - 5}" width="${s * 2}" height="${s * 2}" rx="4" fill="#fff" stroke="${ring}" stroke-width="1.3"/><g shape-rendering="crispEdges" fill="${INK}">${cells.map(([i, j]) => `<rect x="${(-f / 2 + i * cell).toFixed(1)}" y="${(-s * 2 - 1 + j * cell).toFixed(1)}" width="${cell}" height="${cell}"/>`).join("")}</g></g>`;
}
